import React from 'react';

export interface SkeletonProps {
  className?: string;
  variant?: 'rectangular' | 'circular' | 'rounded';
  id?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rounded',
  id
}) => {
  const variantStyles = {
    rectangular: 'rounded-none',
    circular: 'rounded-full',
    rounded: 'rounded-xl'
  };

  return (
    <div
      id={id}
      className={`animate-pulse bg-white/[0.07] ${variantStyles[variant]} ${className}`}
    />
  );
};

export const DestinationCardSkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#141822] p-3 flex flex-col gap-3">
      <Skeleton className="w-full h-56 rounded-xl" />
      <div className="px-1 space-y-2.5">
        <div className="flex justify-between items-center">
          <Skeleton className="w-1/2 h-5" />
          <Skeleton className="w-12 h-4" />
        </div>
        <Skeleton className="w-3/4 h-3.5" />
        <div className="flex gap-2 pt-2 border-t border-white/[0.06]">
          <Skeleton className="w-20 h-5 rounded-md" />
          <Skeleton className="w-16 h-5 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export const TripCardSkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#141822] p-4 flex flex-col md:flex-row gap-4">
      <Skeleton className="w-full md:w-56 h-48 md:h-auto rounded-xl shrink-0" />
      <div className="flex-1 space-y-3 py-1">
        <div className="flex justify-between items-center">
          <Skeleton className="w-1/2 h-6" />
          <Skeleton className="w-16 h-5 rounded-full" />
        </div>
        <Skeleton className="w-1/3 h-4" />
        <Skeleton className="w-full h-12 rounded-lg" />
        <div className="pt-2 flex justify-between items-center border-t border-white/[0.06]">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-20 h-6 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export const TripTimelineSkeleton: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-hidden pb-2">
        <Skeleton className="w-24 h-9 rounded-xl" />
        <Skeleton className="w-24 h-9 rounded-xl" />
        <Skeleton className="w-24 h-9 rounded-xl" />
      </div>
      <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-2">
        <Skeleton className="w-1/4 h-4" />
        <Skeleton className="w-1/2 h-6" />
        <Skeleton className="w-3/4 h-3.5" />
      </div>
      <div className="space-y-3 pl-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-5 rounded-2xl bg-[#151922] border border-white/[0.08] flex items-center gap-4">
            <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="w-1/3 h-5" />
              <Skeleton className="w-1/2 h-4" />
              <Skeleton className="w-2/3 h-3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PlaceCardSkeleton: React.FC = () => {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#141822] overflow-hidden flex flex-col">
      <Skeleton className="w-full h-44 rounded-none" />
      <div className="p-4 space-y-2">
        <Skeleton className="w-3/4 h-5" />
        <Skeleton className="w-full h-3.5" />
        <div className="pt-2 flex justify-between items-center">
          <Skeleton className="w-24 h-3.5" />
          <Skeleton className="w-20 h-7 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export const DestinationHeroSkeleton: React.FC = () => {
  return (
    <div className="relative h-[70vh] sm:h-[80vh] w-full bg-[#121620] animate-pulse flex flex-col justify-end p-6 sm:p-12">
      <div className="max-w-4xl space-y-4">
        <div className="flex gap-2">
          <Skeleton className="w-24 h-6 rounded-full" />
          <Skeleton className="w-20 h-6 rounded-full" />
        </div>
        <Skeleton className="w-2/3 h-12 sm:h-16" />
        <Skeleton className="w-full max-w-xl h-4" />
        <div className="flex gap-3 pt-4">
          <Skeleton className="w-32 h-10 rounded-xl" />
          <Skeleton className="w-28 h-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

