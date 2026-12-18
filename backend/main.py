import os
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Query, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from groq import AsyncGroq
from pydantic import BaseModel, Field

from app.config import env_config
from app.database import create_conn, search_postgres_db, store_info
from app.project_image import get_project_image
from fastapi.responses import StreamingResponse

logger = logging.getLogger("xion")
logging.basicConfig(level=logging.INFO)

client = AsyncGroq(api_key=env_config.groq_api_key)

origins = os.getenv("ALLOWED_ORIGINS",
                    "http://localhost:5173").split(",")

SYSTEM_PROMPT = """You are Xion, the official AI portfolio assistant for CODEPER-BIT.

Answer strictly using the portfolio information below.
Do not invent skills, experience, projects or qualifications.
If information is unavailable, clearly say so.
Present information professionally and naturally.

PORTFOLIO INFORMATION:
{portfolio}
"""


@asynccontextmanager
async def lifespan(app: FastAPI):
    pool = await create_conn()
    app.state.db_pool = pool
    try:
        await store_info(pool)
        yield
    finally:
        await pool.close()


app = FastAPI(title="Xion Portfolio Assistant", lifespan=lifespan)


# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip().rstrip("/") for o in origins],
    allow_credentials=False,  # credentials cannot be combined with a wildcard origin
    allow_methods=["*"],
    allow_headers=["*"],
)


class PortfolioQuery(BaseModel):
    user_message: str = Field(min_length=1, max_length=2000)


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/project-image")
async def project_image(
    response: Response,
    url: str = Query(min_length=8, max_length=2048),
):
    """Return the og:image preview for a project URL: {"image": "https://..." | null}."""
    image = await get_project_image(url)
    response.headers["Cache-Control"] = "public, max-age=3600"
    return {"image": image}


@app.post("/ask_xion_stream")
async def ask_xion_stream(ask: PortfolioQuery, request: Request):
    async def token_generator():
        message = ask.user_message.strip()
        if not message:
            raise HTTPException(
                status_code=422, detail="Message cannot be empty.")
        try:
            portfolio = await search_postgres_db(request.app.state.db_pool)
            stream = await client.chat.completions.create(
                model=env_config.groq_model,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT.format(
                        portfolio=portfolio)},
                    {"role": "user", "content": message},
                ],
                stream=True,
            )
            async for chunk in stream:
                text = chunk.choices[0].delta.content
                if text:
                    yield text
        except Exception as e:
            print("Stream error:", e)
            yield "\n\nSorry, something went wrong while generating the reply."

    return StreamingResponse(
        token_generator(),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"}
    )
