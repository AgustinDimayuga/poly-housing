from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BACKEND_DIR / ".env", extra="ignore")

    database_url: str
    cors_origins: str = "http://localhost:3000"
<<<<<<< HEAD
=======
    secret_key: str
    algorithm: str
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
