"""
    - Protect specific endpoint with password
    - Only allow certain endpoint to certain role only    
"""

from fastapi import FastAPI, Depends, HTTPException, status, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional

# Simple token storage (in production, use a database)
VALID_TOKENS = {
    "user-token": {
        "role": "user",
        "username": "john-doe"
    },
    "admin-token": {
        "role": "admin",
        "username": "admin-user"
    }
}

# Security scheme
security = HTTPBearer()
app = FastAPI()

async def auth_dependency(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    # Check if token is valid/ exist in database
    token = credentials.credentials
    user_details = VALID_TOKENS.get(token)

    if token not in VALID_TOKENS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    print("Auth middleware executed for user:", user_details["username"])
    return user_details

async def admin_dependency(
    request: Request,
    user_details: dict = Depends(auth_dependency)
):
    # Admin specific dependency that requires authentication first

    if user_details["role"] != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )
    
    print("Admin middleware executed for user:", user_details["username"])
    return user_details