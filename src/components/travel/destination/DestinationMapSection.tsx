import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Layers,
  Star,
  Clock,
  Compass,
  Navigation,
  Sparkles,
  ExternalLink,
  Plus
} from 'lucide-react';
import { Destination, Place } from '../../../types';
import { MapViewer } from '../MapViewer';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';

export interface DestinationMapSectionProps {
  destination: Destination;
  onAddToPlanner?: (place: Place) => void;
  id?: string;
}

export const DestinationMapSection: React.FC<DestinationMapSectionProps> = ({
  destination,
  onAddToPlanner,
  id = 'map'
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(
    destination.popularSpots?.[0] || null
  );

  const places = destination.popularSpots || [];

  const filterTabs = [
    { id: 'all', label: 'All Verified Pins' },
    { id: 'culture', label: 'Culture & Temples' },
    { id: 'eat', label: 'Culinary & Dining' },
    { id: 'stay', label: 'Accommodations' },
    { id: 'nature', label: 'Scenic & Nature' },
    { id: 'activity', label: 'Experiences' }
  ];

  const filteredPlaces = filterCategory === 'all'
    ? places
    : places.filter((p) => p.category === filterCategory);

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#E07A5F]">
            Spatial Cartography
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Interactive Destination Map
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Explore verified geo-coordinates, cluster distances, neighborhood boundaries, and signature waypoints across {destination.name}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="glass" size="sm">
            <Compass className="w-3.5 h-3.5 text-[#2A9D8F] mr-1" />
            {destination.coordinates.lat.toFixed(4)}° N, {destination.coordinates.lng.toFixed(4)}° E
          </Badge>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterCategory(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
              filterCategory === tab.id
                ? 'bg-white/[0.12] text-white font-semibold border border-white/20'
                : 'bg-[#141924] text-neutral-400 hover:text-white border border-white/[0.06]'
            }`}
          >
            {tab.label} ({tab.id === 'all' ? places.length : places.filter(p => p.category === tab.id).length})
          </button>
        ))}
      </div>

      {/* Map + Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-[#141924] border border-white/[0.08] p-4 sm:p-6 overflow-hidden">
        {/* Left 8 cols: Interactive Map Viewer */}
        <div className="lg:col-span-8 rounded-2xl overflow-hidden min-h-[420px] sm:min-h-[520px] relative border border-white/[0.08]">
          <MapViewer
            places={filteredPlaces.length > 0 ? filteredPlaces : places}
            centerCoordinates={destination.coordinates}
            selectedPlaceId={selectedPlace?.id}
            onSelectPlace={(p) => setSelectedPlace(p)}
          />
        </div>

        {/* Right 4 cols: Selected Pin Details & Pin Directory */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          {selectedPlace ? (
            <div className="p-5 rounded-2xl bg-black/40 border border-white/[0.08] space-y-4">
              <div className="relative h-40 w-full rounded-xl overflow-hidden bg-black/40">
                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-black/70 backdrop-blur-md text-[#F4A261]">
                  {selectedPlace.category}
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-black/70 backdrop-blur-md text-white">
                  ★ {selectedPlace.rating.toFixed(2)}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-white leading-snug">
                  {selectedPlace.name}
                </h4>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  {selectedPlace.tagline}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                  <span className="truncate">{selectedPlace.address}</span>
                </div>
              </div>

              {selectedPlace.tips && (
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-[#F4A261] flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E07A5F] shrink-0 mt-0.5" />
                  <span>{selectedPlace.tips}</span>
                </div>
              )}

              {onAddToPlanner && (
                <Button
                  size="sm"
                  variant="accent"
                  fullWidth
                  leftIcon={<Plus className="w-4 h-4 text-[#0F1115]" />}
                  onClick={() => onAddToPlanner(selectedPlace)}
                  className="bg-[#E07A5F] hover:bg-[#c9674e] text-white"
                >
                  Add {selectedPlace.name} to Plan
                </Button>
              )}
            </div>
          ) : (
            <div className="p-6 text-center rounded-2xl bg-black/20 border border-white/5 text-xs text-neutral-400">
              Select a pin on the map to inspect coordinates, opening hours, and insider advice.
            </div>
          )}

          {/* Quick List Directory */}
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Waypoint Directory ({filteredPlaces.length}):
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar pr-1">
              {filteredPlaces.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlace(p)}
                  className={`w-full p-2.5 rounded-xl text-left text-xs transition-all flex items-center justify-between ${
                    selectedPlace?.id === p.id
                      ? 'bg-white/[0.12] text-white border border-white/15'
                      : 'bg-white/[0.02] text-neutral-300 hover:bg-white/[0.06] border border-white/5'
                  }`}
                >
                  <div className="truncate pr-2 font-medium">{p.name}</div>
                  <span className="text-[10px] text-neutral-400 shrink-0 font-mono">
                    ★ {p.rating}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
