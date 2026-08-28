import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export const HeroBadge: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative inline-flex items-center group cursor-default"
    >
      {/* Outer ambient glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#E07A5F]/30 via-[#F4A261]/25 to-[#E29578]/20 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity" />

      {/* Glass Capsule */}
      <div className="relative inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#121622]/80 backdrop-blur-2xl border border-[#F4A261]/35 shadow-[0_4px_24px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.15)] text-xs sm:text-sm font-medium transition-all group-hover:border-[#F4A261]/60 group-hover:bg-[#161B2A]/90">
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#E07A5F] to-[#F4A261] flex items-center justify-center shadow-sm shrink-0">
          <Sparkles className="w-3 h-3 text-[#0D1017] animate-pulse" />
        </div>

        <span className="text-white font-medium tracking-tight">
          Intelligent Travel Orchestration
        </span>

        <span className="w-1 h-1 rounded-full bg-white/40" />

        <span className="text-[#F4A261] font-semibold tracking-tight">
          Next-Gen AI Platform
        </span>
      </div>
    </motion.div>
  );
};
