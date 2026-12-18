from pathlib import Path

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent


class Environment(BaseSettings):
    groq_api_key: str
    database_url: str
    groq_model: str = "openai/gpt-oss-120b"

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @field_validator("groq_api_key")
    @classmethod
    def validate_groq_api_key(cls, value: str) -> str:
        value = value.strip()
        if not value.startswith("gsk_"):
            raise ValueError(
                "GROQ_API_KEY looks invalid (expected it to start with 'gsk_')")
        return value

    @field_validator("database_url")
    @classmethod
    def validate_database_url(cls, value: str) -> str:
        value = value.strip()
        if not value.startswith(("postgresql://", "postgres://")):
            raise ValueError(
                "DATABASE_URL must start with postgresql:// or postgres://")
        return value


env_config = Environment()
