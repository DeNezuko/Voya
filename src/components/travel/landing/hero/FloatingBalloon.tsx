import React from 'react';
import { motion } from 'motion/react';

export interface FloatingBalloonProps {
  mouseX: number;
  mouseY: number;
}

export const FloatingBalloon: React.FC<FloatingBalloonProps> = ({ mouseX, mouseY }) => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10">
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [-0.6, 0.8, -0.6],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          transform: `translate3d(${mouseX * -22}px, ${mouseY * -16}px, 0)`,
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="absolute left-[3%] sm:left-[6%] lg:left-[8%] top-[14%] sm:top-[16%] lg:top-[18%] w-24 sm:w-32 lg:w-40 select-none opacity-90 hover:opacity-100 transition-opacity"
      >
        <div className="relative group filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
          {/* Subtle warm sunset glow behind balloon */}
          <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(244,162,97,0.25),transparent_70%)] rounded-full blur-xl" />

          {/* Detailed SVG Illustration of Hot Air Balloon with Sunset Shading */}
          <svg viewBox="0 0 160 220" className="w-full h-auto drop-shadow-md">
            <defs>
              <linearGradient id="balloonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E27D60" />
                <stop offset="35%" stopColor="#C35235" />
                <stop offset="70%" stopColor="#852E1C" />
                <stop offset="100%" stopColor="#3D130A" />
              </linearGradient>
              <linearGradient id="stripeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4A261" />
                <stop offset="50%" stopColor="#E07A5F" />
                <stop offset="100%" stopColor="#6C2819" />
              </linearGradient>
              <linearGradient id="sunGlint" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="25%" stopColor="#F2CC8F" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F2CC8F" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="burnerGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFD166" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#E07A5F" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#E07A5F" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Balloon Envelope */}
            <path
              d="M80,10 C125,10 148,45 142,95 C138,135 98,165 80,172 C62,165 22,135 18,95 C12,45 35,10 80,10 Z"
              fill="url(#balloonGradient)"
            />

            {/* Vertical Rib Stripes */}
            <path
              d="M80,10 C105,10 120,45 116,95 C112,135 88,165 80,172 C72,165 48,135 44,95 C40,45 55,10 80,10 Z"
              fill="url(#stripeGradient)"
              opacity="0.85"
            />
            <path
              d="M80,10 C92,10 100,45 98,95 C96,135 84,165 80,172 C76,165 64,135 62,95 C60,45 68,10 80,10 Z"
              fill="url(#balloonGradient)"
              opacity="0.95"
            />

            {/* Sunset Rim Light Highlight (Left curve) */}
            <path
              d="M80,10 C35,10 12,45 18,95 C22,135 62,165 80,172 C64,163 26,132 24,95 C20,50 42,14 80,10 Z"
              fill="url(#sunGlint)"
            />

            {/* Burner Flame Glow */}
            <circle cx="80" cy="180" r="10" fill="url(#burnerGlow)" className="animate-pulse" />

            {/* Rigging Cables */}
            <line x1="66" y1="172" x2="72" y2="192" stroke="#F4A261" strokeWidth="1" opacity="0.75" />
            <line x1="74" y1="173" x2="76" y2="192" stroke="#F4A261" strokeWidth="1" opacity="0.75" />
            <line x1="86" y1="173" x2="84" y2="192" stroke="#F4A261" strokeWidth="1" opacity="0.75" />
            <line x1="94" y1="172" x2="88" y2="192" stroke="#F4A261" strokeWidth="1" opacity="0.75" />

            {/* Woven Basket */}
            <rect x="70" y="192" width="20" height="14" rx="2.5" fill="#4A2318" stroke="#F2CC8F" strokeWidth="0.8" />
            <line x1="70" y1="197" x2="90" y2="197" stroke="#30140D" strokeWidth="1" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};
