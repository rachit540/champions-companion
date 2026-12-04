import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg whitespace-nowrap select-none cursor-pointer ' +
    'transition-all duration-200 active:translate-y-px ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0';

  const variantClasses = {
    primary:
      'bg-gradient-to-b from-primary-500 to-primary-600 text-white border border-primary-400/25 ' +
      'shadow-md shadow-primary-950/40 hover:from-primary-400 hover:to-primary-500 hover:shadow-glow-primary',
    secondary:
      'bg-surface-800 text-surface-200 border border-surface-700 hover:bg-surface-700 hover:border-surface-600',
    accent:
      'bg-gradient-to-b from-accent-400 to-accent-600 text-surface-950 font-bold border border-accent-300/40 ' +
      'shadow-md shadow-accent-950/30 hover:from-accent-300 hover:to-accent-500',
    danger:
      'bg-gradient-to-b from-danger-500 to-danger-600 text-white border border-danger-400/25 ' +
      'shadow-md shadow-danger-950/30 hover:from-danger-400 hover:to-danger-500',
    ghost: 'bg-transparent text-surface-400 hover:bg-surface-800 hover:text-surface-100',
    glass:
      'bg-surface-900/50 backdrop-blur-md border border-surface-700/70 text-surface-300 ' +
      'hover:bg-surface-800/70 hover:text-white hover:border-surface-600',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
