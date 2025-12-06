"""
Health check endpoint.
"""
from fastapi import APIRouter, Depends
from app.services.ai_service import AIService
from app.api.dependencies import get_ai_service

router = APIRouter(tags=["Health"])


@router.get("/health")
async def health_check(ai_service: AIService = Depends(get_ai_service)):
    """
    Health check endpoint to verify API and service status.
    """
    ai_status = await ai_service.health_check()
    
    return {
        "status": "healthy",
        "services": {
            "api": "operational",
            "ai": "operational" if ai_status else "unavailable"
        }
    }
