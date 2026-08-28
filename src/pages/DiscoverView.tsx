import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Search,
  Filter,
  Flame,
  Grid,
  Map,
  X
} from 'lucide-react';
import { Destination, Place } from '../types';
import { destinationService, PlaceWithDestination } from '../services/destinationService';
import { DiscoverHero } from '../components/travel/discover/DiscoverHero';
import { CategoryNav } from '../components/travel/discover/CategoryNav';
import { TrendingCarousel, TrendingItem } from '../components/travel/discover/TrendingCarousel';
import { EditorialFeed } from '../components/travel/discover/EditorialFeed';
import { PickedForYou } from '../components/travel/discover/PickedForYou';
import { ExperienceExplorer } from '../components/travel/discover/ExperienceExplorer';
import { MapExplorerSection } from '../components/travel/discover/MapExplorerSection';
import { DestinationQuickModal } from '../components/travel/discover/DestinationQuickModal';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';

export interface DiscoverViewProps {
  onNavigate: (path: string) => void;
  initialQuery?: string;
  id?: string;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  onNavigate,
  initialQuery = '',
  id
}) => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [trendingItems, setTrendingItems] = useState<TrendingItem[]>([]);
  const [allPlaces, setAllPlaces] = useState<PlaceWithDestination[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('Trending');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedVibe, setSelectedVibe] = useState('all');
  const [maxBudget, setMaxBudget] = useState(500);
  const [isLoading, setIsLoading] = useState(true);
  const [quickViewDest, setQuickViewDest] = useState<Destination | null>(null);

  const regions = [
    { label: 'All Regions', value: 'all' },
    { label: 'East Asia', value: 'East Asia' },
    { label: 'Southern Europe', value: 'Southern Europe' },
    { label: 'Central Europe', value: 'Central Europe' },
    { label: 'Northern Europe', value: 'Northern Europe' },
    { label: 'Central America', value: 'Central America' },
    { label: 'Southern Africa', value: 'Southern Africa' },
    { label: 'Oceania', value: 'Oceania' }
  ];

  const vibes = [
    { label: 'All Vibes', value: 'all' },
    { label: 'Serene & Historic', value: 'Serene' },
    { label: 'Alpine & Pure', value: 'Alpine' },
    { label: 'Romantic & Coastal', value: 'Romantic' },
    { label: 'Artisanal & Culinary', value: 'Artisanal' },
    { label: 'Elemental & Wilderness', value: 'Otherworldly' },
    { label: 'Lively & Epicurean', value: 'Culinary' }
  ];

  // Initial load for trending and all places
  useEffect(() => {
    const initData = async () => {
      const [trendData, placesData] = await Promise.all([
        destinationService.getTrendingDestinations(),
        destinationService.getAllPlaces()
      ]);
      setTrendingItems(trendData);
      setAllPlaces(placesData);
    };
    initData();
  }, []);

  // Fetch filtered destinations
  useEffect(() => {
    let isMounted = true;
    const fetchDestinations = async () => {
      setIsLoading(true);
      const data = await destinationService.getDestinations({
        search: searchQuery,
        category: selectedCategory,
        region: selectedRegion,
        vibe: selectedVibe,
        maxBudget: maxBudget < 500 ? maxBudget : undefined
      });
      if (isMounted) {
        setDestinations(data);
        setIsLoading(false);
      }
    };
    fetchDestinations();

    return () => {
      isMounted = false;
    };
  }, [searchQuery, selectedCategory, selectedRegion, selectedVibe, maxBudget]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Trending');
    setSelectedRegion('all');
    setSelectedVibe('all');
    setMaxBudget(500);
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'Trending' ||
    selectedRegion !== 'all' ||
    selectedVibe !== 'all' ||
    maxBudget < 500;

  return (
    <div id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-12 pb-32">
      {/* 1. Discover Hero with Editorial Title & Search */}
      <DiscoverHero
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        onSelectSuggestion={(q) => setSearchQuery(q)}
      />

      {/* 2. Category Navigation */}
      <div className="space-y-4">
        <CategoryNav
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* Secondary Filter Bar */}
        <div className="p-3.5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-neutral-400 font-medium flex items-center gap-1.5 pl-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>Refine Atlas:</span>
            </span>

            {/* Region Select */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-[#181E2B] text-white text-xs rounded-xl px-3 py-2 border border-white/10 focus:border-[#E07A5F] focus:outline-none cursor-pointer"
            >
              {regions.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>

            {/* Vibe Select */}
            <select
              value={selectedVibe}
              onChange={(e) => setSelectedVibe(e.target.value)}
              className="bg-[#181E2B] text-white text-xs rounded-xl px-3 py-2 border border-white/10 focus:border-[#E07A5F] focus:outline-none cursor-pointer"
            >
              {vibes.map((v) => (
                <option key={v.value} value={v.value}>{v.label}</option>
              ))}
            </select>

            {/* Budget Range */}
            <div className="flex items-center gap-2 bg-[#181E2B] px-3 py-1.5 rounded-xl border border-white/10">
              <span className="text-neutral-400 text-[11px]">Max $/day:</span>
              <input
                type="range"
                min="100"
                max="500"
                step="25"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-20 accent-[#E07A5F] cursor-pointer"
              />
              <span className="font-mono font-bold text-white text-[11px]">
                {maxBudget >= 500 ? 'Any' : `$${maxBudget}`}
              </span>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-neutral-400 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
            >
              <RotateCcw className="w-3 h-3 text-[#E07A5F]" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Trending Now Horizontal Carousel */}
      {trendingItems.length > 0 && selectedCategory === 'Trending' && !searchQuery && (
        <TrendingCarousel
          items={trendingItems}
          onNavigate={onNavigate}
          onQuickView={(dest) => setQuickViewDest(dest)}
        />
      )}

      {/* 4. Destination Feed with Varied Layout Cards */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
              <Compass className="w-3.5 h-3.5" />
              <span>Editorial Feed</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              Curated Sanctuaries & Cities
            </h2>
          </div>

          <div className="text-xs text-neutral-400 font-mono">
            {isLoading ? 'Exploring...' : `${destinations.length} sanctuaries found`}
          </div>
        </div>

        {isLoading ? (
          /* Skeletons */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            <div className="md:col-span-3 h-80 rounded-3xl bg-[#141924] border border-white/[0.06]" />
            <div className="h-96 rounded-3xl bg-[#141924] border border-white/[0.06]" />
            <div className="h-96 rounded-3xl bg-[#141924] border border-white/[0.06]" />
            <div className="h-96 rounded-3xl bg-[#141924] border border-white/[0.06]" />
          </div>
        ) : destinations.length > 0 ? (
          <EditorialFeed
            destinations={destinations}
            onNavigate={onNavigate}
            onQuickView={(dest) => setQuickViewDest(dest)}
          />
        ) : (
          <EmptyState
            title="No sanctuaries match your criteria"
            description="Try expanding your search keywords, raising your daily budget slider, or exploring all global categories."
            actionLabel="Reset All Filters"
            onAction={handleResetFilters}
          />
        )}
      </div>

      {/* 5. Personalized Section ("Picked for you") */}
      <PickedForYou
        destinations={destinations.length > 0 ? destinations : trendingItems.map((t) => t.destination)}
        onNavigate={onNavigate}
      />

      {/* 6. Experience Explorer */}
      {allPlaces.length > 0 && (
        <ExperienceExplorer
          placesWithDestinations={allPlaces}
          onNavigate={onNavigate}
          onSelectPlace={(place, destName) => {
            const matched = destinations.find((d) => d.name === destName);
            if (matched) {
              setQuickViewDest(matched);
            } else {
              onNavigate('/discover');
            }
          }}
        />
      )}

      {/* 7. Interactive Map Explorer Section */}
      <MapExplorerSection
        destinations={destinations.length > 0 ? destinations : trendingItems.map((t) => t.destination)}
        onNavigate={onNavigate}
      />

      {/* 8. Destination Quick View Modal */}
      <DestinationQuickModal
        destination={quickViewDest}
        isOpen={Boolean(quickViewDest)}
        onClose={() => setQuickViewDest(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
