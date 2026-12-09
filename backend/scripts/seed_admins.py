from email.utils import parseaddr

from sqlalchemy import select

from app.core.database import SessionLocal
from app.modules.admin.models import Admin


def _normalize_email(raw: str) -> str | None:
    value = raw.strip().lower()
    if not value:
        return None
    _, email = parseaddr(value)
    if "@" not in email or email.startswith("@") or email.endswith("@"):
        return None
    local, _, domain = email.partition("@")
    if not local or "." not in domain:
        return None
    return email


def seed_admins() -> None:
    print("Add admin emails that can log in with Google OAuth.")
    print("Press Enter on an empty line to finish.\n")

    added = 0
    skipped = 0

    with SessionLocal() as session:
        while True:
            try:
                raw = input("Admin email: ")
            except (EOFError, KeyboardInterrupt):
                print()
                break

            email = _normalize_email(raw)
            if raw.strip() == "":
                break
            if email is None:
                print("  invalid email, try again")
                continue

            existing = session.scalar(select(Admin).where(Admin.email == email))
            if existing is not None:
                if not existing.is_active:
                    existing.is_active = True
                    session.commit()
                    print(f"  reactivated {email}")
                    added += 1
                else:
                    print(f"  already exists: {email}")
                    skipped += 1
                continue

            session.add(Admin(email=email))
            session.commit()
            print(f"  added {email}")
            added += 1

    print(f"\nDone. added={added} skipped={skipped}")


if __name__ == "__main__":
    seed_admins()
