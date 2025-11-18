from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class User(BaseModel):
    id: int
    username: str
    fullname: str = None
    email: str

users = []

@router.post("/users")
def create_user(user: User):
    users.append(user)
    return {"Users Created": users}

@router.get("/users")
def get_users():
    return {"Users": users}