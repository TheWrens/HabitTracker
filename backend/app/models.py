from datetime import date, datetime
from typing import List, Optional
from beanie import Document
from pydantic import BaseModel, Field


class HabitLog(BaseModel):
    """
    Embedded Pydantic model representing a single completion instance.
    Stored directly inside the Habit document array.
    """
    completed_at: date = Field(default_factory=date.today)
    logged_at: datetime = Field(default_factory=datetime.utcnow)


class Habit(Document):
    """
    The main MongoDB collection schema for a Habit document.
    Inherits from Beanie's Document class, giving it built-in CRUD operations.
    """
    title: str = Field(..., max_length=100,
                       description="The name of the habit")
    description: Optional[str] = Field(None, max_length=500)
    frequency: str = Field(default="DAILY", description="e.g., DAILY, WEEKLY")

    # Embedded list tracking every day this specific habit was completed
    logs: List[HabitLog] = Field(default_factory=list)

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        # Sets the explicit collection name inside MongoDB
        name = "habits"
        # Optional: You can define custom MongoDB indexes here if needed
        indexes = ["title"]

    class Config:
        # Example schema configuration for auto-generated OpenAPI/Swagger documentation
        json_schema_extra = {
            "example": {
                "title": "Drink 3L of Water",
                "description": "Stay hydrated throughout the workday.",
                "frequency": "DAILY",
                "logs": [
                    {"completed_at": "2026-05-30"}
                ]
            }
        }
