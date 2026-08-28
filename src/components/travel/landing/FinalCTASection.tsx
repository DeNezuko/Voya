import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Compass, MapPin, CheckCircle2, Zap } from 'lucide-react';
import { Button } from '../../ui/Button';

export interface FinalCTASectionProps {
  onNavigate: (path: string) => void;
  onPlanTrip: (params: { destination: string; days: number; travelers: number; style: string }) => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  onNavigate,
  onPlanTrip
}) => {
  const [quickPrompt, setQuickPrompt] = useState('');

  const popularPicks = [
    'A 7-day culinary ryokan journey in Kyoto',
    'A 5-day Amalfi Coast clifftop romantic retreat',
    'A 6-day Swiss Alps cogwheel rail adventure'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dest = quickPrompt.trim() || 'kyoto';
    onPlanTrip({
      destination: dest,
      days: 7,
      travelers: 2,
      style: 'cultural'
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
      <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 bg-gradient-to-tr from-[#161B27] via-[#131722] to-[#0E121B] border border-white/20 shadow-2xl text-center space-y-8">
        {/* Background glow and subtle atmospheric texture */}
        <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
            alt="Cinematic background"
            className="w-full h-full object-cover filter blur-[2px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017] via-transparent to-transparent" />
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-[#F4A261]">
            <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
            <span>Instant AI Generation • No Barrier</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Your next unforgettable journey starts with a single prompt.
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
            Describe where you want to go, who you're traveling with, or what you crave to experience. Voya handles the rest with quiet intelligence.
          </p>
        </div>

        {/* Input Form Bar */}
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="p-2 rounded-2xl bg-[#171E2C]/90 backdrop-blur-xl border border-white/20 shadow-2xl flex flex-col sm:flex-row items-center gap-2"
          >
            <div className="flex-1 flex items-center gap-3 px-3 w-full">
              <MapPin className="w-4 h-4 text-[#E07A5F] shrink-0" />
              <input
                type="text"
                placeholder="e.g. 7 days in Kyoto for 2 with Michelin Kaiseki..."
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                className="w-full bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none placeholder-neutral-500 py-2.5"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              rightIcon={<Sparkles className="w-4 h-4" />}
              className="w-full sm:w-auto whitespace-nowrap shadow-lg shadow-[#E07A5F]/20"
            >
              Plan My Trip
            </Button>
          </form>

          {/* Quick suggestions pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
            <span className="text-neutral-400">Try asking for:</span>
            {popularPicks.map((pick, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setQuickPrompt(pick)}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-neutral-300 border border-white/10 transition-colors text-[11px]"
              >
                "{pick}"
              </button>
            ))}
          </div>
        </div>

        {/* Value Prop Badges */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Instant multi-day master itinerary</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero-backtracking transit map</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live foreign currency budgeting</span>
          </div>
        </div>
      </div>
    </section>
  );
};
