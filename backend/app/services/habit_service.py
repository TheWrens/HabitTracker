from datetime import date, datetime
from typing import List, Optional
from beanie import PydanticObjectId
from fastapi import HTTPException, status
from app.models import Habit, HabitLog


class HabitService:
    """
    Service layer to handle all core business operations for Habits in MongoDB.
    """

    @staticmethod
    async def create_habit(title: str, description: Optional[str] = None, frequency: str = "DAILY") -> Habit:
        """Creates and saves a new habit document to MongoDB."""
        new_habit = Habit(
            title=title, description=description, frequency=frequency)
        await new_habit.insert()
        return new_habit

    @staticmethod
    async def get_all_habits() -> List[Habit]:
        """Retrieves all habits from the collection."""
        return await Habit.find_all().to_list()

    @staticmethod
    async def get_habit_by_id(habit_id: str) -> Habit:
        """Finds a specific habit or raises a 404 error if not found."""
        habit = await Habit.get(PydanticObjectId(habit_id))
        if not habit:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Habit with ID {habit_id} not found"
            )
        return habit

    @staticmethod
    async def toggle_habit_status(habit_id: str, target_date: Optional[date] = None) -> dict:
        """
        Toggles completion for a given date.
        If already logged on that date, removes it (unchecks).
        If not logged, appends a new HabitLog item.
        """
        # Default to today's date if none provided
        log_date = target_date or date.today()
        habit = await HabitService.get_habit_by_id(habit_id)

        # Check if a log entry already exists for the targeted date
        existing_log = next(
            (log for log in habit.logs if log.completed_at == log_date), None)

        if existing_log:
            # Atomic update: Pull/remove the log entry from the document's array
            habit.logs = [
                log for log in habit.logs if log.completed_at != log_date]
            habit.updated_at = datetime.utcnow()
            await habit.save()
            return {"status": "uncompleted", "date": log_date, "habit_id": habit_id}

        # Atomic update: Append a new log entry to the document's array
        new_log = HabitLog(completed_at=log_date)
        habit.logs.append(new_log)
        habit.updated_at = datetime.utcnow()
        await habit.save()
        return {"status": "completed", "date": log_date, "habit_id": habit_id}
