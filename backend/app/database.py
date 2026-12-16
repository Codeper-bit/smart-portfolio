import asyncpg

from app.config import env_config
from app.portfolio import PORTFOLIO_NAME, read_file

CREATE_TABLE = """
CREATE TABLE IF NOT EXISTS portfolio (
    file_name  TEXT PRIMARY KEY,
    content    TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
)
"""

UPSERT = """
INSERT INTO portfolio (file_name, content)
VALUES ($1, $2)
ON CONFLICT (file_name)
DO UPDATE SET content = EXCLUDED.content, updated_at = now()
"""

SELECT = "SELECT content FROM portfolio WHERE file_name = $1"


async def create_conn() -> asyncpg.Pool:
    return await asyncpg.create_pool(
        dsn=env_config.database_url,
        min_size=1,
        max_size=10,
    )


async def store_info(pool: asyncpg.Pool) -> None:
    """Create the table if needed and sync the portfolio file into it."""
    portfolio = read_file()
    async with pool.acquire() as conn:
        await conn.execute(CREATE_TABLE)
        await conn.execute(UPSERT, portfolio["file_name"], portfolio["data"])


async def search_postgres_db(pool: asyncpg.Pool) -> str:
    """Return the stored portfolio text (empty string if missing)."""
    async with pool.acquire() as conn:
        content = await conn.fetchval(SELECT, PORTFOLIO_NAME)
    return content or ""
