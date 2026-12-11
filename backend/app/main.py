from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIASGIMiddleware
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.core.limiter import limiter
from app.router import api_router

settings = get_settings()
show_docs = False if settings.app_env == "PRODUCTION" else True


app = FastAPI(
    title="DWIT MUN API",
    version="1.0",
    docs_url="/docs" if show_docs else None,
    redoc_url="/redoc" if show_docs else None,
    openapi_url="/openapi.json" if show_docs else None,
)

app.state.limiter = limiter

app.add_middleware(SlowAPIASGIMiddleware)
cors_origins = {
    settings.frontend_url.rstrip("/"),
    settings.admin_frontend_url.rstrip("/"),
}
if settings.app_env != "PRODUCTION":
    # Local admin is often opened as either localhost or 127.0.0.1.
    cors_origins.update(
        {
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            "http://localhost:3001",
            "http://127.0.0.1:3001",
        }
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=sorted(cors_origins),
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(api_router)


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={"detail": f"Rate limit exceeded: {exc.detail}"},
        headers={"Retry-After": "60"},
    )


@app.get("/health")
def health():
    return {"status": "ok"}
