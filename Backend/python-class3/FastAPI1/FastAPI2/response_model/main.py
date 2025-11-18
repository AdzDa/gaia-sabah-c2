from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class ItemResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float

itemsResponse = [
    {
        "id": 1, 
        "name": "Item One", 
        "description": "This is item one", 
        "price": 10.5
    },
    {
        "id": 2, 
        "name": "Item Two", 
        "description": "This is item two", 
        "price": 20.0
    },
    {
        "id": 3,
        "name": "Item Three", 
        "description": "This is item three", 
        "price": 15.75  
    },
    {
        "id": 4, 
        "name": "Item Four", 
        "description": "This is item four", 
        "price": 8.99
    }
]

@app.get("/items-response/", response_model=List[ItemResponse])
def get_items_response():
    return itemsResponse