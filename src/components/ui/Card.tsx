import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  variant?: 'default' | 'glass' | 'borderless';
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = 'overflow-hidden';

  // `default` picks the design-system surface (elevated = lift on hover).
  const variantClasses = {
    default: hoverable ? 'card-elevated' : 'card-surface',
    glass: 'glass-card',
    borderless: 'bg-surface-900 shadow-sm',
  };

  const hoverClass =
    hoverable && variant !== 'default'
      ? 'transition-all duration-300 hover:border-primary-500/30 hover:-translate-y-1'
      : '';

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
