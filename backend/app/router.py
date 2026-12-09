from fastapi import APIRouter
from app.modules.admin.router import router as admin_router
from app.modules.committees.router import router as committees_router
from app.modules.registrations.router import router as registrations_router

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(committees_router)
api_router.include_router(registrations_router)
api_router.include_router(admin_router)
