"""
Custom application exceptions.
"""
from fastapi import HTTPException, status


class UserNotFoundException(HTTPException):
    """Exception raised when a user is not found."""
    def __init__(self, user_id: int):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found"
        )


class UserAlreadyExistsException(HTTPException):
    """Exception raised when attempting to create a user with existing email."""
    def __init__(self, email: str):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"User with email {email} already exists"
        )


class DatabaseException(HTTPException):
    """Exception raised for database-related errors."""
    def __init__(self, detail: str = "Database operation failed"):
        super().__init__(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=detail
        )


class AIServiceException(HTTPException):
    """Exception raised for AI service errors."""
    def __init__(self, detail: str = "AI service unavailable"):
        super().__init__(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=detail
        )
