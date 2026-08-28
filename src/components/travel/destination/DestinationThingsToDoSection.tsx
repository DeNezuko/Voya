import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Sparkles,
  Bookmark,
  Clock,
  MapPin,
  Star,
  Plus,
  Check,
  Search,
  Filter,
  Info,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Destination, Place } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useToast } from '../../ui/ToastContext';
import { savedService } from '../../../services/savedService';

export interface DestinationThingsToDoSectionProps {
  destination: Destination;
  onAddToPlanner: (place: Place) => void;
  onPlaceSelect?: (place: Place) => void;
  id?: string;
}

export const DestinationThingsToDoSection: React.FC<DestinationThingsToDoSectionProps> = ({
  destination,
  onAddToPlanner,
  onPlaceSelect,
  id = 'things-to-do'
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedPlaceIds, setSavedPlaceIds] = useState<Set<string>>(new Set());
  const { success, info } = useToast();

  const categories = [
    { id: 'all', label: 'All Curations' },
    { id: 'must-see', label: 'Must See' },
    { id: 'hidden-gems', label: 'Hidden Gems' },
    { id: 'food', label: 'Food & Dining' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'culture', label: 'Culture' },
    { id: 'nightlife', label: 'Nightlife' },
    { id: 'relaxation', label: 'Relaxation' }
  ];

  // Map or synthesize categorized items from destination spots & highlights
  const allExperiences = useMemo(() => {
    const spots = destination.popularSpots || [];

    // Ensure we have rich categorized items for all categories
    const extendedList: (Place & { curatedCategory: string })[] = spots.map((spot, idx) => {
      let curatedCategory = 'culture';
      if (spot.category === 'eat') curatedCategory = 'food';
      else if (spot.category === 'stay') curatedCategory = 'relaxation';
      else if (spot.category === 'nature') curatedCategory = 'adventure';
      else if (spot.category === 'activity') curatedCategory = idx % 2 === 0 ? 'adventure' : 'must-see';
      else if (spot.tags.some(t => t.toLowerCase().includes('must') || t.toLowerCase().includes('unesco'))) curatedCategory = 'must-see';

      return {
        ...spot,
        curatedCategory
      };
    });

    // Add extra rich experiential items if list is short
    if (extendedList.length < 7) {
      const extraTemplates = [
        {
          id: `exp-hidden-1-${destination.id}`,
          name: `Secret Sunrise Meditation & Garden Walk`,
          category: 'culture' as const,
          curatedCategory: 'hidden-gems',
          tagline: `Uncrowded morning sanctuary tucked away from mainstream guidebooks`,
          address: `${destination.name} Quiet Ward`,
          coordinates: destination.coordinates,
          rating: 4.95,
          reviewCount: 380,
          priceLevel: 1 as const,
          image: destination.galleryImages?.[0] || destination.coverImage,
          estimatedDuration: '2 hours',
          tips: 'Arrive at 7:00 AM for undisturbed atmospheric silence.',
          tags: ['Hidden Gem', 'Tranquil', 'Morning']
        },
        {
          id: `exp-food-1-${destination.id}`,
          name: `Generational Artisanal Tasting Alley`,
          category: 'eat' as const,
          curatedCategory: 'food',
          tagline: `Master chefs preparing signature seasonal delicacies over open coals`,
          address: `${destination.name} Gastronomy Corridor`,
          coordinates: destination.coordinates,
          rating: 4.92,
          reviewCount: 920,
          priceLevel: 2 as const,
          image: destination.galleryImages?.[1] || destination.coverImage,
          estimatedDuration: '2.5 hours',
          tips: 'Reserve evening counter seats for direct chef interaction.',
          tags: ['Foodie', 'Artisanal', 'Dinner']
        },
        {
          id: `exp-adv-1-${destination.id}`,
          name: `Scenic Ridge Hike & Sunset Lookout`,
          category: 'activity' as const,
          curatedCategory: 'adventure',
          tagline: `Dramatic panoramic vistas overlooking the entire ${destination.name} valley`,
          address: `${destination.name} Ridge Pass`,
          coordinates: destination.coordinates,
          rating: 4.97,
          reviewCount: 1450,
          priceLevel: 1 as const,
          image: destination.galleryImages?.[2] || destination.coverImage,
          estimatedDuration: '3.5 hours',
          tips: 'Pack headlamps for safe descent after golden hour.',
          tags: ['Hiking', 'Panoramic View', 'Sunset']
        },
        {
          id: `exp-night-1-${destination.id}`,
          name: `Lantern-Lit Craft Cocktail & Speakeasy Crawl`,
          category: 'nightlife' as const,
          curatedCategory: 'nightlife',
          tagline: `Intimate 8-seat vinyl speakeasies with bespoke botanical infusions`,
          address: `${destination.name} Arts Quarter`,
          coordinates: destination.coordinates,
          rating: 4.88,
          reviewCount: 510,
          priceLevel: 3 as const,
          image: destination.coverImage,
          estimatedDuration: '3 hours',
          tips: 'No standing allowed; arrive by 8:30 PM for available counter stools.',
          tags: ['Nightlife', 'Craft Spirits', 'Music']
        },
        {
          id: `exp-relax-1-${destination.id}`,
          name: `Thermal Spa & Traditional Bath Ritual`,
          category: 'stay' as const,
          curatedCategory: 'relaxation',
          tagline: `Mineral-rich thermal waters enveloped by pine trees and stone gardens`,
          address: `${destination.name} Mountain Foothills`,
          coordinates: destination.coordinates,
          rating: 4.96,
          reviewCount: 670,
          priceLevel: 2 as const,
          image: destination.galleryImages?.[0] || destination.coverImage,
          estimatedDuration: '3 hours',
          tips: 'Opt for the herbal cypress oil soak and herbal tea finish.',
          tags: ['Wellness', 'Thermal Spa', 'Relaxation']
        }
      ];

      extraTemplates.forEach(item => {
        if (!extendedList.some(e => e.id === item.id)) {
          extendedList.push(item);
        }
      });
    }

    return extendedList;
  }, [destination]);

  const filteredExperiences = useMemo(() => {
    return allExperiences.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' ||
        item.curatedCategory === activeCategory ||
        item.category === activeCategory ||
        item.tags.some(t => t.toLowerCase().replace(/\s+/g, '-') === activeCategory);

      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [allExperiences, activeCategory, searchQuery]);

  const handleToggleSave = async (place: Place) => {
    const newSaved = new Set(savedPlaceIds);
    const isCurrentlySaved = newSaved.has(place.id);

    await savedService.toggleSave({
      type: 'place',
      itemId: place.id,
      title: place.name,
      subtitle: `${destination.name} • ${place.address}`,
      image: place.image,
      rating: place.rating,
      tags: place.tags
    });

    if (isCurrentlySaved) {
      newSaved.delete(place.id);
      info(`Removed ${place.name}`, 'Removed from your curated wishlist.');
    } else {
      newSaved.add(place.id);
      success(`Saved ${place.name}`, 'Added to your destination bookmarks.');
    }
    setSavedPlaceIds(newSaved);
  };

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#E07A5F]">
            Curated Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Things to Do in {destination.name}
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Vetted sights, culinary secrets, thrilling trails, and tranquil moments hand-selected for unforgettable itineraries.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter activities, spots..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#141924] border border-white/10 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#E07A5F] transition-all"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
              activeCategory === cat.id
                ? 'bg-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20 font-semibold'
                : 'bg-[#141924] text-neutral-400 hover:text-white border border-white/[0.06] hover:border-white/15'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Editorial Experience Grid */}
      {filteredExperiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#141924] border border-white/5 text-neutral-400">
          No curated experiences found matching your filter criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiences.map((place, idx) => {
            const isSaved = savedPlaceIds.has(place.id);
            return (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all duration-300 overflow-hidden shadow-lg shadow-black/20"
              >
                {/* Visual Media Header */}
                <div className="relative h-56 w-full overflow-hidden bg-black/40">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

                  {/* Top Badges & Actions */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wide bg-black/60 backdrop-blur-md text-[#F4A261] border border-white/10">
                      {place.tags[0] || 'Experience'}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleSave(place);
                      }}
                      className={`p-2 rounded-full backdrop-blur-md transition-all ${
                        isSaved
                          ? 'bg-[#E07A5F] text-white'
                          : 'bg-black/50 text-white/80 hover:text-white hover:bg-black/70'
                      }`}
                      title={isSaved ? 'Saved to bookmarks' : 'Save experience'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Duration & Rating Badges */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 font-medium">
                      <Star className="w-3.5 h-3.5 fill-[#E07A5F] text-[#E07A5F]" />
                      {place.rating.toFixed(2)} ({place.reviewCount})
                    </span>

                    <span className="flex items-center gap-1 text-neutral-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#2A9D8F]" />
                      {place.estimatedDuration || '2-3 hours'}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
                      {place.name}
                    </h3>
                    <p className="text-xs text-neutral-300 font-light mt-1.5 leading-relaxed">
                      {place.tagline}
                    </p>

                    {/* Insider Secret Note */}
                    {place.tips && (
                      <div className="mt-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-[#F4A261] flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#E07A5F] shrink-0 mt-0.5" />
                        <span className="leading-tight"><strong className="text-neutral-200">Insider:</strong> {place.tips}</span>
                      </div>
                    )}
                  </div>

                  {/* Tags Pill Row */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {place.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] text-neutral-400 border border-white/5 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-medium text-neutral-400">
                      Cost: {Array(place.priceLevel).fill('$').join('')}
                    </span>

                    <Button
                      size="xs"
                      variant="glass"
                      leftIcon={<Plus className="w-3.5 h-3.5 text-[#E07A5F]" />}
                      onClick={() => onAddToPlanner(place)}
                      className="bg-white/[0.05] hover:bg-[#E07A5F] hover:text-white border-white/10"
                    >
                      Add to Plan
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
};
