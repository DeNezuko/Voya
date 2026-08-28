import React from 'react';
import { Compass } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  className?: string;
  id?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
  id
}) => {
  return (
    <div
      id={id}
      className={`flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl border border-dashed border-white/10 bg-[#121620]/40 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-[#1D2330] border border-white/10 flex items-center justify-center text-[#E07A5F] mb-4 shadow-inner">
        {icon || <Compass className="w-7 h-7 stroke-[1.5]" />}
      </div>

      <h4 className="text-lg font-semibold text-white tracking-tight">{title}</h4>
      <p className="text-sm text-neutral-400 max-w-md mt-1.5 mb-6 leading-relaxed">
        {description}
      </p>

      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {actionLabel && onAction && (
            <Button onClick={onAction} variant="primary" size="sm">
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button onClick={onSecondaryAction} variant="secondary" size="sm">
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
