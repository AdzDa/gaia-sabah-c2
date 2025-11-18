# from pyparsing import Optional
from fastapi import FastAPI, Query, Body # Body to handle request body (Post)
from typing import Optional

app = FastAPI()

BOOKS = [
    {"id": 1, "title": "Forth Wing", "author": "George", "published_year": 2020},
    {"id": 2, "title": "The Final Empire", "author": "Brandon", "published_year": 2006},
    {"id": 3, "title": "The Way of Kings", "author": "Brandon", "published_year": 2010},
    {"id": 4, "title": "The Name of the Wind", "author": "Patrick", "published_year": 2007},
    {"id": 5, "title": "The Hobbit", "author": "Tolkien", "published_year": 2020},
]

# ---------- GET Requests ----------

@app.get("/")
async def read_root():
    return {"message": "Hello, World!"}

@app.get("/books")
async def get_books():
    return BOOKS

@app.get("/books/id/{book_id}")
async def get_book(book_id: int):
    for book in BOOKS:
        if book["id"] == book_id:
            return book
    return {"error": "Book not found"}

@app.get("/books/title/{book_title}")
async def get_book(book_title: str):
    for book in BOOKS:
        if book.get("title").casefold() == book_title.casefold():
            return book
    return {"error": "Book not found"}

@app.get("/books/")
async def get_book_by_query(author: str):
    books_to_return = []

    for book in BOOKS:
        if book.get("author").casefold() == author.casefold():
            books_to_return.append(book)

    return books_to_return

@app.get("/v1/queried-books/")
async def get_queried_books_v1(
    id: Optional[int] = Query(None, description="Search by book ID"),
    title: Optional[str] = Query(None, description="Search by book title"),
    author: Optional[str] = Query(None, description="Search by author name"),
    published_year: Optional[int] = Query(None, ge=1800, le=2100, description="Search by publication year"),
):
    filters = {
        "id": id,
        "title": title.lower() if title else None,
        "author": author.lower() if author else None,
        "published_year": published_year,
    }

    def matches(book):
        for key, value in filters.items():
            if value is not None:
                if isinstance(value, str):
                    if book[key].lower() != value:
                        return False
                else:
                    if book[key] != value:
                        return False
        return True

    return [book for book in BOOKS if matches(book)]

@app.get("/v2/queried-books/")
async def get_queried_books_v2(
    author: str,
    published_year: int
):
    books_to_return = []

    for book in BOOKS:
        if (book.get("author").casefold() == author.casefold() and
            book.get("published_year") == published_year):
            books_to_return.append(book)

    return books_to_return

@app.get("/v2.1/queried-books/")
async def get_queried_books_v2_1( 
    author: str,    # both are required by default
    published_year: int
):
    books_to_return = []

    for book in BOOKS:
        if (book.get("author").casefold() == author.casefold() or # will give results if either condition is met
            book.get("published_year") == published_year):
            books_to_return.append(book)

    return books_to_return


# ---------- POST Requests ----------
@app.post("/books")
async def create_book(
    # id: int = Body(..., description="The ID of the book"),
    title: str = Body(..., description="The title of the book"),  
    author: str = Body(..., description="The author of the book"),
    published_year: int = Body(..., description="The publication year of the book"),
):
    new_book = {
        "id": max(book["id"] for book in BOOKS) + 1 if BOOKS else 1,
        "title": title,
        "author": author,
        "published_year": published_year,
    }
    BOOKS.append(new_book)
    return new_book 

@app.post("/v2/books")
async def create_book_v2(
    title: str = Body(..., description="The title of the book"),  
    author: Optional[str] = Body(None, description="The author of the book"),
    published_year: Optional[int] = Body(None, description="The publication year of the book"),
):
    new_book = {
        "id": max(book["id"] for book in BOOKS) + 1 if BOOKS else 1,
        "title": title,
        "author": author,
        "published_year": published_year,
    }
    BOOKS.append(new_book)
    return new_book 

# ---------- PUT Requests ----------

@app.put("/books/{book_id}")
async def update_book(
    book_id: int,
    title: Optional[str] = Body(None, description="The new title of the book"),
    author: Optional[str] = Body(None, description="The new author of the book"),
    published_year: Optional[int] = Body(None, description="The new publication year of the book"),
):
    for book in BOOKS:
        if book["id"] == book_id:
            if title is not None:
                book["title"] = title
            if author is not None:
                book["author"] = author
            if published_year is not None:
                book["published_year"] = published_year
            return book
    return {"error": "Book not found"}

# ---------- DELETE Requests ----------

@app.delete("/books/{book_id}")
async def delete_book(book_id: int):
    for index, book in enumerate(BOOKS):
        if book["id"] == book_id:
            deleted_book = BOOKS.pop(index)
            return {"message": "Book deleted successfully", "book": deleted_book}
    return {"error": "Book not found"}  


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

@app.get("/todos-list")
async def get_all_todos():
    return TODO_LIST

@app.post("/todos-list")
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

@app.put("/todos-list/{todo_id}")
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

@app.delete("/todos-list/{todo_id}")
async def delete_todo(todo_id: int):
    for index, todo in enumerate(TODO_LIST):
        if todo["id"] == todo_id:
            deleted_todo = TODO_LIST.pop(index)
            return {"message": "Todo deleted successfully", "todo": deleted_todo}
    return {"error": "Todo not found"}

@app.get("/belongings-list")
async def get_all_belongings():
    return BELONGINGS

@app.get("/belongings-list/owner/{owner_name}")
async def get_belongings_by_owner(owner_name: str):
    owner_belongings = []
    for belonging in BELONGINGS:
        if belonging.get("owner").casefold() == owner_name.casefold():
            owner_belongings.append(belonging)
        else:
            return {"message": "No belongings found for this owner."}
    return owner_belongings

@app.get("/belongings-list/item/")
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