import React from 'react';
import { motion } from 'motion/react';

export interface FloatingTravelElementsProps {
  mouseX: number;
  mouseY: number;
}

export const FloatingTravelElements: React.FC<FloatingTravelElementsProps> = ({ mouseX, mouseY }) => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10">
      {/* 1. Hot Air Balloon on Upper-Left */}
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotate: [-0.5, 1, -0.5],
        }}
        transition={{
          duration: 7,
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

            {/* Woven Basket / Gondola */}
            <rect x="70" y="192" width="20" height="14" rx="2.5" fill="#4A2318" stroke="#F2CC8F" strokeWidth="0.8" />
            <line x1="70" y1="197" x2="90" y2="197" stroke="#30140D" strokeWidth="1" />
          </svg>
        </div>
      </motion.div>

      {/* 2. Modern Passenger Airliner on Upper-Right */}
      <motion.div
        animate={{
          y: [0, 10, 0],
          x: [0, -6, 0],
          rotate: [-1, 0.5, -1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          transform: `translate3d(${mouseX * 26}px, ${mouseY * 20}px, 0)`,
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="absolute right-[2%] sm:right-[5%] lg:right-[7%] top-[12%] sm:top-[15%] lg:top-[16%] w-48 sm:w-64 lg:w-80 select-none filter drop-shadow-[0_16px_36px_rgba(0,0,0,0.7)]"
      >
        <div className="relative group">
          {/* Engine Contrail / Sunset Light Flare */}
          <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-44 h-12 bg-[radial-gradient(ellipse_at_left,rgba(255,180,100,0.35),transparent_70%)] blur-lg pointer-events-none" />

          {/* Jet Aircraft SVG Illustration */}
          <svg viewBox="0 0 320 180" className="w-full h-auto">
            <defs>
              <linearGradient id="fuselageGrad" x1="0%" y1="0%" x2="100%" y2="80%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#E2E8F0" />
                <stop offset="70%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="sunlitRim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFD166" />
                <stop offset="60%" stopColor="#E07A5F" />
                <stop offset="100%" stopColor="#9E2A2B" />
              </linearGradient>
              <linearGradient id="wingShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            {/* Jet Fuselage Body (banking perspective) */}
            <path
              d="M270,72 Q240,66 170,68 L80,72 Q45,74 25,82 Q45,90 90,89 L230,86 Q270,82 285,76 Q280,73 270,72 Z"
              fill="url(#fuselageGrad)"
            />

            {/* Golden Sunset Underbody Rim */}
            <path
              d="M45,90 Q90,89 230,86 Q270,82 285,76 Q270,85 220,91 L85,94 Q55,93 45,90 Z"
              fill="url(#sunlitRim)"
              opacity="0.9"
            />

            {/* Main Swept Wing (Front) */}
            <path
              d="M135,76 L30,135 Q22,138 28,140 L70,126 L185,82 Z"
              fill="url(#fuselageGrad)"
            />
            {/* Wing Underside Shadow & Rim */}
            <path
              d="M30,135 L28,140 L70,126 L185,82 L178,84 L65,124 Z"
              fill="url(#sunlitRim)"
            />

            {/* Rear Stabilizer / Tail Fin */}
            <path
              d="M60,73 L20,32 Q16,30 22,32 L48,66 Z"
              fill="url(#fuselageGrad)"
            />
            {/* Tail Fin Orange Accent (Voya branding) */}
            <path
              d="M30,42 L20,32 Q16,30 22,32 L36,48 Z"
              fill="#E07A5F"
            />

            {/* Far Wing */}
            <path
              d="M165,69 L120,40 Q116,38 122,39 L180,68 Z"
              fill="url(#wingShadow)"
            />

            {/* Twin Jet Engines */}
            {/* Engine 1 (Under main wing) */}
            <ellipse cx="95" cy="106" rx="14" ry="7" fill="#1E293B" stroke="#F4A261" strokeWidth="1.2" />
            <ellipse cx="93" cy="106" rx="8" ry="4" fill="#0F172A" />
            {/* Engine Burner Core Glow */}
            <circle cx="95" cy="106" r="3.5" fill="#FFD166" className="animate-pulse" />

            {/* Engine 2 */}
            <ellipse cx="140" cy="94" rx="12" ry="6" fill="#1E293B" stroke="#F4A261" strokeWidth="1" />
            <circle cx="140" cy="94" r="3" fill="#FFD166" className="animate-pulse" />

            {/* Passenger Cabin Window Dots (Warm Lit) */}
            {[105, 120, 135, 150, 165, 180, 195, 210, 225, 240].map((wx) => (
              <circle key={wx} cx={wx} cy={76} r="1.4" fill="#FEF08A" opacity="0.85" />
            ))}

            {/* Cockpit Windshield */}
            <polygon points="262,71 274,73 268,76 258,74" fill="#0F172A" stroke="#94A3B8" strokeWidth="0.5" />

            {/* Strobe Navigation Lights (Flashing Wingtip) */}
            <circle cx="26" cy="138" r="2.8" fill="#EF4444" className="animate-ping" opacity="0.8" />
            <circle cx="26" cy="138" r="2" fill="#FFFFFF" />
            <circle cx="285" cy="76" r="2.5" fill="#22C55E" opacity="0.9" />
          </svg>
        </div>
      </motion.div>

      {/* 3. Bottom Horizon: Majestic Alpine Peaks & Sunset Mist Formations */}
      <div className="absolute bottom-0 inset-x-0 h-64 sm:h-80 pointer-events-none z-15 flex items-end">
        {/* Deep Sunset Backlight Glow spilling over mountain ridges */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/90 to-transparent" />
        <div className="absolute -bottom-10 inset-x-0 h-44 bg-[radial-gradient(ellipse_75%_50%_at_50%_100%,rgba(224,122,95,0.22),transparent_75%)]" />

        {/* Alpine Silhouette Layers (Left, Center, Right Peaks) */}
        <div className="relative w-full h-full">
          {/* Left Mountain Range & Cloud Mist */}
          <div
            style={{
              transform: `translate3d(${mouseX * -14}px, 0, 0)`,
              transition: 'transform 0.3s ease-out',
            }}
            className="absolute left-0 bottom-0 w-1/3 sm:w-1/4 h-48 sm:h-64 opacity-85"
          >
            <svg viewBox="0 0 300 240" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="mtnLeftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E191E" />
                  <stop offset="40%" stopColor="#171A24" />
                  <stop offset="100%" stopColor="#0D1017" />
                </linearGradient>
                <linearGradient id="ridgeGlowLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F4A261" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#E07A5F" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Sharp Peak 1 */}
              <polygon points="0,240 40,110 85,160 140,80 200,240" fill="url(#mtnLeftGrad)" />
              {/* Sunset Ridge Light Line */}
              <polyline points="0,240 40,110 140,80 200,240" stroke="url(#ridgeGlowLeft)" strokeWidth="2.5" fill="none" />
            </svg>
          </div>

          {/* Right Mountain Range with Warm Sunset Rim Reflection */}
          <div
            style={{
              transform: `translate3d(${mouseX * 14}px, 0, 0)`,
              transition: 'transform 0.3s ease-out',
            }}
            className="absolute right-0 bottom-0 w-1/3 sm:w-1/4 h-52 sm:h-72 opacity-90"
          >
            <svg viewBox="0 0 320 260" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="mtnRightGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2D1C1C" />
                  <stop offset="40%" stopColor="#1A1824" />
                  <stop offset="100%" stopColor="#0D1017" />
                </linearGradient>
                <linearGradient id="ridgeGlowRight" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#FFB86C" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="#E07A5F" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#E07A5F" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Sharp Alpine Peak Right */}
              <polygon points="120,260 210,60 250,120 290,95 320,260" fill="url(#mtnRightGrad)" />
              {/* Bright Sunset Rim Reflection on Mountain Edge */}
              <polyline points="120,260 210,60 250,120 290,95 320,260" stroke="url(#ridgeGlowRight)" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Cloud Mist Wisps Floating Across Base */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1017] to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
};
