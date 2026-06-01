// frontend/src/components/habits/HabitCard.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StreakFlame } from './StreakFlame';
import type { Habit } from '../../api/habits';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => Promise<void>;
  isToggling?: boolean;
}

/**
 * HabitCard Component
 * Displays individual habit information including title, description, and execution metrics.
 * Provides an action button to toggle completion status for the current day.
 */
export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, isToggling = false }) => {

  /**
   * Evaluates completion logs to determine if this tracker has an entry matching today's date.
   */
  const isCompletedToday = (): boolean => {
    const todayStr = new Date().toISOString().split('T')[0];
    return habit.logs?.some(log => log.completed_at.startsWith(todayStr)) ?? false;
  };

  /**
   * Quantifies the total log history as a temporary UI streak tracker.
   * Note: Precision streak sequence tracking relies on backend streak_service logic.
   */
  const getStreakCount = (): number => {
    return habit.logs?.length ?? 0;
  };

  const completed = isCompletedToday();

  return (
    <Card className="p-5 flex items-center justify-between shadow-sm border border-gray-100 bg-white rounded-xl transition-all hover:shadow-md">
      <div className="flex flex-col space-y-1.5">
        <h3 className={`font-semibold text-lg tracking-tight transition-colors ${completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {habit.title}
        </h3>

        {habit.description && (
          <p className={`text-sm max-w-md transition-colors ${completed ? 'text-gray-300' : 'text-gray-500'}`}>
            {habit.description}
          </p>
        )}

        <div className="flex items-center space-x-3 pt-1">
          <span className="text-xs font-semibold px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded-full uppercase tracking-wider scale-95 origin-left">
            {habit.frequency || 'DAILY'}
          </span>
          <StreakFlame count={getStreakCount()} />
        </div>
      </div>

      <Button
        onClick={() => onToggle(habit._id)}
        disabled={isToggling}
        className={`ml-4 px-4 py-2 rounded-lg font-medium text-sm border transition-all flex items-center justify-center min-w-[110px] ${
          completed
            ? 'bg-green-50 border-green-200 text-green-600 hover:bg-green-100'
            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
        }`}
      >
        {isToggling ? (
          <svg className="animate-spin h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : completed ? (
          '✓ Done Today'
        ) : (
          'Mark Done'
        )}
      </Button>
    </Card>
  );
};