import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  Sparkles,
  Calendar,
  MapPin,
  Star,
  Compass,
  DollarSign,
  Share2,
  Check
} from 'lucide-react';
import { Destination } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';

export interface DestinationHeroProps {
  destination: Destination;
  isSaved: boolean;
  onToggleSave: () => void;
  onPlanTrip: () => void;
  onBack: () => void;
  onNavigateSection?: (sectionId: string) => void;
  activeSection?: string;
}

export const DestinationHero: React.FC<DestinationHeroProps> = ({
  destination,
  isSaved,
  onToggleSave,
  onPlanTrip,
  onBack,
  onNavigateSection,
  activeSection = 'overview'
}) => {
  const sections = [
    { id: 'intelligence', label: 'Intelligence' },
    { id: 'things-to-do', label: 'Things to Do' },
    { id: 'where-to-stay', label: 'Where to Stay' },
    { id: 'food', label: 'Food & Dining' },
    { id: 'sample-itinerary', label: '3-Day Itinerary' },
    { id: 'map', label: 'Interactive Map' },
    { id: 'ask-voya', label: 'Ask Voya AI' }
  ];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Voya — ${destination.name}, ${destination.country}`,
        text: destination.tagline,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="relative w-full">
      {/* Cinematic Hero Media */}
      <section className="relative h-[78vh] min-h-[580px] max-h-[820px] w-full overflow-hidden bg-[#0D1017]">
        <motion.img
          initial={{ scale: 1.08, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          src={destination.coverImage}
          alt={destination.name}
          className="w-full h-full object-cover select-none"
          referrerPolicy="no-referrer"
        />

        {/* Sophisticated Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/45 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1017]/80 via-transparent to-transparent hidden lg:block" />

        {/* Top Floating Action Bar */}
        <div className="absolute top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between z-20">
          <Button
            size="sm"
            variant="glass"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={onBack}
            className="backdrop-blur-md bg-black/40 hover:bg-black/60 text-white border-white/10"
          >
            Back to Destinations
          </Button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl backdrop-blur-md bg-black/40 hover:bg-black/60 text-neutral-300 hover:text-white border border-white/10 transition-colors"
              title="Share destination"
              aria-label="Share destination"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <Button
              size="sm"
              variant={isSaved ? 'primary' : 'glass'}
              leftIcon={<Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />}
              onClick={onToggleSave}
              className={`backdrop-blur-md ${
                isSaved
                  ? 'bg-[#E07A5F] hover:bg-[#c9674e] text-white border-transparent'
                  : 'bg-black/40 hover:bg-black/60 text-white border-white/10'
              }`}
            >
              {isSaved ? 'Saved to Wishlist' : 'Save Sanctuary'}
            </Button>
          </div>
        </div>

        {/* Hero Overlay Content */}
        <div className="absolute bottom-16 sm:bottom-20 left-4 sm:left-8 right-4 sm:right-8 max-w-5xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Meta Tags Pill Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-black/50 text-[#F4A261] backdrop-blur-md border border-[#F4A261]/25">
                <MapPin className="w-3.5 h-3.5 text-[#F4A261]" />
                {destination.country} • {destination.region}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white backdrop-blur-md border border-white/15">
                <Star className="w-3.5 h-3.5 fill-[#E07A5F] text-[#E07A5F]" />
                {destination.rating.toFixed(2)} ({destination.reviewCount.toLocaleString()} curated reviews)
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#2A9D8F]/15 text-[#2A9D8F] backdrop-blur-md border border-[#2A9D8F]/30">
                <Calendar className="w-3.5 h-3.5" />
                Best time: {destination.bestTimeToVisit}
              </span>
            </div>

            {/* Title & Tagline */}
            <div>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none text-balance">
                {destination.name}
              </h1>
              <p className="text-base sm:text-xl text-neutral-200 font-light mt-3 max-w-3xl leading-relaxed">
                {destination.tagline}
              </p>
            </div>

            {/* Travel Style Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-neutral-400 mr-1">Travel Styles:</span>
              {destination.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.07] text-neutral-200 border border-white/10 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
              {destination.vibes.map((vibe) => (
                <span
                  key={vibe}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#E07A5F]/15 text-[#F4A261] border border-[#E07A5F]/20 backdrop-blur-sm"
                >
                  ✦ {vibe}
                </span>
              ))}
            </div>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                variant="accent"
                leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
                onClick={onPlanTrip}
                className="bg-[#E07A5F] hover:bg-[#c9674e] text-white font-medium shadow-lg shadow-[#E07A5F]/20"
              >
                Plan AI Itinerary for {destination.name}
              </Button>

              <Button
                size="lg"
                variant="glass"
                leftIcon={<Compass className="w-4 h-4 text-neutral-300" />}
                onClick={() => onNavigateSection?.('sample-itinerary')}
                className="backdrop-blur-md bg-white/10 hover:bg-white/15 text-white border-white/15"
              >
                Explore 3-Day Preview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Secondary Anchor Nav */}
      <div className="sticky top-0 z-30 w-full bg-[#0D1017]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-md shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-2.5 gap-1 sm:gap-2">
            <div className="flex items-center gap-1 sm:gap-2 min-w-max">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => onNavigateSection?.(sec.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeSection === sec.id
                      ? 'bg-white/[0.12] text-white font-semibold shadow-sm border border-white/15'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3 pl-4 border-l border-white/10">
              <span className="text-xs text-neutral-400">
                Avg: <strong className="text-white">${destination.averageDailyBudgetUSD}</strong>/day
              </span>
              <Button
                size="xs"
                variant="accent"
                onClick={onPlanTrip}
                className="bg-[#E07A5F] hover:bg-[#c9674e] text-white"
              >
                Plan Trip
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
