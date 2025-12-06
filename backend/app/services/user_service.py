"""
User business logic service.
"""
from typing import List
from sqlalchemy.orm import Session
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate, UserUpdate, UserResponse
from app.core.exceptions import UserNotFoundException


class UserService:
    """Service layer for user business logic."""
    
    def __init__(self, db: Session):
        self.repository = UserRepository(db)
    
    def create_user(self, user_data: UserCreate) -> UserResponse:
        """Create a new user."""
        user = self.repository.create(user_data)
        return UserResponse.model_validate(user)
    
    def get_user_by_id(self, user_id: int) -> UserResponse:
        """Get user by ID."""
        user = self.repository.get_by_id(user_id)
        if not user:
            raise UserNotFoundException(user_id)
        return UserResponse.model_validate(user)
    
    def get_all_users(self) -> List[UserResponse]:
        """Get all users."""
        users = self.repository.get_all()
        return [UserResponse.model_validate(user) for user in users]
    
    def update_user(self, user_id: int, user_data: UserUpdate) -> UserResponse:
        """Update user information."""
        user = self.repository.get_by_id(user_id)
        if not user:
            raise UserNotFoundException(user_id)
        
        updated_user = self.repository.update(user, user_data)
        return UserResponse.model_validate(updated_user)
    
    def delete_user(self, user_id: int) -> bool:
        """Delete a user."""
        user = self.repository.get_by_id(user_id)
        if not user:
            raise UserNotFoundException(user_id)
        
        return self.repository.delete(user)
