import logging
from urllib.parse import urlsplit

import httpx
from pydantic import BaseModel, ConfigDict
from app.core.config import get_settings


settings = get_settings()


class TurnstileResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    success: bool
    hostname: str | None


class TurnstileError(Exception):
    pass


timeout = httpx.Timeout(
    connect=2.0,
    read=5.0,
    write=5.0,
    pool=2.0,
)


def verify_turnstile(token: str):
    payload = {
        "secret": settings.turnstile_secret_key,
        "response": token,
    }
    with httpx.Client(timeout=timeout) as client:
        try:
            response = client.post(
                "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                headers={
                    "Content-Type": "application/json",
                },
                json=payload,
            )
        except httpx.HTTPError as err:
            logging.error(err)
            raise TurnstileError("Cloudflare error")
        data = response.json()
        validated_data = TurnstileResponse.model_validate(data)
        if not validated_data.success:
            raise TurnstileError("Invalid cloudflare turnstile token")

        expected_host = urlsplit(settings.frontend_url).hostname
        if validated_data.success and validated_data.hostname != expected_host:
            raise TurnstileError("Invalid hostname")
