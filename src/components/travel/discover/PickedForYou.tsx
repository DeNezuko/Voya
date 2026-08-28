import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Bookmark, ArrowUpRight, Check, HeartHandshake, UserCheck } from 'lucide-react';
import { Destination } from '../../../types';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';

export interface PersonaProfile {
  id: string;
  name: string;
  badge: string;
  description: string;
  destinationIds: { id: string; matchScore: number; reason: string }[];
}

export const PERSONAS: PersonaProfile[] = [
  {
    id: 'culture-foodie',
    name: 'Culture & Gastronomy',
    badge: 'Heritage & Culinary',
    description: 'Ancestral dining rituals, Michelin craftsmanship, and historic cobblestone lanes.',
    destinationIds: [
      {
        id: 'kyoto',
        matchScore: 99,
        reason: 'Matches your affinity for multi-course Kaiseki, tea masterclasses, and temple meditation.'
      },
      {
        id: 'san-sebastian',
        matchScore: 97,
        reason: 'World-record Michelin constellation and vibrant Parte Vieja pintxo crawls by the bay.'
      },
      {
        id: 'oaxaca',
        matchScore: 94,
        reason: 'Rich 7-mole heritage, artisanal wild agave mezcalerias, and indigenous textiles.'
      }
    ]
  },
  {
    id: 'alpine-wild',
    name: 'Alpine & Wilderness',
    badge: 'Pristine Nature',
    description: 'Glacial fjords, 4,000m summits, geothermal lagoons, and midnight skies.',
    destinationIds: [
      {
        id: 'swiss-alps',
        matchScore: 98,
        reason: 'Matterhorn cogwheel rail, crystalline high-alpine lakes, and thermal mountain spas.'
      },
      {
        id: 'lofoten',
        matchScore: 96,
        reason: 'Sheer Arctic fjord ascents, crimson water cabins, and dancing aurora borealis.'
      },
      {
        id: 'queenstown',
        matchScore: 93,
        reason: 'Fiordland helicopter landings, high country passes, and world-class Pinot Noir.'
      }
    ]
  },
  {
    id: 'mediterranean-coast',
    name: 'Coastal & Romantic',
    badge: 'Sun-Kissed Retreats',
    description: 'Cliffside pastel villages, private wooden boats, and sunset aperitivos.',
    destinationIds: [
      {
        id: 'amalfi',
        matchScore: 98,
        reason: 'Positano clifftop terraces, Riva boat charters to Capri, and Path of the Gods.'
      },
      {
        id: 'lake-como',
        matchScore: 96,
        reason: 'Neoclassical villa gardens, mirrored alpine waters, and Bellagio promenades.'
      },
      {
        id: 'santorini',
        matchScore: 95,
        reason: 'Caldera cliff perches, cobalt domes, and volcanic catamaran sunset cruises.'
      }
    ]
  }
];

export interface PickedForYouProps {
  destinations: Destination[];
  onNavigate: (path: string) => void;
}

export const PickedForYou: React.FC<PickedForYouProps> = ({
  destinations,
  onNavigate
}) => {
  const [selectedPersonaId, setSelectedPersonaId] = useState('culture-foodie');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();

  const currentPersona = PERSONAS.find((p) => p.id === selectedPersonaId) || PERSONAS[0];

  // Match destinations
  const matchedDestinations = currentPersona.destinationIds
    .map((item) => {
      const dest = destinations.find((d) => d.id === item.id);
      if (!dest) return null;
      return {
        ...dest,
        matchScore: item.matchScore,
        matchReason: item.reason
      };
    })
    .filter(Boolean) as (Destination & { matchScore: number; matchReason: string })[];

  const handleBookmark = async (e: React.MouseEvent, dest: Destination) => {
    e.stopPropagation();
    const saved = await savedService.toggleSave({
      type: 'destination',
      itemId: dest.id,
      title: dest.name,
      subtitle: `${dest.country} • ${dest.tagline}`,
      image: dest.coverImage,
      rating: dest.rating,
      tags: dest.tags
    });
    setSavedIds((prev) => ({ ...prev, [dest.id]: saved }));
    if (saved) {
      success(`Saved ${dest.name}`, 'Added to your destination collection.');
    } else {
      info(`Removed ${dest.name}`, 'Removed from saved items.');
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#141822] via-[#121620] to-[#0F1219] border border-white/[0.08] shadow-2xl">
      {/* Header with Persona Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F4A261]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Algorithm</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
            Picked For You
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xl">
            Tailored suggestions calibrated to your travel style, taste preferences, and favorite pacing.
          </p>
        </div>

        {/* Persona Switcher Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {PERSONAS.map((p) => {
            const isSelected = p.id === selectedPersonaId;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPersonaId(p.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] font-bold shadow-md'
                    : 'bg-white/[0.05] text-neutral-300 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Matched Destinations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <AnimatePresence mode="popLayout">
          {matchedDestinations.map((dest, idx) => (
            <motion.div
              key={`${selectedPersonaId}-${dest.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              onClick={() => onNavigate(`/destinations/${dest.id}`)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#171D2A] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between shadow-lg"
            >
              {/* Media Card Top */}
              <div className="relative h-48 overflow-hidden bg-[#1A212F]">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171D2A] via-transparent to-black/30" />

                {/* Match Score Badge */}
                <div className="absolute top-3 left-3">
                  <div className="px-2.5 py-1 rounded-full bg-[#E07A5F] text-[#0D1017] text-xs font-bold shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-current" />
                    <span>{dest.matchScore}% Match</span>
                  </div>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={(e) => handleBookmark(e, dest)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[dest.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${savedIds[dest.id] ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {dest.name}
                    </h3>
                    <span className="text-xs text-neutral-400">{dest.country}</span>
                  </div>

                  {/* AI Reason explanation box */}
                  <p className="text-xs text-neutral-300 mt-2 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] leading-relaxed">
                    <span className="text-[#F4A261] font-medium">Why it fits: </span>
                    {dest.matchReason}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="text-neutral-400 font-mono">
                    ${dest.averageDailyBudgetUSD}/day
                  </div>

                  <div className="flex items-center gap-1 font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>Plan Trip</span>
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
