from fastapi import FastAPI
from routers import users, items, todo_exercise as tasks

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello World from Main Router!"}

app.include_router(
    users.router,
    prefix="/users",
    tags=["users"],
    responses={404: {"description": "User not found"}}
)

app.include_router(
    items.router,
    prefix="/items",
    tags=["items"],
    responses={404: {"description": "Items not found"}}
)

app.include_router(
    tasks.router,
    prefix="/todos",
    tags=["todos"],
    responses={404: {"description": "Tasks not found"}}
)