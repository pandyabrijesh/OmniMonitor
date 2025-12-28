from fastapi import APIRouter

from app.modules.auth.routes import router as auth_router
from app.modules.electronic_media.routes import router as electronic_media_router
from app.modules.enewspaper.routes import router as enewspaper_router
from app.modules.social.routes import router as social_router
from app.modules.sources.routes import router as sources_router

api_router = APIRouter()

api_router.include_router(auth_router, prefix="/auth", tags=["auth"])
api_router.include_router(electronic_media_router, prefix="/electronic-media", tags=["electronic-media"])
api_router.include_router(enewspaper_router, prefix="/enewspaper", tags=["enewspaper"])
api_router.include_router(social_router, prefix="/social", tags=["social"])
api_router.include_router(sources_router, prefix="/sources", tags=["sources"])
