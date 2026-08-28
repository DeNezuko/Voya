import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Navigation,
  Sparkles,
  Layers,
  ArrowRight,
  Compass,
  Clock,
  CheckCircle2,
  Share2,
  Route
} from 'lucide-react';
import { Button } from '../../ui/Button';

export interface MapPlanningShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

export const MapPlanningShowcaseSection: React.FC<MapPlanningShowcaseSectionProps> = ({
  onNavigate
}) => {
  const [activePinId, setActivePinId] = useState<string>('pin-1');

  const waypoints = [
    {
      id: 'pin-1',
      number: '01',
      title: 'Kiyomizu-dera & Sannenzaka Alleys',
      category: 'Historic Temple & Walk',
      time: '08:30 AM',
      coords: { x: '24%', y: '68%' },
      transitToNext: '8 min scenic stroll',
      desc: 'Early morning wooden stage vistas overlooking Kyoto city, followed by cobblestone preservation lanes.'
    },
    {
      id: 'pin-2',
      number: '02',
      title: 'Ninenzaka Teahouse & Ceramic Kiln',
      category: 'Artisan Masterclass',
      time: '10:45 AM',
      coords: { x: '42%', y: '52%' },
      transitToNext: '12 min green taxi',
      desc: 'Historic tatami Starbucks townhouse and traditional Shimizu pottery studio.'
    },
    {
      id: 'pin-3',
      number: '03',
      title: 'Nanzen-ji Temple & Brick Aqueduct',
      category: 'Zen Architecture',
      time: '01:30 PM',
      coords: { x: '68%', y: '36%' },
      transitToNext: '10 min walk via Philosopher\'s Path',
      desc: 'Colossal Sanmon gate and tranquil moss gardens under the iconic 1890 brick Lake Biwa canal.'
    },
    {
      id: 'pin-4',
      number: '04',
      title: 'Honke Owariya Ancient Soba Tasting',
      category: 'Historic Michelin Dining',
      time: '04:00 PM',
      coords: { x: '82%', y: '22%' },
      transitToNext: 'Destination complete',
      desc: '550-year-old continuous buckwheat soba master crafting 8-tier stacked cedar boxes.'
    }
  ];

  const activeWaypoint = waypoints.find((w) => w.id === activePinId) || waypoints[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-[#121622] border border-white/15 shadow-2xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
              <Route className="w-3.5 h-3.5" />
              <span>Cartographic Precision</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              Map-based planning showcase
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
              Voya automatically clusters destinations geographically to eliminate wasted travel time and backtracking across town.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>AI Cluster Optimization: +42% Efficiency</span>
          </div>
        </div>

        {/* 2-Column: Map Canvas on Left, Selected Waypoint Panel on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Custom Vector-Styled Interactive Map Surface (7 Cols) */}
          <div className="lg:col-span-7 relative h-[400px] sm:h-[460px] rounded-2xl bg-[#0B0E14] border border-white/10 overflow-hidden shadow-inner flex items-center justify-center p-6">
            {/* Grid styling background */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0E14] via-transparent to-[#161F2E]/40" />

            {/* SVG Connecting Route Curve */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                d="M 24 68 Q 32 60 42 52 T 68 36 T 82 22"
                fill="none"
                stroke="#E07A5F"
                strokeWidth="2"
                strokeDasharray="4 3"
                className="animate-pulse"
              />
            </svg>

            {/* Interactive Pins */}
            {waypoints.map((wp) => {
              const isSelected = activePinId === wp.id;
              return (
                <button
                  key={wp.id}
                  onClick={() => setActivePinId(wp.id)}
                  style={{ left: wp.coords.x, top: wp.coords.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 z-20 group ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                  aria-label={`View waypoint ${wp.title}`}
                >
                  <div
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center font-mono font-bold text-xs shadow-2xl transition-all ${
                      isSelected
                        ? 'bg-[#E07A5F] text-[#0D1017] ring-4 ring-[#E07A5F]/30 scale-105'
                        : 'bg-[#181F2D] text-white border border-white/20 hover:border-white/40'
                    }`}
                  >
                    {wp.number}
                  </div>

                  {/* Tooltip on pin */}
                  <div
                    className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-lg bg-black/90 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white whitespace-nowrap pointer-events-none transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {wp.title.split('&')[0]}
                  </div>
                </button>
              );
            })}

            {/* Live Map Legend Floating Capsule */}
            <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-neutral-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E07A5F] animate-ping" />
              <span>Kyoto Eastern Heritage Corridor</span>
            </div>
          </div>

          {/* Right: Selected Waypoint Detail Card (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWaypoint.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="p-6 rounded-2xl bg-[#171E2B] border border-white/15 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#E07A5F]/20 text-[#E07A5F] text-xs font-bold font-mono">
                    STOP {activeWaypoint.number} • {activeWaypoint.time}
                  </span>
                  <span className="text-xs text-neutral-400 font-semibold">{activeWaypoint.category}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-white">
                  {activeWaypoint.title}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {activeWaypoint.desc}
                </p>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-neutral-300 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#F4A261] shrink-0" />
                  <span>
                    <strong className="text-white">Next Leg: </strong>
                    {activeWaypoint.transitToNext}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between text-xs">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-neutral-400">Total Route Time</span>
                <span className="font-semibold text-white mt-0.5">38 mins total transit across 4 stops</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => onNavigate('/destinations/kyoto')}
              >
                Explore Full Map
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
