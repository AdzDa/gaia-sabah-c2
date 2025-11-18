from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class ToDos(BaseModel):
    id: int
    task: str
    description: Optional[str] = None
    isCompleted: bool = False

class TodoUpdate(BaseModel):
    task: Optional[str] = None
    description: Optional[str] = None
    isCompleted: Optional[bool] = None

tasks = []

@router.post("/tasks", summary="Create a new task")
def create_task(task: ToDos):
    # Check if task with same ID already exists
    if any(t.id == task.id for t in tasks):
        raise HTTPException(status_code=400, detail="Task with this ID already exists")
    tasks.append(task)
    return {"message": "Task created successfully", "task": task}

@router.get("/tasks", summary="Get all tasks")
def get_tasks():
    return {"total_tasks": len(tasks), "tasks": tasks}

@router.get("/tasks/{task_id}", summary="Get a specific task by ID")
def get_task(task_id: int):
    task = next((t for t in tasks if t.id == task_id), None)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"task": task}

@router.put("/tasks/{task_id}", summary="Update a task completely")
def update_task(task_id: int, updated_task: ToDos):
    for i, task in enumerate(tasks):
        if task.id == task_id:
            tasks[i] = updated_task
            return {"message": "Task updated successfully", "task": updated_task}
    raise HTTPException(status_code=404, detail="Task not found")

@router.patch("/tasks/{task_id}", summary="Partially update a task")
def patch_task(task_id: int, task_update: TodoUpdate):
    for i, task in enumerate(tasks):
        if task.id == task_id:
            # Update only provided fields
            update_data = task_update.dict(exclude_unset=True)
            updated_task = task.copy(update=update_data)
            tasks[i] = updated_task
            return {"message": "Task updated successfully", "task": updated_task}
    raise HTTPException(status_code=404, detail="Task not found")

@router.delete("/tasks/{task_id}", summary="Delete a specific task")
def delete_task(task_id: int):
    for i, task in enumerate(tasks):
        if task.id == task_id:
            deleted_task = tasks.pop(i)
            return {"message": "Task deleted successfully", "deleted_task": deleted_task}
    raise HTTPException(status_code=404, detail="Task not found")

@router.get("/tasks/status/{is_completed}", summary="Get tasks by completion status")
def get_tasks_by_status(is_completed: bool):
    filtered_tasks = [task for task in tasks if task.isCompleted == is_completed]
    return {"status": "completed" if is_completed else "pending", "count": len(filtered_tasks), "tasks": filtered_tasks}

@router.delete("/tasks", summary="Delete all tasks")
def delete_all_tasks():
    global tasks
    count = len(tasks)
    tasks = []
    return {"message": f"All {count} tasks deleted successfully"}