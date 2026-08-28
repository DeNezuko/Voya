import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, Bookmark, ArrowUpRight, DollarSign } from 'lucide-react';
import { Destination } from '../../types';
import { Badge } from '../ui/Badge';
import { savedService } from '../../services/savedService';
import { useToast } from '../ui/ToastContext';

export interface DestinationCardProps {
  destination: Destination;
  onClick?: () => void;
  id?: string;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onClick,
  id
}) => {
  const [isSaved, setIsSaved] = useState(false);
  const { success, info } = useToast();

  useEffect(() => {
    savedService.isSaved(destination.id).then(setIsSaved);
  }, [destination.id]);

  const handleBookmark = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const saved = await savedService.toggleSave({
      type: 'destination',
      itemId: destination.id,
      title: destination.name,
      subtitle: `${destination.country} • ${destination.tagline}`,
      image: destination.coverImage,
      rating: destination.rating,
      tags: destination.tags
    });
    setIsSaved(saved);
    if (saved) {
      success(`Saved ${destination.name}`, 'Added to your destination wishlist.');
    } else {
      info(`Removed ${destination.name}`, 'Removed from saved items.');
    }
  };

  return (
    <motion.div
      id={id}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group relative cursor-pointer flex flex-col rounded-2xl bg-[#141822] border border-white/[0.08] hover:border-white/[0.18] overflow-hidden shadow-lg shadow-black/40 transition-colors"
    >
      {/* Cover Image Container */}
      <div className="relative w-full h-64 overflow-hidden bg-[#1D2330]">
        <img
          src={destination.coverImage}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141822] via-[#141822]/30 to-transparent" />

        {/* Top Header Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <Badge variant="glass" size="xs" className="pointer-events-auto">
            {destination.region}
          </Badge>

          <button
            onClick={handleBookmark}
            aria-label={isSaved ? 'Remove from saved' : 'Save destination'}
            className={`
              pointer-events-auto p-2 rounded-full backdrop-blur-md border transition-all duration-200
              ${isSaved
                ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/30 scale-105'
                : 'bg-black/40 text-white/80 border-white/20 hover:text-white hover:bg-black/60 hover:scale-105'
              }
            `}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Rating Floating Tag */}
        <div className="absolute bottom-3 right-3 pointer-events-none">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
            <Star className="w-3 h-3 text-[#F4A261] fill-current" />
            <span>{destination.rating.toFixed(2)}</span>
            <span className="text-[10px] text-neutral-400 font-normal">({destination.reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-serif font-bold text-white tracking-tight group-hover:text-[#F4A261] transition-colors">
              {destination.name}
            </h3>
            <span className="text-xs text-neutral-400 font-medium">{destination.country}</span>
          </div>

          <p className="text-xs text-neutral-400 line-clamp-2 mt-1.5 leading-relaxed">
            {destination.tagline}
          </p>
        </div>

        {/* Tags and Budget Footer */}
        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-neutral-300">
            <span className="text-neutral-500 font-mono text-[11px]">Avg.</span>
            <span className="font-semibold text-white">${destination.averageDailyBudgetUSD}</span>
            <span className="text-neutral-500">/day</span>
          </div>

          <div className="flex items-center gap-1 text-xs font-medium text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
