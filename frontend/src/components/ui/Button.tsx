// frontend/src/components/ui/Button.tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Explicitly defining children for React 18+ strict type configurations */
  children: React.ReactNode;
}

/**
 * Reusable base Button component.
 * Forwards HTML button attributes and appends custom styles via className properties.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  className = '',
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`select-none outline-none active:scale-[0.98] transition-transform ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};