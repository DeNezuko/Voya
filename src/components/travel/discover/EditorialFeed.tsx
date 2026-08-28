import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Star,
  Bookmark,
  ArrowUpRight,
  Sparkles,
  Calendar,
  Compass,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';
import { Destination } from '../../../types';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export interface EditorialFeedProps {
  destinations: Destination[];
  onNavigate: (path: string) => void;
  onQuickView?: (dest: Destination) => void;
}

export const EditorialFeed: React.FC<EditorialFeedProps> = ({
  destinations,
  onNavigate,
  onQuickView
}) => {
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();

  useEffect(() => {
    const checkSaved = async () => {
      const map: Record<string, boolean> = {};
      for (const d of destinations) {
        map[d.id] = await savedService.isSaved(d.id);
      }
      setSavedIds(map);
    };
    checkSaved();
  }, [destinations]);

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
      success(`Saved ${dest.name}`, 'Added to your destination collection.');
    } else {
      info(`Removed ${dest.name}`, 'Removed from saved items.');
    }
  };

  if (destinations.length === 0) return null;

  // Let's divide destinations to showcase diverse editorial layout patterns:
  // Item 0: Featured Panoramic Hero Card
  // Item 1: Tall Portrait Hero Card
  // Item 2: Rich Bento Story Card
  // Item 3 & 4: Dual Companion Cards
  // Remaining: Grid Bento Cards
  const featured = destinations[0];
  const portrait = destinations.length > 1 ? destinations[1] : null;
  const bento1 = destinations.length > 2 ? destinations[2] : null;
  const dualPair = destinations.length > 4 ? [destinations[3], destinations[4]] : destinations.slice(3, 5);
  const remaining = destinations.slice(5);

  return (
    <div className="flex flex-col gap-8">
      {/* 1. Panoramic Featured Editorial Story Card */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => onNavigate(`/destinations/${featured.id}`)}
          className="group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 transition-all duration-300 shadow-2xl shadow-black/50"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* Image Column */}
            <div className="relative lg:col-span-7 overflow-hidden bg-[#181E2B] min-h-[260px] lg:min-h-full">
              <img
                src={featured.coverImage}
                alt={featured.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-[#141924]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-[#141924]" />

              {/* Floating Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E07A5F] text-[#0D1017] font-bold text-xs shadow-md">
                  Curator's Choice
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                  {featured.country}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 font-medium">
                  <Star className="w-3.5 h-3.5 text-[#F4A261] fill-current" />
                  <span className="font-bold">{featured.rating.toFixed(2)}</span>
                  <span className="text-neutral-400">({featured.reviewCount} traveler reviews)</span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#141924]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
                    {featured.region}
                  </span>
                  <button
                    onClick={(e) => handleBookmark(e, featured)}
                    className={`p-2 rounded-full border transition-colors ${
                      savedIds[featured.id]
                        ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                        : 'bg-white/[0.05] text-neutral-300 border-white/10 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${savedIds[featured.id] ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight group-hover:text-[#F4A261] transition-colors">
                    {featured.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-2 line-clamp-3 leading-relaxed">
                    {featured.description}
                  </p>
                </div>

                {/* Highlights Pill list */}
                {featured.highlights && featured.highlights.length > 0 && (
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                      Editorial Highlight
                    </span>
                    <p className="text-xs text-neutral-200 font-serif italic">
                      "{featured.highlights[0]}"
                    </p>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[11px] font-medium text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Meta & Action */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-neutral-400">Best Season</div>
                  <div className="text-xs font-semibold text-white truncate max-w-[150px]">
                    {featured.bestTimeToVisit.split('&')[0]}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-neutral-400">Est. Daily Budget</div>
                  <div className="text-sm font-bold text-white font-mono">
                    ${featured.averageDailyBudgetUSD}
                    <span className="text-xs font-normal text-neutral-400">/day</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="primary"
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(`/destinations/${featured.id}`);
                  }}
                >
                  Explore
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 2. Varied Bento Grid (Portrait + Rich Bento + Standard) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Tall Portrait Hero Card */}
        {portrait && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            onClick={() => onNavigate(`/destinations/${portrait.id}`)}
            className="md:col-span-6 lg:col-span-5 group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 transition-all shadow-xl flex flex-col justify-between min-h-[460px]"
          >
            {/* Background Image with Depth Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden bg-[#181E2B]">
              <img
                src={portrait.coverImage}
                alt={portrait.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/70 to-[#0D1017]/30" />
            </div>

            {/* Top Bar */}
            <div className="relative z-10 p-5 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                {portrait.country}
              </span>

              <button
                onClick={(e) => handleBookmark(e, portrait)}
                className={`p-2 rounded-full backdrop-blur-md border transition-colors ${
                  savedIds[portrait.id]
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                    : 'bg-black/40 text-neutral-300 border-white/20 hover:text-white hover:bg-black/60'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${savedIds[portrait.id] ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 p-6 flex flex-col gap-4">
              <div className="flex items-center gap-1.5 text-xs text-[#F4A261] font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{portrait.rating.toFixed(2)}</span>
                <span className="text-neutral-400">• {portrait.vibes.join(', ')}</span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-bold text-white group-hover:text-[#F4A261] transition-colors leading-tight">
                  {portrait.name}
                </h3>
                <p className="text-xs text-neutral-300 mt-2 line-clamp-2 leading-relaxed">
                  {portrait.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-1 text-neutral-300">
                  <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>{portrait.bestTimeToVisit.split('&')[0]}</span>
                </div>

                <div className="flex items-center gap-1 font-mono font-semibold text-white">
                  <span>${portrait.averageDailyBudgetUSD}/day</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Rich Bento Story Card */}
        {bento1 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            onClick={() => onNavigate(`/destinations/${bento1.id}`)}
            className="md:col-span-6 lg:col-span-7 group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 transition-all shadow-xl flex flex-col justify-between"
          >
            <div className="relative h-56 overflow-hidden bg-[#181E2B]">
              <img
                src={bento1.coverImage}
                alt={bento1.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                  {bento1.region}
                </span>
              </div>

              <button
                onClick={(e) => handleBookmark(e, bento1)}
                className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-colors ${
                  savedIds[bento1.id]
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                    : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${savedIds[bento1.id] ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                    {bento1.name}
                  </h3>
                  <span className="text-xs text-neutral-400 font-medium">{bento1.country}</span>
                </div>
                <p className="text-xs text-neutral-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {bento1.description}
                </p>

                {/* Spot highlight chips */}
                {bento1.popularSpots && bento1.popularSpots.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {bento1.popularSpots.slice(0, 2).map((spot) => (
                      <div
                        key={spot.id}
                        className="px-2.5 py-1 rounded-xl bg-white/[0.04] border border-white/[0.06] text-xs text-neutral-300 flex items-center gap-1.5"
                      >
                        <MapPin className="w-3 h-3 text-[#E07A5F]" />
                        <span className="truncate max-w-[140px]">{spot.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-neutral-400">
                  <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>{bento1.bestTimeToVisit.split('&')[0]}</span>
                </div>

                <div className="flex items-center gap-1 font-mono font-semibold text-white">
                  <span>${bento1.averageDailyBudgetUSD}/day</span>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* 3. Dual Companion Cards */}
      {dualPair.length === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dualPair.map((dest) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => onNavigate(`/destinations/${dest.id}`)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 transition-all shadow-xl flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden bg-[#181E2B]">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                    {dest.country}
                  </span>
                </div>

                <button
                  onClick={(e) => handleBookmark(e, dest)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[dest.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${savedIds[dest.id] ? 'fill-current' : ''}`} />
                </button>

                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                  <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                  <span>{dest.rating.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                    {dest.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <div className="text-neutral-400 font-mono">
                    Avg <span className="text-white font-bold">${dest.averageDailyBudgetUSD}</span>/day
                  </div>

                  <div className="flex items-center gap-1 font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* 4. Remaining Destinations Grid */}
      {remaining.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {remaining.map((dest) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => onNavigate(`/destinations/${dest.id}`)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/25 transition-all shadow-xl flex flex-col justify-between"
            >
              <div className="relative h-52 overflow-hidden bg-[#181E2B]">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                    {dest.country}
                  </span>
                </div>

                <button
                  onClick={(e) => handleBookmark(e, dest)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[dest.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${savedIds[dest.id] ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                    {dest.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="text-neutral-400 font-mono">
                    ${dest.averageDailyBudgetUSD}/day
                  </span>
                  <div className="flex items-center gap-1 font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>Atlas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
