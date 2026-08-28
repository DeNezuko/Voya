import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Sparkles,
  Clock,
  MapPin,
  ArrowRight,
  Sun,
  Sunset,
  Moon,
  ChevronRight,
  Compass,
  Footprints,
  Train
} from 'lucide-react';
import { Destination } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';

export interface DestinationSampleItinerarySectionProps {
  destination: Destination;
  onBuildItinerary: () => void;
  id?: string;
}

export const DestinationSampleItinerarySection: React.FC<DestinationSampleItinerarySectionProps> = ({
  destination,
  onBuildItinerary,
  id = 'sample-itinerary'
}) => {
  const [selectedDay, setSelectedDay] = useState(1);
  const itineraryDays = destination.sampleItinerary3Days || [];

  const currentDayData = itineraryDays.find((d) => d.day === selectedDay) || itineraryDays[0];

  const getPeriodIcon = (period: string) => {
    switch (period) {
      case 'morning':
        return <Sun className="w-4 h-4 text-[#F4A261]" />;
      case 'afternoon':
        return <Sun className="w-4 h-4 text-[#E07A5F]" />;
      case 'sunset':
        return <Sunset className="w-4 h-4 text-[#E07A5F]" />;
      case 'evening':
      default:
        return <Moon className="w-4 h-4 text-[#2A9D8F]" />;
    }
  };

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#2A9D8F]">
            Curated 72-Hour Blueprint
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Sample 3-Day Itinerary Preview
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            A meticulously paced journey balancing early morning quiet, cultural treasures, and twilight gastronomy.
          </p>
        </div>

        {/* Prominent Primary CTA */}
        <Button
          size="lg"
          variant="accent"
          leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
          onClick={onBuildItinerary}
          className="bg-[#E07A5F] hover:bg-[#c9674e] text-white font-semibold shadow-lg shadow-[#E07A5F]/20"
        >
          Build my itinerary
        </Button>
      </div>

      {/* Day Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {itineraryDays.map((day) => (
          <button
            key={day.day}
            onClick={() => setSelectedDay(day.day)}
            className={`p-4 rounded-2xl text-left border transition-all duration-300 ${
              selectedDay === day.day
                ? 'bg-white/[0.1] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/10'
                : 'bg-[#141924] border-white/[0.06] hover:border-white/15'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E07A5F]">
                Day {day.day}
              </span>
              <span className="text-[11px] text-neutral-400 font-mono">
                {day.stops.length} Experiences
              </span>
            </div>
            <div className="font-serif text-base font-bold text-white mt-1">
              {day.title}
            </div>
            <div className="text-xs text-neutral-400 truncate mt-0.5">
              {day.theme}
            </div>
          </button>
        ))}
      </div>

      {/* Active Day Timeline Experience */}
      {currentDayData && (
        <div className="rounded-3xl bg-[#141924] border border-white/[0.08] p-6 sm:p-8 space-y-8">
          {/* Day Theme Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/[0.08] gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#F4A261]">
                Day {currentDayData.day} Focus & Rhythm
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mt-1">
                {currentDayData.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light mt-1">
                {currentDayData.theme}
              </p>
            </div>

            <Button
              size="sm"
              variant="glass"
              leftIcon={<Compass className="w-4 h-4 text-[#2A9D8F]" />}
              onClick={onBuildItinerary}
              className="self-start sm:self-auto bg-white/[0.05] hover:bg-white/10 text-white"
            >
              Customize in Planner
            </Button>
          </div>

          {/* Timeline Sequence */}
          <div className="relative pl-6 sm:pl-8 space-y-8 border-l border-white/10 before:absolute before:left-[-1px] before:top-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-[#E07A5F] before:via-[#2A9D8F] before:to-transparent">
            {currentDayData.stops.map((stop, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-7 h-7 rounded-full bg-[#0D1017] border-2 border-[#E07A5F] flex items-center justify-center shadow-md">
                  {getPeriodIcon(stop.period)}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 transition-all">
                  {/* Stop Information */}
                  <div className="lg:col-span-8 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#F4A261] bg-black/40 px-2.5 py-0.5 rounded border border-white/5">
                        {stop.time}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        {stop.period}
                      </span>
                      <span className="text-xs text-neutral-400 flex items-center gap-1 ml-auto">
                        <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                        {stop.location}
                      </span>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {stop.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                      {stop.description}
                    </p>

                    {/* Transit Connection Note */}
                    {stop.transitNote && (
                      <div className="flex items-center gap-2 pt-2 text-xs text-neutral-400 font-mono">
                        <Train className="w-3.5 h-3.5 text-[#2A9D8F]" />
                        <span>{stop.transitNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Stop Image Preview */}
                  {stop.image && (
                    <div className="lg:col-span-4 h-36 sm:h-40 rounded-xl overflow-hidden bg-black/40">
                      <img
                        src={stop.image}
                        alt={stop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Conversion Prompt */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#E07A5F]/15 via-white/[0.02] to-transparent border border-[#E07A5F]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-serif font-bold text-white">
                Want to adjust dates, travelers, or travel pacing?
              </div>
              <div className="text-xs text-neutral-300">
                Load this complete 3-day itinerary into the Voya AI engine to add custom bookings, budget projections, and real-time maps.
              </div>
            </div>

            <Button
              size="md"
              variant="accent"
              leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
              onClick={onBuildItinerary}
              className="bg-[#E07A5F] hover:bg-[#c9674e] text-white font-semibold shrink-0"
            >
              Build my itinerary
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};
