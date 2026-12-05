from fastapi import Request
from slowapi import Limiter
from slowapi.util import get_remote_address


def client_ip(request: Request) -> str:
    peer = request.client.host if request.client else ""
    if peer in {"127.0.0.1", "::1"}:
        forwarded = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        if forwarded:
            return forwarded
    return peer or get_remote_address(request)


limiter = Limiter(
    key_func=client_ip,
    default_limits=["100/minute"],
    strategy="moving-window",
    headers_enabled=True,
)
