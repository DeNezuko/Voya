import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'danger' | 'accent';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  id?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[#E07A5F] hover:bg-[#D06B50] text-[#0F1115] font-semibold shadow-lg shadow-[#E07A5F]/20 border border-[#E07A5F]/40 active:scale-[0.98]',
  accent: 'bg-gradient-to-r from-[#E07A5F] to-[#F2CC8F] hover:opacity-95 text-[#0F1115] font-bold shadow-md shadow-[#E07A5F]/25 border-none',
  secondary: 'bg-[#1F2430] hover:bg-[#2A3142] text-[#F3F4F6] font-medium border border-white/10 shadow-sm hover:border-white/20',
  outline: 'bg-transparent hover:bg-white/5 text-[#E5E7EB] font-medium border border-white/20 hover:border-white/35',
  ghost: 'bg-transparent hover:bg-white/10 text-[#D1D5DB] hover:text-[#FFFFFF] font-medium border border-transparent',
  glass: 'bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-medium border border-white/15 hover:border-white/25 shadow-sm',
  danger: 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 font-medium'
};

const sizeStyles: Record<ButtonSize, string> = {
  xs: 'text-xs px-2.5 py-1 rounded-md gap-1.5',
  sm: 'text-xs px-3.5 py-1.5 rounded-lg gap-2',
  md: 'text-sm px-4 py-2 rounded-xl gap-2',
  lg: 'text-base px-5 py-2.5 rounded-xl gap-2.5',
  xl: 'text-lg px-6 py-3 rounded-2xl gap-3'
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled = false,
  className = '',
  id,
  type = 'button',
  ...props
}, ref) => {
  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      ref={ref}
      id={id}
      type={type}
      disabled={isDisabled}
      whileTap={{ scale: isDisabled ? 1 : 0.97 }}
      transition={{ duration: 0.12 }}
      className={`
        inline-flex items-center justify-center select-none transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}
      
      {children && <span>{children}</span>}
      
      {!isLoading && rightIcon && (
        <span className="shrink-0">{rightIcon}</span>
      )}
    </motion.button>
  );
});

Button.displayName = 'Button';
