
// frontend/src/api/logs.ts
import { apiClient } from './client';

/**
 * Structure representing a historical log entry for a habit completion.
 */
export interface HabitLog {
  completed_at: string;
  logged_at: string;
}

/**
 * Service wrapper matching backend endpoints for managing and retrieving history tracking logs.
 */
export const LogAPI = {
  /**
   * Fetches the complete execution logs and timestamp records for a given habit.
   *
   * @param {string} habitId - The unique object identifier belonging to the target tracker.
   * @returns {Promise<HabitLog[]>} Sequential list of completion timestamps from the database.
   */
  getLogsByHabit: async (habitId: string): Promise<HabitLog[]> => {
    const response = await apiClient.get<HabitLog[]>(`/habits/${habitId}/logs`);
    return response.data;
  },
};