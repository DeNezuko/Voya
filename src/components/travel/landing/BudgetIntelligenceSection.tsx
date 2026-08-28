import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DollarSign,
  TrendingDown,
  PieChart,
  ShieldCheck,
  Sparkles,
  Bed,
  Utensils,
  Compass,
  Navigation,
  Percent,
  Coins
} from 'lucide-react';
import { Button } from '../../ui/Button';

export interface BudgetIntelligenceSectionProps {
  onNavigate: (path: string) => void;
}

export const BudgetIntelligenceSection: React.FC<BudgetIntelligenceSectionProps> = ({
  onNavigate
}) => {
  const [days, setDays] = useState<number>(7);
  const [tier, setTier] = useState<'comfort' | 'luxury' | 'ultra'>('luxury');
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'JPY' | 'GBP'>('USD');

  const currencies = [
    { code: 'USD', symbol: '$', rate: 1 },
    { code: 'EUR', symbol: '€', rate: 0.92 },
    { code: 'GBP', symbol: '£', rate: 0.79 },
    { code: 'JPY', symbol: '¥', rate: 155 }
  ];

  const curr = currencies.find((c) => c.code === currency) || currencies[0];

  const tierBaseDaily = {
    comfort: 220,
    luxury: 440,
    ultra: 850
  };

  const dailyUSD = tierBaseDaily[tier];
  const totalUSD = dailyUSD * days;
  const totalConverted = Math.round(totalUSD * curr.rate);
  const dailyConverted = Math.round(dailyUSD * curr.rate);

  // Category percentages
  const categories = [
    { label: 'Boutique Stays & Ryokans', percent: 45, icon: Bed, color: '#E07A5F', amount: Math.round(totalConverted * 0.45) },
    { label: 'Gastronomy & Michelin Dining', percent: 25, icon: Utensils, color: '#F4A261', amount: Math.round(totalConverted * 0.25) },
    { label: 'Curated Experiences & Masters', percent: 18, icon: Compass, color: '#81B29A', amount: Math.round(totalConverted * 0.18) },
    { label: 'Seamless Transit & Shinkansen', percent: 12, icon: Navigation, color: '#9D8189', amount: Math.round(totalConverted * 0.12) }
  ];

  const formatPrice = (val: number) => {
    if (currency === 'JPY') {
      return `${curr.symbol}${val.toLocaleString()}`;
    }
    return `${curr.symbol}${val.toLocaleString()}`;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#141926] via-[#111520] to-[#0D1017] border border-white/15 shadow-2xl space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
              <DollarSign className="w-3.5 h-3.5" />
              <span>Real-Time Financial Modeling</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              Budget intelligence
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
              No hidden costs or surprise surcharges. Voya accurately projects every category from room rates to artisanal tea fees in your preferred currency.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-[#1A2230] rounded-xl border border-white/10">
            {currencies.map((c) => (
              <button
                key={c.code}
                onClick={() => setCurrency(c.code as any)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  currency === c.code
                    ? 'bg-[#E07A5F] text-[#0D1017] shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {c.code} ({c.symbol})
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column: Left Interactive Sliders, Right Breakdown Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configuration Sliders (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* 1. Trip Duration Slider */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-neutral-300">Trip Duration</span>
                <span className="font-mono text-[#F4A261] text-sm">{days} Days</span>
              </div>
              <input
                type="range"
                min="3"
                max="14"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-[#E07A5F] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-neutral-400 font-mono">
                <span>3 days (Weekend)</span>
                <span>7 days</span>
                <span>14 days (Grand)</span>
              </div>
            </div>

            {/* 2. Tier Selection */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <span className="text-xs font-bold text-neutral-300 block">Experience & Comfort Tier</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'comfort', label: 'Comfort' },
                  { id: 'luxury', label: 'Luxury' },
                  { id: 'ultra', label: 'Ultra Prestige' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.id as any)}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all border ${
                      tier === t.id
                        ? 'bg-[#E07A5F] border-[#E07A5F] text-[#0D1017] shadow-md'
                        : 'bg-white/[0.04] border-white/10 text-neutral-300 hover:bg-white/[0.08]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Smart Savings Insight Card */}
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <TrendingDown className="w-4 h-4" />
                <span>AI Efficiency Advantage: Saves ~18%</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                By bundling train transit passes, identifying direct-from-artisan booking windows, and clustering reservations, Voya trims unnecessary middleman markups.
              </p>
            </div>
          </div>

          {/* Right: Dynamic Category Allocation Breakdown (7 Cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#171E2C] border border-white/15 p-6 sm:p-8 space-y-6 shadow-xl">
            {/* Total Display */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Total Estimated Investment ({days} Days for 2)
                </span>
                <div className="font-mono text-3xl sm:text-4xl font-bold text-white mt-1">
                  {formatPrice(totalConverted)}
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-neutral-400 font-mono">
                  {formatPrice(dailyConverted)} / day average
                </span>
              </div>
            </div>

            {/* Visual Allocation Proportion Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-neutral-300">
                <span>Category Distribution</span>
                <span>100% Calibrated</span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-black/40">
                {categories.map((c, i) => (
                  <div
                    key={i}
                    style={{ width: `${c.percent}%`, backgroundColor: c.color }}
                    title={`${c.label} (${c.percent}%)`}
                  />
                ))}
              </div>
            </div>

            {/* Category Rows */}
            <div className="space-y-3">
              {categories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0D1017]"
                        style={{ backgroundColor: cat.color }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">{cat.label}</div>
                        <div className="text-[11px] text-neutral-400">{cat.percent}% allocation</div>
                      </div>
                    </div>

                    <div className="font-mono font-bold text-white text-sm">
                      {formatPrice(cat.amount)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
