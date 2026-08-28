import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  MessageSquare,
  Calendar,
  DollarSign,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Zap,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../../ui/Button';

export interface TripPlanningShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

export const TripPlanningShowcaseSection: React.FC<TripPlanningShowcaseSectionProps> = ({
  onNavigate
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activePromptIndex, setActivePromptIndex] = useState<number>(0);

  const samplePrompts = [
    {
      label: 'Amalfi Coast Honeymoon',
      prompt: '6-day romantic honeymoon in Amalfi with cliffside suites, private wooden boat charters to Capri grottos, and sunset lemon pasta.',
      destination: 'Amalfi Coast, Italy',
      duration: '6 Days • Luxury Couple',
      budget: '$4,200 Total',
      stepsSummary: [
        'Parsed destination, luxury couples pacing, and exclusive boat charter requests',
        'Built 6-day sequential flow: Positano cliffside check-in → Ravello villa gardens → Capri Riva boat',
        'Allocated budget: 52% 5-star clifftop suites, 28% Michelin dining, 20% private marine charter',
        'Clustered locations geographically to eliminate winding cliff highway backtracking'
      ]
    },
    {
      label: 'Swiss Alps Winter & Spas',
      prompt: '5-day alpine wellness escape in Zermatt with panoramic cogwheel trains, fondue huts, and thermal mineral baths.',
      destination: 'Zermatt, Switzerland',
      duration: '5 Days • Slow Wellness',
      budget: '$3,400 Total',
      stepsSummary: [
        'Identified winter high-altitude passes, Matterhorn views, and thermal spa schedules',
        'Crafted 5-day rhythm: Gornergrat scenic rail → Findeln fondue lunch → Alpine thermal recovery',
        'Integrated Glacier Express rail pass & Swiss Travel Pass discounts automatically',
        'Synced timing to alpine weather windows and golden-hour Matterhorn vistas'
      ]
    },
    {
      label: 'Kyoto Cultural Immersion',
      prompt: '7 days in Kyoto for a solo creative seeking quiet moss gardens, matcha masterclasses, and ancestral ceramics.',
      destination: 'Kyoto, Japan',
      duration: '7 Days • Solo Creative',
      budget: '$2,100 Total',
      stepsSummary: [
        'Filtered for peaceful non-commercial temples, private master artisans, and authentic ryokans',
        'Sequenced 7 serene days balancing Higashiyama pottery walks and Arashiyama sunrise mist',
        'Calibrated daily budget to $210/day including multi-course Kaiseki and studio fees',
        'Mapped walking routes through historic preservation lanes to avoid traffic'
      ]
    }
  ];

  const steps = [
    {
      id: 0,
      title: '1. Natural Language Prompt',
      short: 'Describe Your Dream',
      icon: MessageSquare,
      desc: 'Type your vision in plain English. Include travel companions, specific passions, dietary tastes, or desired pacing.'
    },
    {
      id: 1,
      title: '2. Multi-Day Synthesis',
      short: 'AI Plan Generation',
      icon: Calendar,
      desc: 'Voya sequences opening hours, seasonal daylight, crowd metrics, and dining reservations into a friction-free schedule.'
    },
    {
      id: 2,
      title: '3. Dynamic Budget Allocation',
      short: 'Financial Intelligence',
      icon: DollarSign,
      desc: 'Real-time category spending splits (stays, dining, activities, transit) with live foreign currency conversions.'
    },
    {
      id: 3,
      title: '4. Geographic Route Optimization',
      short: 'Zero-Backtrack Map',
      icon: MapPin,
      desc: 'Synchronized visual map layout that groups places by district and plots seamless walking and transit directions.'
    }
  ];

  const currentPrompt = samplePrompts[activePromptIndex];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-[#121622] border border-white/15 shadow-2xl space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
              <Zap className="w-3.5 h-3.5" />
              <span>How It Works</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              Interactive trip planning showcase
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
              Watch how Voya transforms a single sentence into a comprehensive, multi-day master itinerary in seconds.
            </p>
          </div>

          {/* Sample Prompts Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            {samplePrompts.map((sp, idx) => (
              <button
                key={idx}
                onClick={() => setActivePromptIndex(idx)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  activePromptIndex === idx
                    ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] font-bold shadow-md'
                    : 'bg-white/[0.04] text-neutral-300 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Steps Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {steps.map((step) => {
            const Icon = step.icon;
            const isSelected = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  isSelected
                    ? 'bg-[#181F2F] border-[#E07A5F] text-white shadow-xl ring-1 ring-[#E07A5F]/50'
                    : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] text-neutral-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-[#E07A5F] text-[#0D1017]' : 'bg-white/10 text-white'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-400">0{step.id + 1}</span>
                </div>
                <div className="text-xs font-bold text-white mt-3">{step.short}</div>
                <div className="text-[11px] text-neutral-400 mt-1 line-clamp-2">{step.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Engine Live Display Viewport */}
        <div className="rounded-2xl bg-[#161C28] border border-white/10 p-6 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left: Interactive Step Visual */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E07A5F]/20 text-[#E07A5F] text-xs font-bold font-mono">
                  STEP {activeStep + 1} OF 4
                </span>
                <span className="text-xs text-neutral-400 font-semibold">{steps[activeStep].title}</span>
              </div>

              {/* Step Context Banner */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs text-neutral-200">
                <span className="text-[#F4A261] font-bold">Input Query: </span>
                "{currentPrompt.prompt}"
              </div>

              {/* Real-time AI Processing Insight */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>Voya Intelligence Output:</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {currentPrompt.stepsSummary[activeStep]}
                </p>
              </div>
            </div>

            {/* Right: Summary Metric Capsule */}
            <div className="lg:w-80 shrink-0 p-5 rounded-2xl bg-[#1A2232] border border-white/10 space-y-4">
              <div className="text-[10px] uppercase font-bold tracking-wider text-[#F4A261]">
                Generated Master Plan
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold text-white">{currentPrompt.destination}</h4>
                <div className="text-xs text-neutral-400 mt-0.5">{currentPrompt.duration}</div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-neutral-400">Total Estimated Budget:</span>
                <span className="font-mono text-sm font-bold text-white">{currentPrompt.budget}</span>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="w-full"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => onNavigate('/planner')}
              >
                Launch AI Planner
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
