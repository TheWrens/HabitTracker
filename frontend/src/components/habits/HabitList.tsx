// frontend/src/components/habits/HabitList.tsx
import React from 'react';
import { HabitCard } from './HabitCard';
import type { Habit } from '../../api/habits';

interface HabitListProps {
  /** Array of habit items returned from the backend */
  habits: Habit[];
  /** Callback executed when a habit's status is toggled */
  onToggleHabit: (id: string) => Promise<void>;
  /** Optional identifier tracking a specific habit undergoing an active network mutation */
  togglingId?: string | null;
}

/**
 * HabitList Component
 * Orchestrates a responsive stack layout of habit cards or outputs a
 * contextual empty state message when zero trackers are configured.
 */
export const HabitList: React.FC<HabitListProps> = ({
  habits,
  onToggleHabit,
  togglingId = null,
}) => {
  if (habits.length === 0) {
    return (
      <div className="text-center py-12 px-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
        <h3 className="mt-4 text-sm font-semibold text-gray-900">No habits tracked yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by defining your first daily routine goal above.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 w-full max-w-2xl mx-auto">
      {habits.map((habit) => (
        <HabitCard
          key={habit._id}
          habit={habit}
          onToggle={onToggleHabit}
          isToggling={togglingId === habit._id}
        />
      ))}
    </div>
  );
};