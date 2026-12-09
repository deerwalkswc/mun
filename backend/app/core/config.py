from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "DWIT MUN Backend"
    app_env: str
    frontend_url: str
    admin_frontend_url: str

    postgres_user: str
    postgres_password: str
    postgres_db: str
    postgres_host: str
    postgres_port: int

    smtp_host: str
    smtp_port: int = 587
    smtp_username: str
    smtp_password: str
    mail_from: str
    payment_qr_prime_path: str
    payment_qr_second_path: str

    turnstile_secret_key: str

    google_client_id: str
    jwt_secret: str
    jwt_algorithm: str = "HS256"
    jwt_expire_days: int = 30

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()  # pyright: ignore[reportCallIssue]
