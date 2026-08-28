import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Maximize2, RotateCcw, Navigation, Star, Clock, MapPin, X, ArrowRight } from 'lucide-react';
import { Place, ItineraryItem } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface MapViewerProps {
  places?: Place[];
  itineraryItems?: ItineraryItem[];
  centerCoordinates?: { lat: number; lng: number };
  activePlaceId?: string;
  onSelectPlace?: (place: Place) => void;
  className?: string;
  id?: string;
}

export const MapViewer: React.FC<MapViewerProps> = ({
  places = [],
  itineraryItems = [],
  centerCoordinates = { lat: 35.0116, lng: 135.7681 },
  activePlaceId,
  onSelectPlace,
  className = '',
  id
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedSpot, setSelectedSpot] = useState<Place | null>(null);

  // Combine places from direct prop or itinerary items
  const allPlaces: { place: Place; order?: number; time?: string }[] = [];
  
  if (itineraryItems.length > 0) {
    itineraryItems.forEach((item, idx) => {
      allPlaces.push({
        place: item.place,
        order: item.order || idx + 1,
        time: item.startTime
      });
    });
  } else if (places.length > 0) {
    places.forEach((p, idx) => {
      allPlaces.push({ place: p, order: idx + 1 });
    });
  }

  // Pre-calculate relative positions based on lat/lng relative to center
  const getRelativePos = (lat: number, lng: number) => {
    // scale factor
    const scale = 2500 * zoom;
    const dx = (lng - centerCoordinates.lng) * scale;
    const dy = -(lat - centerCoordinates.lat) * scale; // invert Y for canvas
    return {
      x: 50 + (dx / 10) + pan.x,
      y: 50 + (dy / 10) + pan.y
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev * 1.25, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev / 1.25, 0.6));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedSpot(null);
  };

  return (
    <div
      id={id}
      className={`relative w-full h-[520px] rounded-2xl bg-[#0D1017] border border-white/[0.08] overflow-hidden select-none cursor-grab active:cursor-grabbing shadow-2xl ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Topographic & Modern Cartography Background */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
            <circle cx="20" cy="20" r="0.75" fill="rgba(224, 122, 95, 0.4)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      {/* Decorative Contours */}
      <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden">
        <svg viewBox="0 0 800 600" className="w-full h-full">
          <path
            d="M 50 300 C 200 150, 400 450, 750 250"
            fill="none"
            stroke="#E07A5F"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 100 400 C 300 250, 500 500, 700 350"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Route Polylines connecting pins */}
      {allPlaces.length > 1 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <path
            d={allPlaces.reduce((acc, curr, idx) => {
              const pos = getRelativePos(curr.place.coordinates.lat, curr.place.coordinates.lng);
              const px = `${pos.x}%`;
              const py = `${pos.y}%`;
              return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
            }, '')}
            fill="none"
            stroke="#E07A5F"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            className="animate-pulse"
          />
        </svg>
      )}

      {/* Map Pins */}
      {allPlaces.map(({ place, order, time }, index) => {
        const pos = getRelativePos(place.coordinates.lat, place.coordinates.lng);
        const isSelected = selectedSpot?.id === place.id || activePlaceId === place.id;

        return (
          <div
            key={place.id}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -100%)'
            }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedSpot(place);
              onSelectPlace?.(place);
            }}
            className="absolute z-10 cursor-pointer group"
          >
            <motion.div
              whileHover={{ scale: 1.15 }}
              animate={isSelected ? { scale: [1, 1.2, 1.1] } : { scale: 1 }}
              className="relative flex flex-col items-center"
            >
              {/* Pin Pill Label */}
              <div className={`
                px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 shadow-xl border transition-all whitespace-nowrap mb-1
                ${isSelected
                  ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F] ring-4 ring-[#E07A5F]/20'
                  : 'bg-[#151922]/95 backdrop-blur-md text-white border-white/20 group-hover:border-[#E07A5F]/60'
                }
              `}>
                <span className="w-4 h-4 rounded-full bg-black/30 flex items-center justify-center text-[9px] font-mono">
                  {order || index + 1}
                </span>
                <span>{place.name}</span>
                {time && <span className="text-[9px] opacity-75 font-mono">({time})</span>}
              </div>

              {/* Pin Pointer Anchor */}
              <div className={`w-3 h-3 rotate-45 border-r border-b ${isSelected ? 'bg-[#E07A5F] border-[#E07A5F]' : 'bg-[#151922] border-white/20'}`} />
              <div className="w-2 h-2 rounded-full bg-[#E07A5F] mt-0.5 shadow-glow" />
            </motion.div>
          </div>
        );
      })}

      {/* Map Floating UI Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 bg-[#161A24]/90 backdrop-blur-xl border border-white/10 p-1.5 rounded-xl shadow-xl">
        <button
          onClick={handleZoomIn}
          className="p-2 text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <div className="h-[1px] bg-white/10" />
        <button
          onClick={handleZoomOut}
          className="p-2 text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <div className="h-[1px] bg-white/10" />
        <button
          onClick={handleReset}
          className="p-2 text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title="Reset Map Position"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Map Info Bar Badge */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 bg-[#121620]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs text-neutral-300">
        <Navigation className="w-3.5 h-3.5 text-[#E07A5F]" />
        <span>Interactive Map Route</span>
        <span className="text-neutral-500">•</span>
        <span className="font-mono text-[11px] text-neutral-400">{allPlaces.length} stops plotted</span>
      </div>

      {/* Selected Spot Detail Popup Drawer */}
      <AnimatePresence>
        {selectedSpot && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="absolute bottom-4 right-4 z-30 w-80 bg-[#161B26]/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-4 shadow-2xl shadow-black/80"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <Badge variant="accent" size="xs">{selectedSpot.category}</Badge>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-white">
                  <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                  <span>{selectedSpot.rating}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedSpot(null)}
                className="text-neutral-400 hover:text-white p-1 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-3">
              <img
                src={selectedSpot.image}
                alt={selectedSpot.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-white leading-tight truncate">{selectedSpot.name}</h4>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">{selectedSpot.address}</p>
              </div>
            </div>

            {selectedSpot.tips && (
              <div className="mt-2.5 p-2 rounded-lg bg-black/40 border border-white/[0.06] text-[11px] text-[#F4A261] italic">
                “{selectedSpot.tips}”
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
