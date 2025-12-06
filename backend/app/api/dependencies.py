"""
Dependency injection for FastAPI routes.
"""
from typing import Generator
from sqlalchemy.orm import Session
from app.config.database import get_db
from app.services.user_service import UserService
from app.services.ai_service import AIService


def get_user_service(db: Session = None) -> Generator[UserService, None, None]:
    """Dependency for getting UserService instance."""
    if db is None:
        db = next(get_db())
    yield UserService(db)


def get_ai_service() -> AIService:
    """Dependency for getting AIService instance."""
    return AIService()
