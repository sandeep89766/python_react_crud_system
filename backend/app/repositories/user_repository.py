"""
Repository pattern implementation for User data access.
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate
from app.core.exceptions import UserAlreadyExistsException, DatabaseException


class UserRepository:
    """Repository for User database operations."""
    
    def __init__(self, db: Session):
        self.db = db
    
    def create(self, user_data: UserCreate) -> User:
        """Create a new user."""
        try:
            user = User(
                name=user_data.name,
                email=user_data.email,
                age=user_data.age
            )
            self.db.add(user)
            self.db.commit()
            self.db.refresh(user)
            return user
        except IntegrityError:
            self.db.rollback()
            raise UserAlreadyExistsException(user_data.email)
        except Exception as e:
            self.db.rollback()
            raise DatabaseException(f"Failed to create user: {str(e)}")
    
    def get_by_id(self, user_id: int) -> Optional[User]:
        """Get user by ID."""
        return self.db.query(User).filter(User.id == user_id).first()
    
    def get_by_email(self, email: str) -> Optional[User]:
        """Get user by email."""
        return self.db.query(User).filter(User.email == email).first()
    
    def get_all(self) -> List[User]:
        """Get all users."""
        return self.db.query(User).order_by(User.created_at.desc()).all()
    
    def update(self, user: User, user_data: UserUpdate) -> User:
        """Update user information."""
        try:
            update_data = user_data.model_dump(exclude_unset=True)
            for field, value in update_data.items():
                setattr(user, field, value)
            
            self.db.commit()
            self.db.refresh(user)
            return user
        except IntegrityError:
            self.db.rollback()
            if user_data.email:
                raise UserAlreadyExistsException(user_data.email)
            raise
        except Exception as e:
            self.db.rollback()
            raise DatabaseException(f"Failed to update user: {str(e)}")
    
    def delete(self, user: User) -> bool:
        """Delete a user."""
        try:
            self.db.delete(user)
            self.db.commit()
            return True
        except Exception as e:
            self.db.rollback()
            raise DatabaseException(f"Failed to delete user: {str(e)}")
