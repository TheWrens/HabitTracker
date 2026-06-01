// frontend/src/components/ui/Card.tsx
import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Explicit definition for node children in React 18+ environments */
  children: React.ReactNode;
}

/**
 * Reusable layout container component.
 * Wraps content in a standardized white container block.
 * Forwards HTML div element attributes and permits class extensions.
 */
export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};