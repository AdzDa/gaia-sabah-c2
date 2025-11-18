from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class Item(BaseModel):
    id: int
    name: str
    description: str = None
    price: float

items = []

@router.post("/")
def create_item(item: Item):
    items.append(item)
    return {"Items Created": items}

@router.get("/")
def get_items():
    return {"Items": items}