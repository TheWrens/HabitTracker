import motor.motor_asyncio
from beanie import init_beanie
from app.config import settings

# 1. Instantiate the asynchronous connection client
client = motor.motor_asyncio.AsyncIOMotorClient(settings.DATABASE_URL)


async def init_db():
    """
    Asynchronous database initializer.
    We explicitly declare and extract the database object instance inside
    the async context loop to protect the driver's metadata registration.
    """
    # Force select the database name by string to bypass truthy/bool evaluation issues
    db = client["habit_tracker"]

    from app.models import Habit

    # We pass the explicit client configuration manually to satisfy Beanie's internal initializer
    await init_beanie(
        database=db,
        document_models=[
            Habit,
        ]
    )
