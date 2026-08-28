import React from 'react';
import { motion } from 'motion/react';
import { Globe, Sparkles, MapPin, Wallet, ArrowUpRight } from 'lucide-react';

export interface HeroFeatureCardsProps {
  onNavigate: (path: string) => void;
  onOpenPlanner: () => void;
}

export const HeroFeatureCards: React.FC<HeroFeatureCardsProps> = ({
  onNavigate,
  onOpenPlanner,
}) => {
  const cards = [
    {
      id: 'explore',
      title: 'Explore the World',
      description: 'Discover handpicked destinations and hidden gems.',
      icon: <Globe className="w-5 h-5 text-[#F4A261]" />,
      action: () => onNavigate('/destinations'),
    },
    {
      id: 'itineraries',
      title: 'AI Itineraries',
      description: 'Personalized plans crafted by next-gen AI.',
      icon: <Sparkles className="w-5 h-5 text-[#E07A5F]" />,
      action: onOpenPlanner,
    },
    {
      id: 'maps',
      title: 'Smart Maps',
      description: 'Interactive routes, real-time traffic & travel insights.',
      icon: <MapPin className="w-5 h-5 text-[#F2CC8F]" />,
      action: () => onNavigate('/discover'),
    },
    {
      id: 'budget',
      title: 'Budget with Clarity',
      description: 'Real-time budget tracking and smart forecasting.',
      icon: <Wallet className="w-5 h-5 text-[#E29578]" />,
      action: () => onNavigate('/trips'),
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 relative z-20 pt-4 sm:pt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5 + index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={card.action}
            className="group relative cursor-pointer text-left"
          >
            {/* Ambient hover glow behind card */}
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-[#E07A5F]/0 via-[#E07A5F]/0 to-[#E07A5F]/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-all duration-300 pointer-events-none" />

            {/* Glass Card Surface */}
            <div className="relative h-full p-4 sm:p-5 rounded-2xl bg-[#121622]/75 hover:bg-[#161C2C]/90 backdrop-blur-xl border border-white/10 group-hover:border-[#E07A5F]/40 shadow-[0_8px_24px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.08)] group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.7),0_0_20px_rgba(224,122,95,0.15)] transition-all duration-300 flex flex-col justify-between space-y-3">
              <div className="flex items-start justify-between">
                {/* Icon Container with Warm Ambient Gradient */}
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 group-hover:border-[#E07A5F]/40 group-hover:bg-[#E07A5F]/15 flex items-center justify-center transition-all duration-300 shadow-inner group-hover:scale-105">
                  {card.icon}
                </div>

                <div className="w-6 h-6 rounded-full bg-white/[0.04] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-200 text-neutral-300 group-hover:text-white">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white group-hover:text-[#F4A261] transition-colors duration-200">
                  {card.title}
                </h3>
                <p className="text-xs text-neutral-400 group-hover:text-neutral-300 leading-relaxed transition-colors duration-200">
                  {card.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
