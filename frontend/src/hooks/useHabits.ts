// frontend/src/hooks/useHabits.ts
import { useState, useEffect, useCallback } from 'react';
import { HabitAPI, type Habit } from '../api/habits';

/**
 * Custom React hook orchestrating habits state machine transitions,
 * active data queries, mutation indicators, and localized errors.
 */
export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  /**
   * Dispatches network query to refresh standard dashboard layout habits array.
   */
  const fetchHabits = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await HabitAPI.getAllHabits();
      setHabits(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tracking metrics.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Persists a newly defined tracker event sequence.
   */
  const addHabit = async (title: string, description?: string) => {
    setError(null);
    try {
      const newHabit = await HabitAPI.createHabit(title, description);
      setHabits((prev) => [newHabit, ...prev]);
      return newHabit;
    } catch (err: any) {
      setError(err.message || 'Failed to initialize a new habit.');
      throw err;
    }
  };

  /**
   * Evaluates and updates status mutations on habit execution records for today.
   */
  const toggleHabitStatus = async (habitId: string) => {
    setTogglingId(habitId);
    setError(null);
    try {
      // The backend toggle endpoint changes log records and returns structural completion details
      await HabitAPI.toggleHabit(habitId);

      // Refresh list to keep logs, local streaks, and completion state completely in sync
      const freshHabits = await HabitAPI.getAllHabits();
      setHabits(freshHabits);
    } catch (err: any) {
      setError(err.message || 'Failed to update habit progress logs.');
    } finally {
      setTogglingId(null);
    }
  };

  // Automated synchronization trigger on initial component tree placement
  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  return {
    habits,
    isLoading,
    error,
    togglingId,
    refreshHabits: fetchHabits,
    addHabit,
    toggleHabitStatus,
  };
};