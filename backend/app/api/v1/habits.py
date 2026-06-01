from typing import List, Optional
from fastapi import APIRouter, status, Query
from pydantic import BaseModel, Field
from app.models import Habit
from app.services.habit_service import HabitService

router = APIRouter()

# --- INPUT VALIDATION SCHEMAS ---


class HabitCreateRequest(BaseModel):
    """Data required to create a new habit."""
    title: str = Field(..., min_length=1, max_length=100,
                       example="Read 10 pages")
    description: Optional[str] = Field(
        None, max_length=500, example="Non-fiction books before bed.")
    frequency: str = Field(default="DAILY", example="DAILY")


# --- HTTP ROUTE HANDLERS ---

@router.post("/", response_model=Habit, status_code=status.HTTP_201_CREATED)
async def create_new_habit(payload: HabitCreateRequest):
    """
    Endpoint to create and store a new habit track item.
    """
    return await HabitService.create_habit(
        title=payload.title,
        description=payload.description,
        frequency=payload.frequency
    )


@router.get("/", response_model=List[Habit])
async def list_all_habits():
    """
    Endpoint to retrieve the full list of habits and their embedded histories.
    """
    return await HabitService.get_all_habits()


@router.get("/{habit_id}", response_model=Habit)
async def get_single_habit(habit_id: str):
    """
    Endpoint to fetch details for an isolated habit by its unique ID.
    """
    return await HabitService.get_habit_by_id(habit_id)


@router.post("/{habit_id}/toggle", status_code=status.HTTP_200_OK)
async def toggle_habit_completion(habit_id: str):
    """
    Endpoint to check or uncheck a habit for today's date.
    Returns the action status ('completed' or 'uncompleted').
    """
    return await HabitService.toggle_habit_status(habit_id)
