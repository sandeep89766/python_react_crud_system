"""
AI Chat API endpoints.
"""
from fastapi import APIRouter, Depends
from app.services.ai_service import AIService
from app.schemas.chat import ChatRequest, ChatResponse
from app.api.dependencies import get_ai_service

router = APIRouter(prefix="/chat", tags=["AI Chat"])


@router.post(
    "",
    response_model=ChatResponse,
    summary="Send a message to the AI chatbot"
)
async def chat(
    request: ChatRequest,
    ai_service: AIService = Depends(get_ai_service)
):
    """
    Send a message to the AI chatbot and receive a response.
    
    - **message**: The user's message
    - **context**: Optional conversation context or system prompt
    """
    return await ai_service.chat(request)
