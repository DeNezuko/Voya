import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Bookmark, ArrowUpRight, Calendar, DollarSign, ChevronRight, ChevronLeft } from 'lucide-react';
import { Destination } from '../../../types';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';

export interface TrendingItem {
  destination: Destination;
  momentum: string;
  highlightReason: string;
}

export interface TrendingCarouselProps {
  items: TrendingItem[];
  onNavigate: (path: string) => void;
  onQuickView?: (destination: Destination) => void;
}

export const TrendingCarousel: React.FC<TrendingCarouselProps> = ({
  items,
  onNavigate,
  onQuickView
}) => {
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkSaved = async () => {
      const map: Record<string, boolean> = {};
      for (const item of items) {
        map[item.destination.id] = await savedService.isSaved(item.destination.id);
      }
      setSavedIds(map);
    };
    checkSaved();
  }, [items]);

  const handleBookmark = async (e: React.MouseEvent, dest: Destination) => {
    e.stopPropagation();
    const isCurrentlySaved = savedIds[dest.id];
    const saved = await savedService.toggleSave({
      type: 'destination',
      itemId: dest.id,
      title: dest.name,
      subtitle: `${dest.country} • ${dest.tagline}`,
      image: dest.coverImage,
      rating: dest.rating,
      tags: dest.tags
    });
    setSavedIds((prev) => ({ ...prev, [dest.id]: saved }));
    if (saved) {
      success(`Saved ${dest.name}`, 'Added to your dream destinations wishlist.');
    } else {
      info(`Removed ${dest.name}`, 'Removed from your wishlist.');
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Flame className="w-3.5 h-3.5" />
            <span>Trending Now</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-0.5">
            Destinations Capturing Travelers This Season
          </h2>
        </div>

        {/* Scroll Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-xl bg-[#141924] border border-white/[0.08] hover:border-white/20 text-neutral-300 hover:text-white transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-xl bg-[#141924] border border-white/[0.08] hover:border-white/20 text-neutral-300 hover:text-white transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-5 overflow-x-auto pb-4 pt-1 scrollbar-none no-scrollbar snap-x snap-mandatory"
      >
        {items.map((item, index) => {
          const dest = item.destination;
          const isSaved = savedIds[dest.id] || false;
          const rankFormatted = String(index + 1).padStart(2, '0');

          return (
            <motion.div
              key={dest.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => onNavigate(`/destinations/${dest.id}`)}
              className="snap-start shrink-0 w-[300px] sm:w-[360px] group cursor-pointer relative rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 overflow-hidden shadow-xl shadow-black/40 flex flex-col justify-between transition-all"
            >
              {/* Media Header */}
              <div className="relative h-56 w-full overflow-hidden bg-[#181E2B]">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-[#141924]/20 to-transparent" />

                {/* Rank Number Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center font-mono font-bold text-xs text-[#F4A261]">
                    {rankFormatted}
                  </div>
                  <div className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white">
                    {dest.country}
                  </div>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={(e) => handleBookmark(e, dest)}
                  aria-label={isSaved ? 'Remove save' : 'Save destination'}
                  className={`
                    absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all duration-200
                    ${isSaved
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/30 scale-105'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70 hover:scale-105'
                    }
                  `}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                {/* Momentum Badge */}
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E07A5F]/90 text-[#0D1017] text-[11px] font-bold shadow-md">
                    <Flame className="w-3 h-3 fill-current" />
                    {item.momentum}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 right-3">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                    <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                    <span>{dest.rating.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-[#F4A261] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                    {dest.tagline}
                  </p>

                  {/* Highlight Reason Box */}
                  <div className="mt-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-xs text-neutral-300">
                    <span className="font-semibold text-[#F4A261]">Why it's buzzing: </span>
                    <span>{item.highlightReason}</span>
                  </div>
                </div>

                {/* Footer Details */}
                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-neutral-400">
                    <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span className="truncate max-w-[130px]">{dest.bestTimeToVisit.split('&')[0]}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Atlas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
