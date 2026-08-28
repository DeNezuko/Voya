import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Star,
  Clock,
  MapPin,
  Bookmark,
  Sparkles,
  Utensils,
  Landmark,
  Trees,
  Bed,
  ArrowUpRight,
  Info
} from 'lucide-react';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';
import { Button } from '../../ui/Button';

export interface DiscoverExperiencesSectionProps {
  onNavigate: (path: string) => void;
}

export const DiscoverExperiencesSection: React.FC<DiscoverExperiencesSectionProps> = ({
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const { success, info } = useToast();

  const categories = [
    { id: 'all', label: 'All Experiences' },
    { id: 'dining', label: 'Michelin & Culinary' },
    { id: 'adventure', label: 'Alpine & Nature' },
    { id: 'culture', label: 'Heritage & Arts' },
    { id: 'luxury', label: 'Private Charters' }
  ];

  const experiences = [
    {
      id: 'exp-1',
      title: 'Private Riva Wooden Boat Charter to Capri Grottos',
      destination: 'Amalfi Coast, Italy',
      category: 'luxury',
      duration: '4.0 hrs',
      priceLevel: 4,
      rating: 4.99,
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop',
      tip: 'Ask skipper Marco to anchor inside the secluded Green Grotto before midday.',
      tag: 'Exclusive Charter'
    },
    {
      id: 'exp-2',
      title: 'Gion Sasaki 3-Star Michelin Kaiseki Master Dinner',
      destination: 'Kyoto, Japan',
      category: 'dining',
      duration: '2.5 hrs',
      priceLevel: 4,
      rating: 4.98,
      image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?q=80&w=800&auto=format&fit=crop',
      tip: 'Chef Sasaki cooks over open cedar embers; the matsutake broth is unforgettable.',
      tag: '3★ Michelin Counter'
    },
    {
      id: 'exp-3',
      title: 'Gornergrat Cogwheel Rail & Matterhorn Summit Trek',
      destination: 'Swiss Alps, Switzerland',
      category: 'adventure',
      duration: '5.0 hrs',
      priceLevel: 3,
      rating: 4.97,
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
      tip: 'Take the first 07:00 train to catch the Matterhorn mirrored in Riffelsee without wind.',
      tag: 'High Altitude Rail'
    },
    {
      id: 'exp-4',
      title: 'Midnight Sun Sea Kayaking in Reinefjorden',
      destination: 'Lofoten Islands, Norway',
      category: 'adventure',
      duration: '3.5 hrs',
      priceLevel: 3,
      rating: 4.95,
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop',
      tip: 'Pristine emerald water calm enough to hear Arctic terns calling across the fjord.',
      tag: 'Arctic Wilderness'
    },
    {
      id: 'exp-5',
      title: 'Centuries-Old Ancestral Mezcal Tasting in Matatlán',
      destination: 'Oaxaca, Mexico',
      category: 'dining',
      duration: '3.0 hrs',
      priceLevel: 2,
      rating: 4.96,
      image: 'https://images.unsplash.com/photo-1512815046276-8802279fb042?q=80&w=800&auto=format&fit=crop',
      tip: 'Taste wild Tobalá agave roasted in subterranean stone pit ovens for five days.',
      tag: 'Artisanal Distillation'
    },
    {
      id: 'exp-6',
      title: 'Private Tea Ceremony with 15th-Generation Urasenke Master',
      destination: 'Kyoto, Japan',
      category: 'culture',
      duration: '2.0 hrs',
      priceLevel: 3,
      rating: 4.99,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
      tip: 'Held in a 400-year-old preserved sub-temple garden closed to the general public.',
      tag: 'Ancestral Masterclass'
    }
  ];

  const filtered = experiences.filter((exp) => {
    if (selectedCategory === 'all') return true;
    return exp.category === selectedCategory;
  });

  const handleBookmark = async (e: React.MouseEvent, exp: typeof experiences[0]) => {
    e.stopPropagation();
    const saved = await savedService.toggleSave({
      type: 'place',
      itemId: exp.id,
      title: exp.title,
      subtitle: exp.destination,
      image: exp.image,
      rating: exp.rating,
      tags: [exp.tag, exp.category]
    });
    setSavedIds((prev) => ({ ...prev, [exp.id]: saved }));
    if (saved) {
      success(`Saved ${exp.title}`, 'Added to your saved experiences.');
    } else {
      info(`Removed ${exp.title}`, 'Removed from saved experiences.');
    }
  };

  const renderPriceLevel = (level: number) => {
    return (
      <span className="text-xs font-mono text-neutral-400">
        <span className="text-white font-bold">{'$'.repeat(level)}</span>
        <span className="text-neutral-600">{'$'.repeat(Math.max(0, 4 - level))}</span>
      </span>
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Compass className="w-3.5 h-3.5" />
            <span>Unmissable Moments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
            Discover experiences
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
            From private boat charters in Positano to tea ceremonies with ancestral masters in Kyoto.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] font-bold shadow-md'
                    : 'bg-[#141924] text-neutral-300 border-white/10 hover:text-white hover:bg-[#181E2B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Experiences */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => onNavigate('/discover')}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between shadow-xl"
            >
              {/* Media Card Top */}
              <div className="relative h-56 overflow-hidden bg-[#181E2B]">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

                {/* Destination Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                    {exp.destination}
                  </span>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={(e) => handleBookmark(e, exp)}
                  className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-colors ${
                    savedIds[exp.id]
                      ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                      : 'bg-black/50 text-white/80 border-white/20 hover:text-white hover:bg-black/70'
                  }`}
                  aria-label="Save experience"
                >
                  <Bookmark className={`w-4 h-4 ${savedIds[exp.id] ? 'fill-current' : ''}`} />
                </button>

                {/* Rating Badge */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white text-xs font-semibold">
                  <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                  <span>{exp.rating.toFixed(2)}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#E07A5F]/15 text-[#E07A5F] text-[11px] font-semibold border border-[#E07A5F]/20">
                    {exp.tag}
                  </span>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors mt-2 leading-snug">
                    {exp.title}
                  </h3>

                  {/* Insider Tip Badge */}
                  <div className="mt-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-neutral-300 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-[#F4A261] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">"{exp.tip}"</span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span>{exp.duration}</span>
                  </div>

                  <div>{renderPriceLevel(exp.priceLevel)}</div>

                  <div className="flex items-center gap-1 font-bold text-[#E07A5F] group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
