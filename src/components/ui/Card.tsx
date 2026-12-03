import React from 'react';
import { motion } from 'framer-motion';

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

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ y: 2 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
