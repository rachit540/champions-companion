import React from 'react';
import type { PokemonType } from '../../types/pokemon';
import { getTypeBadgeClass } from '../../lib/type-calc';
import { motion } from 'framer-motion';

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
  if (type) {
    return (
      <motion.span
        className={`${getTypeBadgeClass(type)} ${className}`}
        whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.95 }}
      >
        {type}
      </motion.span>
    );
  }

  const variantClasses = {
    primary: 'bg-primary-500/20 text-primary-300 border border-primary-500/30',
    secondary: 'bg-surface-700/50 text-surface-300 border border-surface-600/30',
    accent: 'bg-accent-500/20 text-accent-300 border border-accent-500/30',
    danger: 'bg-danger-500/20 text-danger-400 border border-danger-500/30',
    success: 'bg-success-500/20 text-success-400 border border-success-500/30',
    warning: 'bg-warning-500/20 text-warning-400 border border-warning-500/30',
    surface: 'bg-surface-800 text-surface-300 border border-surface-700/50',
  };

  return (
    <motion.span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
      whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );
};
