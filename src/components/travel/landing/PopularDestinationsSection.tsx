import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Star, ArrowUpRight, Sparkles, MapPin, DollarSign, Calendar, Bookmark } from 'lucide-react';
import { Destination } from '../../../types';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';
import { Button } from '../../ui/Button';

export interface PopularDestinationsSectionProps {
  destinations: Destination[];
  onNavigate: (path: string) => void;
  onSelectDestination?: (dest: Destination) => void;
}

export const PopularDestinationsSection: React.FC<PopularDestinationsSectionProps> = ({
  destinations,
  onNavigate,
  onSelectDestination
}) => {
  const [selectedVibe, setSelectedVibe] = useState('All');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();

  const vibes = [
    { id: 'All', label: 'All Sanctuaries' },
    { id: 'Culture', label: 'Cultural & Historic' },
    { id: 'Alpine', label: 'Alpine & Peaks' },
    { id: 'Coastal', label: 'Sun-Kissed Coastlines' },
    { id: 'Culinary', label: 'Michelin & Gastronomy' }
  ];

  const filtered = destinations.filter((d) => {
    if (selectedVibe === 'All') return true;
    if (selectedVibe === 'Culture') return d.tags.includes('Culture') || d.tags.includes('Temples') || d.tags.includes('Artisan');
    if (selectedVibe === 'Alpine') return d.tags.includes('Alpine') || d.tags.includes('Mountains') || d.tags.includes('Wilderness');
    if (selectedVibe === 'Coastal') return d.tags.includes('Coastal') || d.tags.includes('Beach') || d.tags.includes('Romantic');
    if (selectedVibe === 'Culinary') return d.tags.includes('Food') || d.tags.includes('Culinary') || d.tags.includes('Gastronomy');
    return true;
  }).slice(0, 6);

  const handleBookmark = async (e: React.MouseEvent, dest: Destination) => {
    e.stopPropagation();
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

  return (
    <section id="popular-destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Sanctuaries</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
            Popular destinations
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
            Explore world-renowned regions handpicked for transcendent culture, culinary depth, and natural wonder.
          </p>
        </div>

        {/* Vibe Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {vibes.map((vibe) => {
            const isSelected = selectedVibe === vibe.id;
            return (
              <button
                key={vibe.id}
                onClick={() => setSelectedVibe(vibe.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/20'
                    : 'bg-[#141924] text-neutral-300 border-white/10 hover:text-white hover:bg-[#181E2B]'
                }`}
              >
                {vibe.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Destination Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={() => {
                if (onSelectDestination) {
                  onSelectDestination(dest);
                } else {
                  onNavigate(`/destinations/${dest.id}`);
                }
              }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between shadow-xl"
            >
              {/* Media Header */}
              <div className="relative h-64 overflow-hidden bg-[#181E2B]">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

                {/* Region Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                    {dest.region}
                  </span>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={(e) => handleBookmark(e, dest)}
                  className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[dest.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                  aria-label="Save destination"
                >
                  <Bookmark className={`w-4 h-4 ${savedIds[dest.id] ? 'fill-current' : ''}`} />
                </button>

                {/* Rating Badge */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 text-[#F4A261] fill-current" />
                  <span>{dest.rating.toFixed(2)}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {dest.name}
                    </h3>
                    <span className="text-xs font-medium text-neutral-400">{dest.country}</span>
                  </div>

                  <p className="text-xs text-neutral-300 mt-2 line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>

                  {/* Highlights tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {dest.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] text-[11px] font-medium text-neutral-300 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Metrics */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">Avg Budget</span>
                    <span className="font-mono font-semibold text-white mt-0.5">
                      ${dest.averageDailyBudgetUSD}/day
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 font-bold text-[#E07A5F] group-hover:translate-x-1 transition-transform">
                    <span>Plan Journey</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Explore All Link */}
      <div className="text-center mt-10">
        <Button
          variant="outline"
          size="lg"
          rightIcon={<ArrowUpRight className="w-4 h-4" />}
          onClick={() => onNavigate('/destinations')}
        >
          View All {destinations.length} Global Destinations
        </Button>
      </div>
    </section>
  );
};
