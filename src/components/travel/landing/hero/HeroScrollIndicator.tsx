import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export interface HeroScrollIndicatorProps {
  onScrollDown: () => void;
}

export const HeroScrollIndicator: React.FC<HeroScrollIndicatorProps> = ({ onScrollDown }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-1.5 pt-6 pb-2 relative z-20"
    >
      <button
        type="button"
        onClick={onScrollDown}
        aria-label="Scroll to exploration sections"
        className="group flex flex-col items-center gap-1 text-neutral-400 hover:text-white transition-colors focus:outline-none"
      >
        {/* Glowing Mouse/Capsule Shell */}
        <div className="w-5 h-8 sm:w-6 sm:h-9 rounded-full border border-white/20 group-hover:border-[#E07A5F]/60 flex items-start justify-center p-1.5 bg-[#121622]/60 backdrop-blur-md transition-all shadow-[0_2px_12px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_16px_rgba(224,122,95,0.35)]">
          {/* Animated Scroll Dot Wheel */}
          <motion.div
            animate={{
              y: [0, 8, 0],
              opacity: [0.9, 0.2, 0.9],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1 h-1.5 rounded-full bg-[#E07A5F]"
          />
        </div>

        {/* Downward Chevron */}
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#F4A261]/80 group-hover:text-[#F4A261] transition-colors" />
        </motion.div>
      </button>
    </motion.div>
  );
};
