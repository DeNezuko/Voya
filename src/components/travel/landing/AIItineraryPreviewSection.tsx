import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  Navigation,
  Sparkles,
  MapPin,
  Utensils,
  Sun,
  CloudSun,
  Star,
  CheckCircle2,
  ArrowRight,
  Info,
  Layers
} from 'lucide-react';
import { Button } from '../../ui/Button';

export interface AIItineraryPreviewSectionProps {
  onNavigate: (path: string) => void;
}

export const AIItineraryPreviewSection: React.FC<AIItineraryPreviewSectionProps> = ({
  onNavigate
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const itineraryDays = [
    {
      day: 1,
      theme: 'Arrival & Gion Lanterns',
      date: 'Day 1 • Oct 14',
      weather: '21°C • Golden Dusk',
      activities: [
        {
          time: '14:30',
          title: 'Check-in at Sowaka Heritage Ryokan',
          category: 'stay',
          duration: '1.5 hrs',
          transit: 'Direct private transfer from Kyoto Station',
          description: 'A restored 100-year-old traditional sukiya-style teahouse compound with private moss gardens.',
          tag: 'Curated Boutique Stay'
        },
        {
          time: '16:45',
          title: 'Twilight Walk through Shirakawa Canal & Gion',
          category: 'culture',
          duration: '2.0 hrs',
          transit: '8 min walk along weeping willows',
          description: 'Historic wooden machiya townhouses, lantern-lit stone alleys, and quiet shrines before nightfall.',
          tag: 'Iconic Neighborhood'
        },
        {
          time: '19:30',
          title: 'Kaiseki Dinner at Gion Sasaki (3★ Michelin)',
          category: 'dining',
          duration: '2.5 hrs',
          transit: '5 min stroll',
          description: 'Chef Sasaki’s world-celebrated wood-fired counter dinner celebrating autumn matsutake mushrooms.',
          tag: 'Michelin Table'
        }
      ]
    },
    {
      day: 2,
      theme: 'Arashiyama Mist & Tea Masterclass',
      date: 'Day 2 • Oct 15',
      weather: '19°C • Crisp Morning Mist',
      activities: [
        {
          time: '07:30',
          title: 'Sunrise Walk: Arashiyama Bamboo Grove',
          category: 'nature',
          duration: '1.5 hrs',
          transit: 'Early taxi to beat morning crowds',
          description: 'Soaring emerald stalks in the morning mist, accompanied purely by rustling wind chimes.',
          tag: 'Early Access Secret'
        },
        {
          time: '10:00',
          title: 'Tenryu-ji Temple Zen Gardens & Matcha Ritual',
          category: 'culture',
          duration: '2.0 hrs',
          transit: '3 min walk from bamboo grove',
          description: 'UNESCO 14th-century landscape garden reflecting Mount Arashiyama with ceremonial tea masterclass.',
          tag: 'Cultural Heritage'
        },
        {
          time: '13:00',
          title: 'Riverside Yuba Lunch at Shoraian',
          category: 'dining',
          duration: '1.5 hrs',
          transit: '10 min walk along the Katsura River',
          description: 'Artisanal tofu & wild mountain vegetables served in a serene former prime minister mountain villa.',
          tag: 'Local Epicurean'
        },
        {
          time: '15:30',
          title: 'Sagano Romantic Scenic Railway',
          category: 'activity',
          duration: '2.0 hrs',
          transit: 'Vintage open-air train through Hozu Gorge',
          description: 'Glide along river canyons flanked by fiery scarlet maple canopies.',
          tag: 'Scenic Transit'
        }
      ]
    },
    {
      day: 3,
      theme: 'Higashiyama Temples & Artisan Craft',
      date: 'Day 3 • Oct 16',
      weather: '22°C • Clear Blue Sky',
      activities: [
        {
          time: '09:00',
          title: 'Private Access to Ryoan-ji Rock Garden',
          category: 'culture',
          duration: '1.5 hrs',
          transit: '15 min scenic drive',
          description: 'Fifteen meditative stones arranged so all cannot be seen at once from any single vantage point.',
          tag: 'Zen Architecture'
        },
        {
          time: '12:00',
          title: 'Handmade Soba Lunch at Honke Owariya (est. 1465)',
          category: 'dining',
          duration: '1.5 hrs',
          transit: '12 min walk',
          description: '550 years of continuous buckwheat noodle heritage formerly serving the Imperial Palace.',
          tag: 'Historic Heritage'
        },
        {
          time: '14:30',
          title: 'Ceramic Glazing Workshop with Kiyomizu Master',
          category: 'activity',
          duration: '2.5 hrs',
          transit: '10 min walk into kiln district',
          description: 'Hands-on wheel shaping and iron-oxide glaze techniques in an ancestral wood-fired pottery studio.',
          tag: 'Artisan Workshop'
        }
      ]
    }
  ];

  const currentDayData = itineraryDays.find((d) => d.day === selectedDay) || itineraryDays[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Layers className="w-3.5 h-3.5" />
            <span>Intelligent Sequencing</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
            AI itinerary preview
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
            Experience effortless day-by-day precision with intelligent transit clustering, optimal timing, and dining synchronization.
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center gap-2 bg-[#141924] p-1.5 rounded-2xl border border-white/10">
          {itineraryDays.map((d) => {
            const isSelected = selectedDay === d.day;
            return (
              <button
                key={d.day}
                onClick={() => setSelectedDay(d.day)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#E07A5F] text-[#0D1017] shadow-lg shadow-[#E07A5F]/20'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                Day {d.day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Itinerary Main Card Container */}
      <div className="rounded-3xl bg-[#141924] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8">
        {/* Day Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#F4A261] font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentDayData.date}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {currentDayData.theme}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-neutral-300">
              <CloudSun className="w-4 h-4 text-[#F4A261]" />
              <span>{currentDayData.weather}</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Zero Transit Friction</span>
            </div>
          </div>
        </div>

        {/* Timeline Activities List */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDay}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {currentDayData.activities.map((act, index) => (
                <div
                  key={index}
                  className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-6 p-5 rounded-2xl bg-[#171E2B] border border-white/[0.06] hover:border-white/15 transition-all group"
                >
                  {/* Time & Category Column */}
                  <div className="md:w-32 shrink-0 flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
                    <div className="font-mono text-base font-bold text-white flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#E07A5F]" />
                      <span>{act.time}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-neutral-400 font-mono">
                      {act.duration}
                    </span>
                  </div>

                  {/* Activity Details */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#E07A5F]/15 text-[#E07A5F] text-[11px] font-semibold border border-[#E07A5F]/20">
                        {act.tag}
                      </span>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-white group-hover:text-[#F4A261] transition-colors">
                      {act.title}
                    </h4>

                    <p className="text-xs text-neutral-300 leading-relaxed max-w-3xl">
                      {act.description}
                    </p>

                    {/* Transit Connection Tag */}
                    <div className="pt-2 flex items-center gap-2 text-xs text-neutral-400">
                      <Navigation className="w-3.5 h-3.5 text-[#F4A261] shrink-0" />
                      <span>{act.transit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-neutral-400">
            Intelligently synchronized with opening hours, seasonal crowds, and dining reservations.
          </div>

          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => onNavigate('/planner?dest=kyoto')}
          >
            Customize Full Itinerary
          </Button>
        </div>
      </div>
    </section>
  );
};
