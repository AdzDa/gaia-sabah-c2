from database import Base
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text
from datetime import datetime

class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    author = Column(String)
    description = Column(String)    
    published_year = Column(Integer)
    isDeleted = Column(Boolean, default=False)
    isAvailable = Column(Boolean, default=True)
    price = Column(Integer, default=0)
    quantity = Column(Integer, default=0)


class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    completed = Column(Boolean, default=False)
    priority = Column(String(20), default="medium")  # low, medium, high
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    due_date = Column(DateTime, nullable=True)
    category = Column(String(50), nullable=True)
    is_deleted = Column(Boolean, default=False)
