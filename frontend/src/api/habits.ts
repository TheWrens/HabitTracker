import { apiClient } from './client';

// These interfaces match the Pydantic schemas we wrote in Python
export interface Habit {
  _id: string; // MongoDB uses _id
  title: string;
  description?: string;
  frequency: string;
  logs: { completed_at: string; logged_at: string }[];
}

export const HabitAPI = {
  /**
   * Fetches all habits from the Python backend.
   */
  getAllHabits: async (): Promise<Habit[]> => {
    const response = await apiClient.get('/habits/');
    return response.data;
  },

  /**
   * Creates a new habit.
   */
  createHabit: async (title: string, description?: string): Promise<Habit> => {
    const response = await apiClient.post('/habits/', {
      title,
      description,
      frequency: 'DAILY',
    });
    return response.data;
  },

  /**
   * Toggles a habit's completion status for today.
   */
  toggleHabit: async (habitId: string): Promise<{ status: string; date: string }> => {
    const response = await apiClient.post(`/habits/${habitId}/toggle`);
    return response.data;
  },
};