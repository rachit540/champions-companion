import React from 'react';
import type { PokemonType } from '../../types/pokemon';
import { getTypeBadgeClass } from '../../lib/type-calc';

interface BadgeProps {
  children?: React.ReactNode;
  className?: string;
  type?: PokemonType;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning' | 'surface';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = '',
  type,
  variant = 'primary',
}) => {
  // Type badges carry their own colour + glow (see .type-badge in index.css)
  if (type) {
    return (
      <span className={`${getTypeBadgeClass(type)} whitespace-nowrap ${className}`}>
        {type}
      </span>
    );
  }

  const variantClasses = {
    primary: 'bg-primary-500/15 text-primary-300 border border-primary-500/30',
    secondary: 'bg-surface-800 text-surface-300 border border-surface-700',
    accent: 'bg-accent-500/15 text-accent-300 border border-accent-500/30',
    danger: 'bg-danger-500/15 text-danger-400 border border-danger-500/30',
    success: 'bg-success-500/15 text-success-400 border border-success-500/30',
    warning: 'bg-warning-500/15 text-warning-400 border border-warning-500/30',
    surface: 'bg-surface-850 text-surface-300 border border-surface-700',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
