import React from 'react';

export type BadgeVariant = 'default' | 'accent' | 'emerald' | 'amber' | 'blue' | 'purple' | 'glass' | 'outline';
export type BadgeSize = 'xs' | 'sm' | 'md';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  className?: string;
  id?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-neutral-200 border-white/10',
  accent: 'bg-[#E07A5F]/15 text-[#F4A261] border-[#E07A5F]/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  blue: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  glass: 'bg-black/40 backdrop-blur-md text-white/90 border-white/15',
  outline: 'bg-transparent text-neutral-300 border-white/20'
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: 'text-[10px] px-2 py-0.5 rounded-md gap-1 font-medium tracking-wide',
  sm: 'text-xs px-2.5 py-0.5 rounded-full gap-1.5 font-medium',
  md: 'text-xs px-3 py-1 rounded-full gap-1.5 font-medium'
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  icon,
  className = '',
  id
}) => {
  return (
    <span
      id={id}
      className={`inline-flex items-center justify-center whitespace-nowrap border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
