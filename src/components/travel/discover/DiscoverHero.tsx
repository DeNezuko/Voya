import React from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, X, Compass } from 'lucide-react';

export interface DiscoverHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectSuggestion: (query: string) => void;
}

export const SUGGESTIONS = [
  { label: 'Cherry blossoms in Kyoto', query: 'Kyoto' },
  { label: 'Cliffside sunset in Positano', query: 'Amalfi' },
  { label: 'Alpine fondue in Zermatt', query: 'Swiss Alps' },
  { label: 'Pinot tasting in Queenstown', query: 'Queenstown' },
  { label: 'Northern lights in Lofoten', query: 'Lofoten' },
  { label: 'Pintxos in San Sebastián', query: 'San Sebastian' },
  { label: 'Riva boat on Lake Como', query: 'Lake Como' },
  { label: 'Mezcal & mole in Oaxaca', query: 'Oaxaca' },
  { label: 'Caldera views in Santorini', query: 'Santorini' }
];

export const DiscoverHero: React.FC<DiscoverHeroProps> = ({
  searchQuery,
  onSearchChange,
  onSelectSuggestion
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#161B26] via-[#121620] to-[#0D1017] border border-white/[0.08] p-6 sm:p-10 lg:p-12 shadow-2xl">
      {/* Subtle Background Glow Elements */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#E07A5F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#F4A261]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Curated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md text-xs font-semibold text-[#F4A261] mb-5 shadow-sm"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Voya Editorial Atlas</span>
        </motion.div>

        {/* Hero Editorial Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]"
        >
          Go somewhere worth remembering.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-3 text-sm sm:text-base text-neutral-300 max-w-xl font-light leading-relaxed"
        >
          Explore handpicked sanctuaries, timeless cultures, and breathtaking landscapes chosen for profound character.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full mt-7 relative max-w-2xl"
        >
          <div className="relative flex items-center bg-[#181E2B]/90 backdrop-blur-xl border border-white/15 hover:border-white/25 focus-within:border-[#E07A5F] focus-within:ring-2 focus-within:ring-[#E07A5F]/20 rounded-2xl p-2 transition-all shadow-xl shadow-black/50">
            <div className="pl-3 pr-2 text-neutral-400">
              <Search className="w-5 h-5 text-[#E07A5F]" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search destinations, experiences, cities, vibes..."
              className="w-full bg-transparent text-white text-sm sm:text-base placeholder-neutral-400 focus:outline-none py-2 px-1"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors mr-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] text-[11px] font-mono text-neutral-300 border border-white/10">
              <Sparkles className="w-3 h-3 text-[#F4A261]" />
              <span>AI Atlas</span>
            </div>
          </div>
        </motion.div>

        {/* Contextual Suggestions Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-2xl"
        >
          <span className="text-xs text-neutral-400 font-medium mr-1">Popular right now:</span>
          {SUGGESTIONS.map((item) => (
            <button
              key={item.label}
              onClick={() => onSelectSuggestion(item.query)}
              className="px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] hover:border-white/20 text-xs text-neutral-300 hover:text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
