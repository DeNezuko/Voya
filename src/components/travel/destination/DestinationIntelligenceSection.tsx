import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sun,
  CloudSun,
  ShieldCheck,
  Compass,
  DollarSign,
  Clock,
  Car,
  Train,
  Footprints,
  PhoneCall,
  Droplets,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Sparkles,
  MapPin,
  HelpCircle,
  Volume2,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { Destination } from '../../../types';
import { Badge } from '../../ui/Badge';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';

export interface DestinationIntelligenceSectionProps {
  destination: Destination;
  onPlanTrip: () => void;
  id?: string;
}

export const DestinationIntelligenceSection: React.FC<DestinationIntelligenceSectionProps> = ({
  destination,
  onPlanTrip,
  id = 'intelligence'
}) => {
  const [currencyMode, setCurrencyMode] = useState<'USD' | 'LOCAL'>('USD');
  const [selectedBudgetTierIndex, setSelectedBudgetTierIndex] = useState(1);
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);

  const rate = destination.currency.rateToUSD || 1;
  const symbol = currencyMode === 'USD' ? '$' : destination.currency.symbol;

  const formatPrice = (usd: number) => {
    if (currencyMode === 'USD') return `$${usd}`;
    const converted = Math.round(usd * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  const handleCopyPhrase = (phrase: string) => {
    navigator.clipboard.writeText(phrase);
    setCopiedPhrase(phrase);
    setTimeout(() => setCopiedPhrase(null), 2000);
  };

  const costBreakdowns = destination.costBreakdowns || [];
  const selectedCostTier = costBreakdowns[selectedBudgetTierIndex] || costBreakdowns[0];

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#E07A5F]">
            Data & Curated Context
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Destination Intelligence
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Essential meteorological data, logistical blueprints, safety indices, and cultural wisdom curated by Voya tastemakers.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Badge variant="glass" size="sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2A9D8F] mr-1" />
            Safety: {destination.safetyInfo?.safetyScore || 9.5}/10
          </Badge>
          <Badge variant="outline" size="sm">
            <Footprints className="w-3.5 h-3.5 text-[#F4A261] mr-1" />
            Walkable: {destination.transportationInfo?.walkableScore || 90}/100
          </Badge>
        </div>
      </div>

      {/* 1. Overview & Cultural Narrative */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-5">
          <h3 className="font-serif text-2xl font-semibold text-white">
            Essence of {destination.name}
          </h3>
          <p className="text-base text-neutral-300 leading-relaxed font-light">
            {destination.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {destination.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141924] border border-white/[0.06] hover:border-white/15 transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-[#E07A5F]/15 text-[#E07A5F] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 font-normal leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Facts Matrix Card */}
        <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-4">
              Logistical Matrix
            </h4>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                <span className="text-neutral-400">Country & Region</span>
                <span className="font-medium text-white">{destination.country} ({destination.region})</span>
              </div>

              <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                <span className="text-neutral-400">Primary Language</span>
                <span className="font-medium text-white">{destination.language}</span>
              </div>

              <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                <span className="text-neutral-400">Currency</span>
                <span className="font-medium text-white">
                  {destination.currency.code} ({destination.currency.symbol}) — $1 = {destination.currency.rateToUSD} {destination.currency.code}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                <span className="text-neutral-400">Timezone</span>
                <span className="font-mono font-medium text-white">{destination.timezone}</span>
              </div>

              <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                <span className="text-neutral-400">Tap Water Quality</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#2A9D8F]">
                  <Droplets className="w-3.5 h-3.5" />
                  {destination.safetyInfo?.tapWaterSafe ? 'Potable & Pure' : 'Bottled Filtered Advised'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-neutral-400">Ideal Trip Length</span>
                <span className="font-medium text-white">5 – 8 Days</span>
              </div>
            </div>
          </div>

          <Button
            size="sm"
            variant="accent"
            fullWidth
            onClick={onPlanTrip}
            leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
          >
            Draft Itinerary for {destination.name}
          </Button>
        </div>
      </div>

      {/* 2. Weather & Best Time to Visit Almanac */}
      <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#141924] to-[#10141C] border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#F4A261]">
              Climatological Almanac
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
              Weather & Best Time to Visit
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Prime Travel Window: <strong className="text-white font-medium">{destination.bestTimeToVisit}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[#2A9D8F] bg-[#2A9D8F]/10 px-3 py-1.5 rounded-lg border border-[#2A9D8F]/25">
              <Sun className="w-3.5 h-3.5" />
              High Season Comfort
            </span>
          </div>
        </div>

        {/* Season Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {destination.weatherInfo.map((w, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all ${
                w.isPeak
                  ? 'bg-[#E07A5F]/10 border-[#E07A5F]/40 shadow-sm'
                  : 'bg-white/[0.03] border-white/[0.06] hover:border-white/15'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white">{w.season}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-mono font-medium ${
                    w.isPeak ? 'bg-[#E07A5F] text-white' : 'bg-white/10 text-neutral-300'
                  }`}
                >
                  {w.tempRange}
                </span>
              </div>

              <div className="text-xs font-mono text-neutral-400 mb-2">
                {w.months} {w.isPeak && '• Peak Season'}
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                {w.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Average Trip Cost & Duration Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left 7 cols: Budget Explorer */}
        <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#2A9D8F]">
                  Financial Modeling
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                  Average Trip Cost Breakdown
                </h3>
              </div>

              {/* Currency Toggle */}
              <div className="inline-flex rounded-lg bg-black/40 p-1 border border-white/10 self-start">
                <button
                  onClick={() => setCurrencyMode('USD')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                    currencyMode === 'USD' ? 'bg-[#E07A5F] text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  USD ($)
                </button>
                <button
                  onClick={() => setCurrencyMode('LOCAL')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                    currencyMode === 'LOCAL' ? 'bg-[#E07A5F] text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {destination.currency.code} ({destination.currency.symbol})
                </button>
              </div>
            </div>

            {/* Tier Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-5">
              {costBreakdowns.map((tier, idx) => (
                <button
                  key={tier.tier}
                  onClick={() => setSelectedBudgetTierIndex(idx)}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    selectedBudgetTierIndex === idx
                      ? 'bg-white/[0.12] border-[#E07A5F] shadow-sm'
                      : 'bg-white/[0.03] border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="text-xs text-neutral-400 truncate">{tier.tier.split(' ')[0]}</div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {formatPrice(tier.dailyUSD)}<span className="text-[10px] font-normal text-neutral-400">/day</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Tier Line Items */}
            {selectedCostTier && (
              <div className="space-y-3 p-4 rounded-2xl bg-black/30 border border-white/[0.06] text-xs sm:text-sm">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.04]">
                  <span className="text-neutral-400">Tier Profile</span>
                  <span className="font-semibold text-[#F4A261]">{selectedCostTier.tier}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.04]">
                  <span className="text-neutral-400">Accommodations</span>
                  <span className="font-medium text-white">{selectedCostTier.stayEstimate}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.04]">
                  <span className="text-neutral-400">Culinary & Dining</span>
                  <span className="font-medium text-white">{selectedCostTier.foodEstimate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Activities & Transit</span>
                  <span className="font-medium text-white">{selectedCostTier.activitiesEstimate}</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-400">
            <span>Destination benchmark baseline: ${destination.averageDailyBudgetUSD} / day</span>
            <span className="text-[#2A9D8F] flex items-center gap-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5" /> Live Cost Index
            </span>
          </div>
        </div>

        {/* Right 5 cols: Recommended Duration */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#F4A261]">
              Pacing Recommendations
            </span>
            <h3 className="font-serif text-xl font-bold text-white mt-0.5 mb-4">
              Recommended Trip Duration
            </h3>

            <div className="space-y-3">
              {(destination.durationRecommendations || []).map((rec, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 transition-all space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wide bg-white/10 px-2 py-0.5 rounded">
                      {rec.days}
                    </span>
                    <span className="text-xs font-medium text-[#F4A261]">{rec.title}</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed pt-1">
                    {rec.description}
                  </p>
                  <div className="text-[11px] text-neutral-400 italic pt-0.5">
                    Ideal for: {rec.idealFor}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Local Transportation & Safety Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Local Transportation */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#141924] border border-white/[0.08] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <Train className="w-5 h-5 text-[#2A9D8F]" />
              <h3 className="font-serif text-xl font-bold text-white">Local Transportation</h3>
            </div>
            <Badge variant="glass" size="xs">
              Walk Score: {destination.transportationInfo?.walkableScore || 90}/100
            </Badge>
          </div>

          {/* Primary Modes */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-neutral-300">Primary Transit Modes:</div>
            <div className="flex flex-wrap gap-2">
              {destination.transportationInfo?.primaryModes.map((mode, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.05] text-neutral-200 border border-white/10"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>

          {/* Transit Passes */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-neutral-300">Recommended Transit Passes:</div>
            {destination.transportationInfo?.transitPasses.map((pass, i) => (
              <div key={i} className="p-3 rounded-xl bg-black/25 border border-white/[0.06] text-xs">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>{pass.name}</span>
                  <span className="text-[#2A9D8F] font-mono">{pass.cost}</span>
                </div>
                <p className="text-neutral-400 mt-1 text-xs leading-relaxed">{pass.description}</p>
              </div>
            ))}
          </div>

          {/* Navigation Tips */}
          <div className="space-y-1.5 pt-1">
            <div className="text-xs font-semibold text-neutral-300">Tastemaker Transit Advice:</div>
            <ul className="space-y-1 text-xs text-neutral-400">
              {destination.transportationInfo?.navigationTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#E07A5F] mt-0.5">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Safety & Emergency Contact Info */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#141924] border border-white/[0.08] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#E07A5F]" />
              <h3 className="font-serif text-xl font-bold text-white">Safety & Emergency Protocols</h3>
            </div>
            <Badge variant="accent" size="xs">
              Index: {destination.safetyInfo?.safetyScore || 9.8} / 10
            </Badge>
          </div>

          {/* Emergency Hotlines */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="text-[10px] uppercase text-neutral-400 font-mono">Police Emergency</div>
              <div className="text-sm font-bold text-white font-mono mt-0.5">
                {destination.safetyInfo?.emergencyNumbers.police}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="text-[10px] uppercase text-neutral-400 font-mono">Medical / Ambulance</div>
              <div className="text-sm font-bold text-white font-mono mt-0.5">
                {destination.safetyInfo?.emergencyNumbers.ambulance}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase text-neutral-400 font-mono">Tourist Helpline</div>
              <div className="text-xs font-semibold text-[#F4A261] font-mono mt-0.5 truncate">
                {destination.safetyInfo?.emergencyNumbers.touristHelp || '24/7 Concierge'}
              </div>
            </div>
          </div>

          {/* Key Safety Insights */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-neutral-300">Neighborhood Safety Guidelines:</div>
            <div className="space-y-1.5">
              {destination.safetyInfo?.safetyTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-neutral-300 bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2A9D8F] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scam Warnings / Etiquette Alerts */}
          {destination.safetyInfo?.scamAlerts && destination.safetyInfo.scamAlerts.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F4A261]">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Awareness & Etiquette Warnings:</span>
              </div>
              <ul className="space-y-1 text-xs text-neutral-400">
                {destination.safetyInfo.scamAlerts.map((alert, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#F4A261] font-bold">•</span>
                    <span>{alert}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* 5. Popular Neighborhoods Showcase */}
      <div className="mb-12 space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#E07A5F]">
            District Explorations
          </span>
          <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
            Popular Neighborhoods & Enclaves
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Distinctive quarters where culture, architecture, and local life converge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {(destination.neighborhoods || []).map((neighborhood) => (
            <div
              key={neighborhood.id}
              className="group overflow-hidden rounded-2xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between"
            >
              {neighborhood.image && (
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={neighborhood.image}
                    alt={neighborhood.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-black/60 backdrop-blur-md text-white border border-white/10">
                    {neighborhood.bestFor.split(',')[0]}
                  </span>
                </div>
              )}

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-base font-bold text-white">
                    {neighborhood.name}
                  </h4>
                  <p className="text-xs text-[#F4A261] font-medium mt-0.5">
                    {neighborhood.vibe}
                  </p>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-2 line-clamp-3">
                    {neighborhood.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
                  <div className="text-[11px] font-semibold text-neutral-400">Quarter Highlights:</div>
                  <div className="flex flex-wrap gap-1">
                    {neighborhood.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-white/[0.05] text-[10px] text-neutral-300 border border-white/5"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Local Culture & Etiquette Guide */}
      {destination.cultureAndEtiquette && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#141924] border border-white/[0.08] space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#2A9D8F]">
              Cultural Fluency
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
              Local Culture & Etiquette
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Customs */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-300">
                Core Customs & Rituals
              </h4>
              <div className="space-y-2">
                {destination.cultureAndEtiquette.customs.map((custom, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-neutral-300 leading-relaxed">
                    <span className="text-[#E07A5F] font-bold">•</span>
                    <span>{custom}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tipping & Dress Code */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-300 mb-1.5">
                  Tipping Norms
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  {destination.cultureAndEtiquette.tipping}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-300 mb-1.5">
                  Dress Code & Sacred Sites
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  {destination.cultureAndEtiquette.dressCode}
                </p>
              </div>
            </div>

            {/* Key Language Phrases */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-300">
                Essential Phrases ({destination.language})
              </h4>
              <div className="space-y-2">
                {destination.cultureAndEtiquette.keyPhrases.map((phrase, i) => (
                  <div
                    key={i}
                    onClick={() => handleCopyPhrase(phrase.phrase)}
                    className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/20 transition-all cursor-pointer group flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white group-hover:text-[#E07A5F] transition-colors">
                        {phrase.phrase}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-serif italic">
                        {phrase.pronunciation} • {phrase.translation}
                      </div>
                    </div>
                    <span className="text-[10px] text-neutral-500 group-hover:text-neutral-300">
                      {copiedPhrase === phrase.phrase ? 'Copied' : 'Click to copy'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
