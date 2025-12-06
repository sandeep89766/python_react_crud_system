"""
User CRUD API endpoints.
"""
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from app.config.database import get_db
from app.services.user_service import UserService
from app.schemas.user import UserCreate, UserUpdate, UserResponse, UserListResponse

router = APIRouter(prefix="/users", tags=["Users"])


@router.post(
    "",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new user"
)
def create_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new user with the following information:
    - **name**: User's full name
    - **email**: User's email address (must be unique)
    - **age**: User's age (optional)
    """
    service = UserService(db)
    return service.create_user(user_data)


@router.get(
    "",
    response_model=UserListResponse,
    summary="Get all users"
)
def get_all_users(db: Session = Depends(get_db)):
    """
    Retrieve all users from the database.
    """
    service = UserService(db)
    users = service.get_all_users()
    return UserListResponse(users=users, total=len(users))


@router.get(
    "/{user_id}",
    response_model=UserResponse,
    summary="Get user by ID"
)
def get_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a specific user by their ID.
    """
    service = UserService(db)
    return service.get_user_by_id(user_id)


@router.put(
    "/{user_id}",
    response_model=UserResponse,
    summary="Update user"
)
def update_user(
    user_id: int,
    user_data: UserUpdate,
    db: Session = Depends(get_db)
):
    """
    Update a user's information. All fields are optional.
    """
    service = UserService(db)
    return service.update_user(user_id, user_data)


@router.delete(
    "/{user_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete user"
)
def delete_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete a user by their ID.
    """
    service = UserService(db)
    service.delete_user(user_id)
    return None
