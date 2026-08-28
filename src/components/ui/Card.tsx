import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

export interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'glass' | 'interactive' | 'outline';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  id?: string;
  isHoverable?: boolean;
}

const variantStyles = {
  default: 'bg-[#151921] border border-white/[0.08] shadow-sm',
  elevated: 'bg-[#1A1F2B] border border-white/[0.12] shadow-xl shadow-black/40',
  glass: 'bg-[#161B26]/75 backdrop-blur-xl border border-white/[0.08] shadow-lg shadow-black/25',
  interactive: 'bg-[#151922]/80 backdrop-blur-md border border-white/[0.07] hover:border-white/[0.18] hover:bg-[#1C2330] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-black/50',
  outline: 'bg-transparent border border-white/[0.14]'
};

const paddingStyles = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-7',
  xl: 'p-9'
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  id,
  isHoverable = false,
  ...props
}) => {
  return (
    <motion.div
      id={id}
      whileHover={isHoverable ? { y: -3, transition: { duration: 0.2 } } : undefined}
      className={`rounded-2xl overflow-hidden ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
