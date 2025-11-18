from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class ToDos(BaseModel):
    id: int
    task: str
    description: str = None
    isCompleted: bool

tasks = []

@router.post("/tasks")
def create_task(task: ToDos):
    tasks.append(task)
    return {"Tasks Created": tasks}

@router.get("/tasks")
def get_tasks():
    return {"Tasks": tasks}

# ---------- EXERCISE ----------

TODO_LIST = [
    {"id": 1, "task": "Learn FastAPI", "isCompleted": False},
    {"id": 2, "task": "Build a web app", "isCompleted": False},
    {"id": 3, "task": "Deploy the app", "isCompleted": False},   
]

BELONGINGS = [
    {"id": 1, "owner": "Alice", "item": "Laptop", "quantity": 1, "date_purchased": "2022-01-15"},
    {"id": 2, "owner": "Bob", "item": "Book", "quantity": 3, "date_purchased": "2021-12-10"},
    {"id": 3, "owner": "Charlie", "item": "Pen", "quantity": 5, "date_purchased": "2023-03-22"},
    {"id": 4, "owner": "Diana", "item": "Notebook", "quantity": 2, "date_purchased": "2022-11-05"},
    {"id": 5, "owner": "Diana", "item": "Pen", "quantity": 5, "date_purchased": "2023-04-12"},
]

@router.get("/todos-list")
async def get_all_todos():
    return TODO_LIST

@router.post("/todos-list")
async def create_todo(
    task: str = Body(..., description="The task to be added"),
    isCompleted: bool = Body(False, description="Completion status of the task"),
):
    new_todo = {
        "id": max(todo["id"] for todo in TODO_LIST) + 1 if TODO_LIST else 1,
        "task": task,
        "isCompleted": isCompleted,
    }
    TODO_LIST.append(new_todo)
    return new_todo

@router.put("/todos-list/{todo_id}")
async def update_todo(
    todo_id: int,
    task: Optional[str] = Body(None, description="The new task description"),
    isCompleted: Optional[bool] = Body(None, description="The new completion status"),
):
    for todo in TODO_LIST:
        if todo["id"] == todo_id:
            if task is not None:
                todo["task"] = task
            if isCompleted is not None:
                todo["isCompleted"] = isCompleted
            return todo
    return {"error": "Todo not found"}

@router.delete("/todos-list/{todo_id}")
async def delete_todo(todo_id: int):
    for index, todo in enumerate(TODO_LIST):
        if todo["id"] == todo_id:
            deleted_todo = TODO_LIST.pop(index)
            return {"message": "Todo deleted successfully", "todo": deleted_todo}
    return {"error": "Todo not found"}

@router.get("/belongings-list")
async def get_all_belongings():
    return BELONGINGS

@router.get("/belongings-list/owner/{owner_name}")
async def get_belongings_by_owner(owner_name: str):
    owner_belongings = []
    for belonging in BELONGINGS:
        if belonging.get("owner").casefold() == owner_name.casefold():
            owner_belongings.append(belonging)
        else:
            return {"message": "No belongings found for this owner."}
    return owner_belongings

@router.get("/belongings-list/item/")
async def get_belongings_by_queries(
    id: Optional[int] = Query(None, description="Search by belonging ID"),
    item: Optional[str] = Query(None, description="Search by item name"),
    owner: Optional[str] = Query(None, description="Search by owner name"),
):
    filters = {
        "id": id,
        "item": item.lower() if item else None,
        "owner": owner.lower() if owner else None,
    }

    def matched_belongings(belonging):
        for key, value in filters.items():
            if value is not None:
                if isinstance(value, str):
                    if belonging[key].lower() != value:
                        return False
                else:
                    if belonging[key] != value:
                        return False
        return True

    return [belonging for belonging in BELONGINGS if matched_belongings(belonging)]