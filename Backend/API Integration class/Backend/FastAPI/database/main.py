from fastapi import FastAPI, Depends, HTTPException, Path, Query
from sqlalchemy.orm import Session
from database import SessionLocal, engine
from pydantic import BaseModel, StrictInt, StrictStr, Field, StrictBool
from typing import List, Optional, Annotated
from datetime import datetime, date
import models
from models import Book, Todo
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
models.Base.metadata.create_all(bind=engine)

# CORS Configuration
# Must be added BEFORE routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    # allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"], 
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class BookCreate(BaseModel):
    title: StrictStr = Field(min_length=3, max_length=100, example="The Great Gatsby")
    author: StrictStr = Field(..., example="F. Scott Fitzgerald")
    description: Optional[StrictStr] = Field(None, example="A novel set in the Jazz Age.")
    published_year: StrictInt = Field(..., example=1925)
    isDeleted: Optional[StrictBool] = Field(False, example=False)
    isAvailable: Optional[StrictBool] = Field(True, example=True)
    price: Optional[StrictInt] = Field(0, example=20)
    quantity: Optional[StrictInt] = Field(0, example=100)

class TodoCreate(BaseModel):
    title: StrictStr = Field(min_length=1, max_length=100, example="Buy groceries")
    description: Optional[StrictStr] = Field(None, example="Milk, eggs, bread")
    priority: Optional[StrictStr] = Field("medium", example="high")
    due_date: Optional[datetime] = Field(None, example="2024-12-31T23:59:59")
    category: Optional[StrictStr] = Field(None, example="Shopping")

class TodoUpdate(BaseModel):
    title: Optional[StrictStr] = Field(None, min_length=1, max_length=100)
    description: Optional[StrictStr] = None
    completed: Optional[StrictBool] = None
    priority: Optional[StrictStr] = None
    due_date: Optional[datetime] = None
    category: Optional[StrictStr] = None

class TodoResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    completed: bool
    priority: str
    created_at: datetime
    updated_at: datetime
    due_date: Optional[datetime]
    category: Optional[str]
    is_deleted: bool

    class Config:
        from_attributes = True

# ============== BOOK CRUD ENDPOINTS ==============

@app.get("/books")
async def get_all_books(db: Session = Depends(get_db)):
    books = db.query(Book).all()
    return books

@app.get("/books/{book_id}")
async def get_book_by_id(
    book_id: Annotated[int, Path(..., title="The ID of the book to retrieve", ge=1)],
    db: Session = Depends(get_db)
):
    book = db.query(Book).filter(Book.id == book_id).first()

    if book is not None:
        return book
    else:
        raise HTTPException(status_code=404, detail="Book not found")   
    
@app.post("/books")
async def create_book(
    book: BookCreate, 
    db: Session = Depends(get_db)
):
    new_book = Book(
        title=book.title,
        author=book.author,
        description=book.description,
        published_year=book.published_year,
        isDeleted=book.isDeleted,
        isAvailable=book.isAvailable,
        price=book.price,
        quantity=book.quantity
    )
    db.add(new_book)
    db.commit()
    db.refresh(new_book)
    return {"message": "Book created successfully", "book": new_book}    

@app.put("/books/{book_id}")
async def update_book(
    book_id: Annotated[int, Path(..., title="The ID of the book to update", ge=1)],
    updated_book: BookCreate,
    db: Session = Depends(get_db)
):
    book = db.query(Book).filter(Book.id == book_id).first()

    if book is None:
        raise HTTPException(status_code=404, detail="Book not found")

    book.title = updated_book.title
    book.author = updated_book.author
    book.description = updated_book.description
    book.published_year = updated_book.published_year
    book.isDeleted = updated_book.isDeleted
    book.isAvailable = updated_book.isAvailable
    book.price = updated_book.price
    book.quantity = updated_book.quantity

    db.commit()
    db.refresh(book)

    return {"message": "Book updated successfully", "book": book}   

@app.delete("/books/{book_id}")
async def delete_book(
    book_id: Annotated[int, Path(..., title="The ID of the book to delete", ge=1)],
    db: Session = Depends(get_db)
):
    book = db.query(Book).filter(Book.id == book_id).first()

    if book is None:
        raise HTTPException(status_code=404, detail="Book not found")

    db.delete(book)
    db.commit()

    return {"message": "Book deleted successfully"}

# ============== TODO CRUD ENDPOINTS (EXERCISE)==============

@app.get("/todos", response_model=List[TodoResponse])
async def get_all_todos(
    completed: Optional[bool] = Query(None, description="Filter by completion status"),
    priority: Optional[str] = Query(None, description="Filter by priority"),
    category: Optional[str] = Query(None, description="Filter by category"),
    db: Session = Depends(get_db)
):
    query = db.query(Todo).filter(Todo.is_deleted == False)
    
    if completed is not None:
        query = query.filter(Todo.completed == completed)
    if priority:
        query = query.filter(Todo.priority == priority)
    if category:
        query = query.filter(Todo.category == category)
    
    todos = query.all()
    return todos

@app.get("/todos/{todo_id}", response_model=TodoResponse)
async def get_todo_by_id(
    todo_id: Annotated[int, Path(..., title="The ID of the todo to retrieve", ge=1)],
    db: Session = Depends(get_db)
):
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.is_deleted == False).first()
    
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    return todo

@app.post("/todos", response_model=TodoResponse)
async def create_todo(
    todo: TodoCreate,
    db: Session = Depends(get_db)
):
    new_todo = Todo(
        title=todo.title,
        description=todo.description,
        priority=todo.priority,
        due_date=todo.due_date,
        category=todo.category
    )
    
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    
    return new_todo

@app.put("/todos/{todo_id}", response_model=TodoResponse)
async def update_todo(
    todo_id: Annotated[int, Path(..., title="The ID of the todo to update", ge=1)],
    updated_todo: TodoUpdate,
    db: Session = Depends(get_db)
):
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.is_deleted == False).first()
    
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    # Update only provided fields
    if updated_todo.title is not None:
        todo.title = updated_todo.title
    if updated_todo.description is not None:
        todo.description = updated_todo.description
    if updated_todo.completed is not None:
        todo.completed = updated_todo.completed
    if updated_todo.priority is not None:
        todo.priority = updated_todo.priority
    if updated_todo.due_date is not None:
        todo.due_date = updated_todo.due_date
    if updated_todo.category is not None:
        todo.category = updated_todo.category
    
    todo.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(todo)
    
    return todo

@app.patch("/todos/{todo_id}/complete")
async def mark_todo_complete(
    todo_id: Annotated[int, Path(..., title="The ID of the todo to mark as complete", ge=1)],
    db: Session = Depends(get_db)
):
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.is_deleted == False).first()
    
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    todo.completed = True
    todo.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(todo)
    
    return {"message": "Todo marked as complete", "todo": todo}

@app.patch("/todos/{todo_id}/incomplete")
async def mark_todo_incomplete(
    todo_id: Annotated[int, Path(..., title="The ID of the todo to mark as incomplete", ge=1)],
    db: Session = Depends(get_db)
):
    """Mark a todo as incomplete"""
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.is_deleted == False).first()
    
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    todo.completed = False
    todo.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(todo)
    
    return {"message": "Todo marked as incomplete", "todo": todo}

@app.delete("/todos/{todo_id}")
async def delete_todo(
    todo_id: Annotated[int, Path(..., title="The ID of the todo to delete", ge=1)],
    soft_delete: bool = Query(True, description="Soft delete (default) or hard delete"),
    db: Session = Depends(get_db)
):
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    if soft_delete:
        # Soft delete
        todo.is_deleted = True
        todo.updated_at = datetime.utcnow()
        db.commit()
        return {"message": "Todo soft deleted successfully"}
    else:
        # Hard delete
        db.delete(todo)
        db.commit()
        return {"message": "Todo permanently deleted successfully"}

# @app.get("/todos/stats")
# async def get_todo_stats(db: Session = Depends(get_db)):
#     total_todos = db.query(Todo).filter(Todo.is_deleted == False).count()
#     completed_todos = db.query(Todo).filter(Todo.completed == True, Todo.is_deleted == False).count()
#     pending_todos = total_todos - completed_todos
    
#     overdue_todos = db.query(Todo).filter(
#         Todo.due_date < datetime.utcnow(),
#         Todo.completed == False,
#         Todo.is_deleted == False
#     ).count()
    
#     return {
#         "total_todos": total_todos,
#         "completed_todos": completed_todos,
#         "pending_todos": pending_todos,
#         "overdue_todos": overdue_todos
#     }

# @app.get("/todos/categories")
# async def get_categories(db: Session = Depends(get_db)):
#     categories = db.query(Todo.category).filter(
#         Todo.category != None,
#         Todo.is_deleted == False
#     ).distinct().all()
    
#     return [cat[0] for cat in categories if cat[0]]