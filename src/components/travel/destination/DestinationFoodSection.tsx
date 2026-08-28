import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Utensils,
  Sparkles,
  Star,
  MapPin,
  Clock,
  Plus,
  Flame,
  Award,
  Info
} from 'lucide-react';
import { Destination } from '../../../types';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export interface DestinationFoodSectionProps {
  destination: Destination;
  onPlanTrip: () => void;
  id?: string;
}

export const DestinationFoodSection: React.FC<DestinationFoodSectionProps> = ({
  destination,
  onPlanTrip,
  id = 'food'
}) => {
  const [activeTab, setActiveTab] = useState<'dishes' | 'restaurants'>('dishes');

  const dishes = destination.localDishes || [];
  const foodSpots = (destination.popularSpots || []).filter(
    (s) => s.category === 'eat' || s.tags.some((t) => t.toLowerCase().includes('food') || t.toLowerCase().includes('kaiseki') || t.toLowerCase().includes('dining') || t.toLowerCase().includes('michelin'))
  );

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#E07A5F]">
            Gastronomy & Culinary Culture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Food & Dining in {destination.name}
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Iconic regional dishes, generational recipes, street food alleys, and world-renowned chef’s tables.
          </p>
        </div>

        {/* View Switcher */}
        <div className="inline-flex rounded-xl bg-[#141924] p-1 border border-white/10 self-start">
          <button
            onClick={() => setActiveTab('dishes')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all ${
              activeTab === 'dishes'
                ? 'bg-[#E07A5F] text-white font-semibold shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Iconic Local Dishes ({dishes.length})
          </button>
          <button
            onClick={() => setActiveTab('restaurants')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all ${
              activeTab === 'restaurants'
                ? 'bg-[#E07A5F] text-white font-semibold shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Celebrated Tables & Izakayas ({foodSpots.length || 1})
          </button>
        </div>
      </div>

      {/* 1. Iconic Local Dishes View */}
      {activeTab === 'dishes' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="group rounded-2xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden bg-black/40">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-black/60 backdrop-blur-md text-[#F4A261] border border-white/10">
                  Est. ${dish.priceEstimateUSD}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {dish.name}
                    </h3>
                    {dish.localName && (
                      <span className="text-xs font-serif text-neutral-400">{dish.localName}</span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-300 font-light mt-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <div className="text-[11px] text-neutral-400">
                    <strong className="text-neutral-200">Where to taste:</strong> {dish.mustTryAt}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {dish.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] text-neutral-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* 2. Celebrated Restaurants View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {foodSpots.length === 0 ? (
            <div className="col-span-2 p-8 text-center rounded-2xl bg-[#141924] text-neutral-400">
              No specific restaurants cataloged yet.
            </div>
          ) : (
            foodSpots.map((spot, idx) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="group rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all p-6 flex flex-col justify-between space-y-4"
              >
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="relative w-full sm:w-40 h-32 rounded-2xl overflow-hidden shrink-0 bg-black/40">
                    <img
                      src={spot.image}
                      alt={spot.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-black/70 backdrop-blur-md text-white border border-white/10">
                      ★ {spot.rating.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#F4A261] uppercase tracking-wider">
                        {Array(spot.priceLevel).fill('$').join('')} • {spot.tags[0] || 'Dining'}
                      </span>
                      <span className="text-xs text-neutral-400 font-mono">
                        {spot.openingHours || 'Lunch & Dinner'}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {spot.name}
                    </h3>
                    <p className="text-xs text-neutral-300 font-light leading-relaxed">
                      {spot.tagline}
                    </p>

                    <div className="text-xs text-neutral-400 pt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                      <span>{spot.address}</span>
                    </div>
                  </div>
                </div>

                {/* Insider Reservation Tip */}
                {spot.tips && (
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-neutral-300 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#E07A5F] shrink-0 mt-0.5" />
                    <span><strong className="text-white">Reservation Secret:</strong> {spot.tips}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {spot.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded text-[10px] bg-white/[0.05] text-neutral-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Button
                    size="xs"
                    variant="accent"
                    onClick={onPlanTrip}
                    leftIcon={<Plus className="w-3.5 h-3.5 text-[#0F1115]" />}
                  >
                    Add to Itinerary
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </section>
  );
};
