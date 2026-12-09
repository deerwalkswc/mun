from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.modules.admin.models import Admin, AdminOAuth
from app.modules.admin.token import create_access_token

settings = get_settings()
GOOGLE_PROVIDER = "google"


class GoogleAuthError(Exception):
    pass


def verify_google_id_token(token: str) -> dict[str, str]:
    try:
        info = id_token.verify_oauth2_token(
            token,
            google_requests.Request(),
            settings.google_client_id,
        )
    except ValueError as exc:
        raise GoogleAuthError("Invalid Google token") from exc

    if info.get("iss") not in {
        "accounts.google.com",
        "https://accounts.google.com",
    }:
        raise GoogleAuthError("Invalid Google token issuer")

    email = info.get("email")
    sub = info.get("sub")
    if not email or not sub:
        raise GoogleAuthError("Google token missing email")
    if not info.get("email_verified", False):
        raise GoogleAuthError("Google email is not verified")

    return {
        "email": str(email).strip().lower(),
        "sub": str(sub),
        "name": str(info.get("name") or ""),
    }


def login_with_google(db: Session, google_token: str) -> tuple[Admin, str]:
    identity = verify_google_id_token(google_token)
    email = identity["email"]

    admin = db.scalar(select(Admin).where(Admin.email == email))
    if admin is None or not admin.is_active:
        raise GoogleAuthError("This email is not allowed to access the admin panel")

    if identity["name"] and admin.name != identity["name"]:
        admin.name = identity["name"]

    oauth = db.scalar(
        select(AdminOAuth).where(
            AdminOAuth.provider == GOOGLE_PROVIDER,
            AdminOAuth.provider_user_id == identity["sub"],
        )
    )
    if oauth is None:
        db.add(
            AdminOAuth(
                admin_id=admin.id,
                provider=GOOGLE_PROVIDER,
                provider_user_id=identity["sub"],
                email=email,
            )
        )
    elif oauth.admin_id != admin.id:
        raise GoogleAuthError("Google account is linked to another admin")
    else:
        oauth.email = email

    db.flush()
    access_token = create_access_token(admin_id=admin.id, email=admin.email)
    return admin, access_token
