// frontend/src/components/habits/StreakFlame.tsx
import React from 'react';

interface StreakFlameProps {
  /** The current consecutive day count for the habit completion sequence */
  count: number;
}

/**
 * Presentational UI component that renders a visual indicator (a flame icon)
 * alongside the current numerical completion streak value.
 */
export const StreakFlame: React.FC<StreakFlameProps> = ({ count }) => {
  if (count === 0) return null;

  return (
    <div className="flex items-center space-x-1 font-medium text-orange-500" title={`${count}-day streak`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 animate-pulse"
      >
        <path
          fillRule="evenodd"
          d="M12.963 2.287a.75.75 0 00-1.074-.08 7.487 7.487 0 00-2.438 5.617c0 .532.057 1.05.166 1.551-.15-.13-.314-.249-.492-.355a5.533 5.533 0 00-2.434-.775.75.75 0 00-.731.815c.012.193.03.387.054.581a6.75 6.75 0 0011.722 4.43c.033-.038.064-.077.094-.117a7.487 7.487 0 001.536-4.665c0-1.744-.6-3.35-1.59-4.631a.75.75 0 00-1.002-.132c-.015.01-.035.025-.054.04a2.234 2.234 0 01-1.36.425 2.25 2.25 0 01-2.25-2.25c0-.528.181-1.016.485-1.405A1.5 1.5 0 0012.963 2.287z"
          clipRule="evenodd"
        />
        <path d="M12.97 14.886a.75.75 0 00-1.07-.106 3.75 3.75 0 01-2.233.856.75.75 0 00-.69.792c.005.085.011.17.018.256a4.5 4.5 0 007.458 3.037.75.75 0 00-.055-1.123 2.25 2.25 0 01-1.075-1.84 2.25 2.25 0 011.075-1.842z" />
      </svg>
      <span className="text-sm font-bold tabular-nums">{count}</span>
    </div>
  );
};