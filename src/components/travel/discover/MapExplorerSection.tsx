import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Compass, Navigation, ArrowUpRight, Star, DollarSign, Calendar, Globe } from 'lucide-react';
import { Destination } from '../../../types';
import { MapViewer } from '../MapViewer';
import { Button } from '../../ui/Button';

export interface MapExplorerSectionProps {
  destinations: Destination[];
  onNavigate: (path: string) => void;
}

export const MapExplorerSection: React.FC<MapExplorerSectionProps> = ({
  destinations,
  onNavigate
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);

  const regionTabs = [
    { id: 'all', label: 'All Regions', center: { lat: 35.0116, lng: 135.7681 } },
    { id: 'Europe', label: 'Europe', center: { lat: 45.9765, lng: 7.7491 } },
    { id: 'Asia', label: 'Asia', center: { lat: 35.0116, lng: 135.7681 } },
    { id: 'Americas', label: 'Americas', center: { lat: 17.0732, lng: -96.7266 } },
    { id: 'Africa', label: 'Africa', center: { lat: -33.9249, lng: 18.4241 } },
    { id: 'Oceania', label: 'Oceania', center: { lat: -45.0312, lng: 168.6626 } }
  ];

  const currentTab = regionTabs.find((r) => r.id === selectedRegion) || regionTabs[0];

  const filteredDestinations = destinations.filter((d) => {
    if (selectedRegion === 'all') return true;
    if (selectedRegion === 'Europe') return d.region.includes('Europe');
    if (selectedRegion === 'Asia') return d.region.includes('Asia');
    if (selectedRegion === 'Americas') return d.region.includes('America');
    if (selectedRegion === 'Africa') return d.region.includes('Africa');
    if (selectedRegion === 'Oceania') return d.region.includes('Oceania');
    return true;
  });

  const mapPlaces = filteredDestinations.map((d) => ({
    id: d.id,
    name: d.name,
    category: 'culture' as const,
    address: `${d.country} (${d.region})`,
    coordinates: d.coordinates,
    rating: d.rating,
    reviewCount: d.reviewCount,
    priceLevel: 3 as const,
    image: d.coverImage,
    estimatedDuration: `$${d.averageDailyBudgetUSD}/day`,
    tags: d.tags
  }));

  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-[#141924] border border-white/[0.08] shadow-2xl">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Globe className="w-3.5 h-3.5" />
            <span>Interactive Cartography</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
            Global Atlas Explorer
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xl">
            Click any sanctuary marker on the map to inspect regional highlights, seasons, and travel budgets.
          </p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {regionTabs.map((tab) => {
            const isSelected = selectedRegion === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] shadow-md'
                    : 'bg-[#181E2B] text-neutral-300 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Display Frame */}
      <div className="relative">
        <MapViewer
          places={mapPlaces}
          centerCoordinates={currentTab.center}
          onSelectPlace={(place) => {
            const dest = destinations.find((d) => d.id === place.id);
            if (dest) setActiveDestination(dest);
          }}
          className="h-[460px] sm:h-[500px]"
        />

        {/* Floating Active Destination Card */}
        <AnimatePresence>
          {activeDestination && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-96 z-30 p-4 rounded-2xl bg-[#161B26]/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={activeDestination.coverImage}
                  alt={activeDestination.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F4A261] font-semibold">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{activeDestination.rating.toFixed(2)}</span>
                    <span className="text-neutral-400">• {activeDestination.country}</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-white truncate">
                    {activeDestination.name}
                  </h4>
                  <p className="text-xs text-neutral-400 truncate">
                    {activeDestination.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-xs">
                <span className="font-mono text-neutral-300">
                  ${activeDestination.averageDailyBudgetUSD}/day
                </span>

                <Button
                  size="xs"
                  variant="primary"
                  rightIcon={<ArrowUpRight className="w-3 h-3" />}
                  onClick={() => onNavigate(`/destinations/${activeDestination.id}`)}
                >
                  Explore Destination
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
