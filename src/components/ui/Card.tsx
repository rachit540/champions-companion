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
  const baseClasses = 'rounded-2xl overflow-hidden';
  
  const variantClasses = {
    default: 'bg-surface-900 border border-surface-800/80 shadow-md',
    glass: 'glass-card',
    borderless: 'bg-surface-900 shadow-sm',
  };

  const hoverClass = hoverable 
    ? (variant === 'glass' ? 'transition-all duration-300 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 hover:-translate-y-1' : 'transition-all duration-300 hover:border-surface-700 hover:shadow-lg hover:-translate-y-1')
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
