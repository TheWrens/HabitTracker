
// frontend/src/types/index.ts

/**
 * Represents a discrete completion event for a specific habit.
 */
export interface HabitLog {
  completed_at: string;
  logged_at: string;
}

/**
 * Core domain model representing a Habit within the client application.
 * Strictly mirrors the MongoDB/Beanie document schema returned by the FastAPI backend.
 */
export interface Habit {
  _id: string;
  title: string;
  description?: string;
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  logs: HabitLog[];
  created_at: string;
  updated_at: string;
}