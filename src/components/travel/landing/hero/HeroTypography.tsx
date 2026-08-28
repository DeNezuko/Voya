import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { Button } from '../../../ui/Button';

export interface HeroTypographyProps {
  onPlanTrip: () => void;
  onExplore: () => void;
}

export const HeroTypography: React.FC<HeroTypographyProps> = ({
  onPlanTrip,
  onExplore,
}) => {
  return (
    <div className="flex flex-col items-center text-center max-w-5xl mx-auto px-4 sm:px-6 relative z-20 space-y-6 sm:space-y-8">
      {/* Cinematic Main Display Headline */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-1 sm:space-y-2 select-none"
      >
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[86px] font-bold tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_32px_rgba(0,0,0,0.85)]">
          <span className="block text-white font-normal">
            Your next journey,
          </span>
          <span className="block italic font-medium tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FFD166] via-[#F4A261] to-[#E07A5F] drop-shadow-[0_2px_16px_rgba(224,122,95,0.4)]">
            intelligently
          </span>
          <span className="block italic font-medium tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-[#F4A261] via-[#E07A5F] to-[#E29578] -mt-1 sm:-mt-2">
            planned.
          </span>
        </h1>
      </motion.div>

      {/* Editorial Description Text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="text-sm sm:text-base md:text-lg text-neutral-200/90 max-w-2xl sm:max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] px-2"
      >
        Voya unifies curated destination discovery, precision AI itineraries, interactive route maps, Michelin dining reservations, and real-time budget forecasting in one calm workspace.
      </motion.p>

      {/* Hero Interactive CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center pt-2"
      >
        <button
          type="button"
          onClick={onPlanTrip}
          className="relative group overflow-hidden px-7 py-3 rounded-full bg-gradient-to-r from-[#E07A5F] via-[#F4A261] to-[#E07A5F] bg-[length:200%_auto] text-white font-medium text-sm sm:text-base shadow-[0_6px_30px_rgba(224,122,95,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_8px_36px_rgba(224,122,95,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
        >
          {/* Animated Light Sweep Effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          
          <span className="font-semibold text-white tracking-wide">Plan My Journey</span>
          
          <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#E07A5F] shadow-sm group-hover:translate-x-0.5 transition-transform">
            <ArrowRight className="w-3.5 h-3.5 text-[#E07A5F] stroke-[2.5]" />
          </span>
        </button>
      </motion.div>
    </div>
  );
};
