"""
Pydantic schemas for Chat/AI functionality.
"""
from pydantic import BaseModel, Field
from typing import Optional


class ChatRequest(BaseModel):
    """Schema for chat request."""
    message: str = Field(..., min_length=1, description="User's message to the AI")
    context: Optional[str] = Field(None, description="Optional conversation context")


class ChatResponse(BaseModel):
    """Schema for chat response."""
    response: str = Field(..., description="AI's response")
    model: str = Field(..., description="Model used for response")
