import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Sparkles, Compass, ArrowRight, X, Calendar } from 'lucide-react';
import { destinationService } from '../../services/destinationService';
import { tripService } from '../../services/tripService';
import { Destination, Trip } from '../../types';
import { Badge } from '../ui/Badge';

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
  id?: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  id
}) => {
  const [query, setQuery] = useState('');
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const load = async () => {
      const d = await destinationService.getDestinations({ search: query });
      const t = await tripService.getAllTrips();
      setDestinations(d);
      setTrips(
        query ? t.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()) || item.destinationName.toLowerCase().includes(query.toLowerCase())) : t
      );
    };

    const timer = setTimeout(load, 80);
    return () => clearTimeout(timer);
  }, [query, isOpen]);

  if (!isOpen) return null;

  return (
    <div id={id} className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Palette Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        transition={{ duration: 0.18 }}
        className="relative w-full max-w-2xl bg-[#141822] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10"
      >
        {/* Search input header */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-[#11141C]">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Search destinations, trips, cuisines, or travel vibes (e.g. Kyoto, Alps, Slow)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none text-white text-sm px-3 focus:outline-none placeholder-neutral-500"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded text-neutral-400 ml-2">
            ESC
          </kbd>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar space-y-6">
          {/* Quick AI Planner Trigger */}
          <div
            onClick={() => {
              onNavigate('/planner');
              onClose();
            }}
            className="p-3.5 rounded-xl bg-gradient-to-r from-[#E07A5F]/15 via-[#F2CC8F]/10 to-transparent border border-[#E07A5F]/30 hover:border-[#E07A5F]/60 cursor-pointer flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E07A5F] flex items-center justify-center text-[#0F1115]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#F4A261]">Generate a custom AI itinerary</h4>
                <p className="text-[11px] text-neutral-400">Design multi-day journeys tailored to your budget & pace</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#E07A5F] group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Destinations Category */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 px-1 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>Destinations ({destinations.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {destinations.slice(0, 4).map((dest) => (
                <div
                  key={dest.id}
                  onClick={() => {
                    onNavigate(`/destinations/${dest.id}`);
                    onClose();
                  }}
                  className="p-2.5 rounded-xl bg-[#1A1F2C]/60 hover:bg-[#202738] border border-white/[0.06] hover:border-white/20 cursor-pointer flex items-center gap-3 transition-colors"
                >
                  <img
                    src={dest.coverImage}
                    alt={dest.name}
                    className="w-10 h-10 rounded-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-white truncate">{dest.name}</div>
                    <div className="text-[11px] text-neutral-400 truncate">{dest.country} • ${dest.averageDailyBudgetUSD}/day</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trips Category */}
          {trips.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 px-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                <span>Your Trips ({trips.length})</span>
              </div>

              <div className="flex flex-col gap-2">
                {trips.slice(0, 3).map((trip) => (
                  <div
                    key={trip.id}
                    onClick={() => {
                      onNavigate(`/trips/${trip.id}`);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-[#1A1F2C]/60 hover:bg-[#202738] border border-white/[0.06] hover:border-white/20 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={trip.coverImage}
                        alt={trip.title}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate">{trip.title}</div>
                        <div className="text-[11px] text-neutral-400 truncate">
                          {trip.destinationName} • {trip.startDate}
                        </div>
                      </div>
                    </div>

                    <Badge variant="emerald" size="xs">
                      {trip.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
