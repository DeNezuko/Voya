import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Star,
  Clock,
  MapPin,
  Bookmark,
  Sparkles,
  Utensils,
  Landmark,
  Trees,
  Bed,
  ArrowUpRight,
  Info
} from 'lucide-react';
import { Place } from '../../../types';
import { PlaceWithDestination } from '../../../services/destinationService';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export interface ExperienceExplorerProps {
  placesWithDestinations: PlaceWithDestination[];
  onNavigate: (path: string) => void;
  onSelectPlace?: (place: Place, destName: string) => void;
}

export const ExperienceExplorer: React.FC<ExperienceExplorerProps> = ({
  placesWithDestinations,
  onNavigate,
  onSelectPlace
}) => {
  const [selectedTab, setSelectedTab] = useState<string>('all');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();

  const tabs = [
    { id: 'all', label: 'All Experiences', icon: Sparkles },
    { id: 'eat', label: 'Dining & Food', icon: Utensils },
    { id: 'activity', label: 'Activities & Treks', icon: Compass },
    { id: 'culture', label: 'Landmarks & Arts', icon: Landmark },
    { id: 'nature', label: 'Nature & Parks', icon: Trees },
    { id: 'stay', label: 'Curated Stays', icon: Bed }
  ];

  const filtered = placesWithDestinations.filter((item) => {
    if (selectedTab === 'all') return true;
    return item.place.category === selectedTab;
  });

  const handleBookmark = async (e: React.MouseEvent, item: PlaceWithDestination) => {
    e.stopPropagation();
    const isSaved = savedIds[item.place.id];
    const saved = await savedService.toggleSave({
      type: 'place',
      itemId: item.place.id,
      title: item.place.name,
      subtitle: `${item.destinationName}, ${item.destinationCountry}`,
      image: item.place.image,
      rating: item.place.rating,
      tags: item.place.tags
    });
    setSavedIds((prev) => ({ ...prev, [item.place.id]: saved }));
    if (saved) {
      success(`Saved ${item.place.name}`, `Added to your saved places in ${item.destinationName}.`);
    } else {
      info(`Removed ${item.place.name}`, 'Removed from saved places.');
    }
  };

  const renderPriceLevel = (level: number) => {
    return (
      <span className="text-xs font-mono text-neutral-400">
        <span className="text-white font-bold">{'$'.repeat(level)}</span>
        <span className="text-neutral-600">{'$'.repeat(Math.max(0, 4 - level))}</span>
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Places</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
            Experience Explorer
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xl">
            Unmissable Michelin meals, hidden temples, scenic trails, and bespoke hideaways.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] font-bold shadow-md'
                    : 'bg-[#141924] text-neutral-300 border-white/[0.08] hover:text-white hover:bg-[#181E2B]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Experiences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.place.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              onClick={() => {
                if (onSelectPlace) {
                  onSelectPlace(item.place, item.destinationName);
                } else {
                  onNavigate(`/destinations/${item.destinationId}`);
                }
              }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#141822] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between shadow-lg"
            >
              {/* Media Top */}
              <div className="relative h-48 overflow-hidden bg-[#181E2B]">
                <img
                  src={item.place.image}
                  alt={item.place.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141822] via-transparent to-black/30" />

                {/* Destination Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                    {item.destinationName}
                  </span>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={(e) => handleBookmark(e, item)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[item.place.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${savedIds[item.place.id] ? 'fill-current' : ''}`} />
                </button>

                {/* Rating Badge */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                  <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                  <span>{item.place.rating.toFixed(2)}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
                    {item.place.name}
                  </h3>
                  {item.place.tagline && (
                    <p className="text-xs text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                      {item.place.tagline}
                    </p>
                  )}

                  {/* Insider Tip Badge if available */}
                  {item.place.tips && (
                    <div className="mt-3 p-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] text-neutral-300 flex items-start gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#F4A261] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">"{item.place.tips}"</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span>{item.place.estimatedDuration}</span>
                  </div>

                  <div>{renderPriceLevel(item.place.priceLevel)}</div>

                  <div className="flex items-center gap-1 font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>View</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
