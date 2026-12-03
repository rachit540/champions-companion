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
    default: 'bg-charcoal border border-ivory/20 shadow-lg',
    glass: 'bg-charcoal/30 border border-ivory/10 backdrop-blur-sm',
    borderless: 'bg-charcoal shadow-sm',
  };

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      whileTap={{ y: 4 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};