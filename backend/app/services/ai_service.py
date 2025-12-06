"""
AI Service for chatbox integration with Ollama.
"""
import httpx
from app.config.settings import get_settings
from app.schemas.chat import ChatRequest, ChatResponse
from app.core.exceptions import AIServiceException

settings = get_settings()


class AIService:
    """Service for AI chat functionality."""
    
    def __init__(self):
        self.ollama_host = settings.OLLAMA_HOST
        self.model = settings.OLLAMA_MODEL
    
    async def chat(self, request: ChatRequest) -> ChatResponse:
        """
        Send a chat message to Ollama and get response.
        """
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                # Prepare the payload for Ollama
                payload = {
                    "model": self.model,
                    "prompt": request.message,
                    "stream": False
                }
                
                # Add context if provided
                if request.context:
                    payload["system"] = request.context
                
                # Make request to Ollama
                response = await client.post(
                    f"{self.ollama_host}/api/generate",
                    json=payload
                )
                
                if response.status_code != 200:
                    raise AIServiceException(
                        f"Ollama returned status {response.status_code}: {response.text}"
                    )
                
                data = response.json()
                
                return ChatResponse(
                    response=data.get("response", ""),
                    model=self.model
                )
                
        except httpx.RequestError as e:
            raise AIServiceException(f"Failed to connect to Ollama: {str(e)}")
        except Exception as e:
            raise AIServiceException(f"AI service error: {str(e)}")
    
    async def health_check(self) -> bool:
        """Check if Ollama service is available."""
        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
                response = await client.get(f"{self.ollama_host}/api/tags")
                return response.status_code == 200
        except:
            return False
