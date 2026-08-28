import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ArrowLeft, Calendar, Users, DollarSign, Clock, MapPin, Check, Loader2, Compass, ShieldCheck } from 'lucide-react';
import { PlannerPreferences, Destination, Trip } from '../types';
import { destinationService } from '../services/destinationService';
import { plannerService } from '../services/plannerService';
import { tripService } from '../services/tripService';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useToast } from '../components/ui/ToastContext';

export interface PlannerViewProps {
  onNavigate: (path: string) => void;
  initialDestinationId?: string;
  id?: string;
}

export const PlannerView: React.FC<PlannerViewProps> = ({
  onNavigate,
  initialDestinationId,
  id
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState(0);
  const [generatedTrip, setGeneratedTrip] = useState<Trip | null>(null);
  const { success, error } = useToast();

  const [preferences, setPreferences] = useState<PlannerPreferences>({
    destinationId: initialDestinationId || 'kyoto',
    travelStyle: 'cultural',
    budgetTier: 'luxury',
    durationDays: 6,
    travelerCount: 2,
    pacing: 'balanced',
    vibes: ['Serene', 'Historic', 'Culinary'],
    dietaryPreferences: [],
    mustInclude: []
  });

  useEffect(() => {
    destinationService.getDestinations().then(setDestinations);
  }, []);

  const styles = [
    { id: 'cultural', label: 'Cultural Immersion', desc: 'Historic temples, heritage crafts, and living traditions' },
    { id: 'slow', label: 'Slow Living', desc: 'Unrushed mornings, artisanal cafes, and nature sanctuaries' },
    { id: 'luxury', label: 'Luxury & Design', desc: 'Curated boutique suites, private charters, Michelin tables' },
    { id: 'adventure', label: 'Alpine & Nature', desc: 'Highland passes, crystal lakes, and wilderness treks' },
    { id: 'foodie', label: 'Epicurean Gastronomy', desc: 'Hidden local gems, market tours, chef tasting menus' },
    { id: 'balanced', label: 'Balanced Explorer', desc: 'A blend of iconic highlights and quiet neighborhood spots' }
  ];

  const budgetTiers = [
    { id: 'budget', label: 'Mindful', range: '$100–180/day', desc: 'Design hostels & local authentic dining' },
    { id: 'moderate', label: 'Comfort', range: '$180–320/day', desc: 'Character boutique hotels & top bistros' },
    { id: 'luxury', label: 'Refined Luxury', range: '$350–650/day', desc: 'High-end ryokans, private transfers & fine dining' },
    { id: 'ultra-luxe', label: 'Ultra Prestige', range: '$700+/day', desc: 'Helicopter charters & private estate suites' }
  ];

  const pacings = [
    { id: 'relaxed', label: 'Relaxed Rhythm', desc: '1–2 deep activities per day, generous pauses' },
    { id: 'balanced', label: 'Optimal Rhythm', desc: '2–3 curated stops per day with smart transit' },
    { id: 'fast-paced', label: 'High Velocity', desc: '4+ spots per day, maximum coverage' }
  ];

  const availableVibes = [
    'Serene', 'Historic', 'Culinary', 'Artisanal', 'Alpine', 'Scenic', 'Romantic', 'Architecture', 'Wellness', 'Wilderness'
  ];

  const toggleVibe = (vibe: string) => {
    setPreferences((prev) => ({
      ...prev,
      vibes: prev.vibes.includes(vibe)
        ? prev.vibes.filter((v) => v !== vibe)
        : [...prev.vibes, vibe]
    }));
  };

  const handleStartGeneration = async () => {
    setStep(3);
    setIsGenerating(true);
    setGenerationStage(0);

    const stageInterval = setInterval(() => {
      setGenerationStage((prev) => Math.min(prev + 1, 3));
    }, 450);

    try {
      const trip = await plannerService.generateTripPlan(preferences);
      clearInterval(stageInterval);
      setGeneratedTrip(trip);
      setIsGenerating(false);
      setStep(4);
      success('Itinerary generated successfully!', `Custom ${trip.durationDays}-day plan crafted for ${trip.destinationName}.`);
    } catch (e) {
      clearInterval(stageInterval);
      setIsGenerating(false);
      error('Generation failed', 'Please try again.');
      setStep(2);
    }
  };

  const handleSaveAndOpenTrip = async () => {
    if (!generatedTrip) return;
    const saved = await tripService.createTrip(generatedTrip);
    success('Trip Saved to Workspace', 'Redirecting to your interactive itinerary...');
    onNavigate(`/trips/${saved.id}`);
  };

  const stages = [
    'Grounding destination cartography and local points of interest...',
    'Synthesizing circadian-friendly daily activity timelines...',
    'Optimizing transit polylines to eliminate backtracking friction...',
    'Finalizing bespoke budget allocation and tasting reservations...'
  ];

  return (
    <div id={id} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28">
      {/* Step Indicator Header */}
      <div className="mb-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E07A5F]/15 border border-[#E07A5F]/30 text-xs font-semibold text-[#F4A261] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Travel Architect</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          {step === 1 && 'Where & How You Travel'}
          {step === 2 && 'Pacing & Financial Blueprint'}
          {step === 3 && 'Synthesizing Your Journey'}
          {step === 4 && 'Your Bespoke Itinerary is Ready'}
        </h1>

        {step < 3 && (
          <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-lg">
            Configure your preferences. Our intelligence engine synthesizes geography, timing, and local curation.
          </p>
        )}
      </div>

      {/* STEP 1: Destination, Duration, Travelers, Style */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-8"
        >
          {/* Destination Selection */}
          <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
              1. Choose Sanctuary Destination
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {destinations.map((dest) => {
                const isSelected = preferences.destinationId === dest.id;
                return (
                  <div
                    key={dest.id}
                    onClick={() => setPreferences({ ...preferences, destinationId: dest.id })}
                    className={`
                      relative p-3 rounded-xl cursor-pointer border transition-all overflow-hidden flex flex-col justify-end h-28
                      ${isSelected
                        ? 'border-[#E07A5F] ring-2 ring-[#E07A5F]/30'
                        : 'border-white/10 hover:border-white/20'
                      }
                    `}
                  >
                    <img
                      src={dest.coverImage}
                      alt={dest.name}
                      className="absolute inset-0 w-full h-full object-cover -z-10 brightness-50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-xs font-bold text-white leading-tight">{dest.name}</div>
                    <div className="text-[10px] text-neutral-300">{dest.country}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Duration & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-3">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-300">
                <span>Trip Duration</span>
                <span className="font-mono text-[#F4A261] text-sm">{preferences.durationDays} Days</span>
              </div>
              <input
                type="range"
                min="3"
                max="14"
                value={preferences.durationDays}
                onChange={(e) => setPreferences({ ...preferences, durationDays: Number(e.target.value) })}
                className="w-full accent-[#E07A5F] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>3 days (Weekend)</span>
                <span>14 days (Grand Tour)</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-3">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-300">
                <span>Travelers</span>
                <span className="font-mono text-[#F4A261] text-sm">{preferences.travelerCount} {preferences.travelerCount === 1 ? 'Person' : 'People'}</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                value={preferences.travelerCount}
                onChange={(e) => setPreferences({ ...preferences, travelerCount: Number(e.target.value) })}
                className="w-full accent-[#E07A5F] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>Solo Journey</span>
                <span>Group Voyage (8)</span>
              </div>
            </div>
          </div>

          {/* Travel Style */}
          <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
              2. Core Travel Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {styles.map((st) => {
                const isSelected = preferences.travelStyle === st.id;
                return (
                  <div
                    key={st.id}
                    onClick={() => setPreferences({ ...preferences, travelStyle: st.id as any })}
                    className={`
                      p-4 rounded-xl cursor-pointer border transition-all
                      ${isSelected
                        ? 'bg-[#E07A5F]/15 border-[#E07A5F] text-white shadow-md'
                        : 'bg-[#171C26] border-white/10 hover:border-white/20 text-neutral-300'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{st.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#E07A5F]" />}
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">{st.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              size="lg"
              variant="primary"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => setStep(2)}
            >
              Continue to Pacing & Budget
            </Button>
          </div>
        </motion.div>
      )}

      {/* STEP 2: Pacing, Budget Tier, Vibes */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-8"
        >
          {/* Budget Tier */}
          <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
              1. Desired Budget Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {budgetTiers.map((b) => {
                const isSelected = preferences.budgetTier === b.id;
                return (
                  <div
                    key={b.id}
                    onClick={() => setPreferences({ ...preferences, budgetTier: b.id as any })}
                    className={`
                      p-4 rounded-xl cursor-pointer border transition-all
                      ${isSelected
                        ? 'bg-[#E07A5F]/15 border-[#E07A5F] text-white shadow-md'
                        : 'bg-[#171C26] border-white/10 hover:border-white/20 text-neutral-300'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{b.label}</span>
                      <span className="text-xs font-mono text-[#F4A261]">{b.range}</span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">{b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pacing */}
          <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
              2. Daily Itinerary Pacing
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {pacings.map((p) => {
                const isSelected = preferences.pacing === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setPreferences({ ...preferences, pacing: p.id as any })}
                    className={`
                      p-4 rounded-xl cursor-pointer border transition-all text-center
                      ${isSelected
                        ? 'bg-[#E07A5F]/15 border-[#E07A5F] text-white shadow-md'
                        : 'bg-[#171C26] border-white/10 hover:border-white/20 text-neutral-300'
                      }
                    `}
                  >
                    <div className="text-sm font-semibold">{p.label}</div>
                    <p className="text-[11px] text-neutral-400 mt-1 leading-snug">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Travel Vibes */}
          <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
              3. Select Preferred Vibes
            </label>
            <div className="flex flex-wrap gap-2">
              {availableVibes.map((vibe) => {
                const isSelected = preferences.vibes.includes(vibe);
                return (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => toggleVibe(vibe)}
                    className={`
                      px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all
                      ${isSelected
                        ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F] font-semibold'
                        : 'bg-[#171C26] text-neutral-300 border-white/10 hover:border-white/20'
                      }
                    `}
                  >
                    {vibe}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center pt-4">
            <Button
              size="lg"
              variant="outline"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => setStep(1)}
            >
              Back
            </Button>

            <Button
              size="lg"
              variant="accent"
              leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
              onClick={handleStartGeneration}
            >
              Generate AI Itinerary
            </Button>
          </div>
        </motion.div>
      )}

      {/* STEP 3: Generation Loader Animation */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-12 rounded-3xl bg-[#141822] border border-white/10 text-center flex flex-col items-center gap-6 shadow-2xl"
        >
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#E07A5F] to-[#F2CC8F] p-[1px] animate-spin">
              <div className="w-full h-full bg-[#0F1115] rounded-[23px]" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center text-[#F4A261]">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          <div className="max-w-md space-y-2">
            <h3 className="text-xl font-serif font-bold text-white">Synthesizing Bespoke Voyage</h3>
            <p className="text-xs font-mono text-[#F4A261] animate-pulse">
              {stages[generationStage] || stages[0]}
            </p>
          </div>

          <div className="w-full max-w-xs h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#E07A5F] to-[#F2CC8F]"
              animate={{ width: `${(generationStage + 1) * 25}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>
      )}

      {/* STEP 4: Generation Results Preview */}
      {step === 4 && generatedTrip && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Trip Summary Card */}
          <div className="relative rounded-3xl overflow-hidden bg-[#141822] border border-white/10 shadow-2xl p-6 sm:p-8">
            <img
              src={generatedTrip.coverImage}
              alt={generatedTrip.title}
              className="absolute inset-0 w-full h-full object-cover opacity-20 filter blur-[1px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141822] via-[#141822]/80 to-transparent" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="emerald" size="xs">AI Synthesis Complete</Badge>
                  <Badge variant="accent" size="xs">{generatedTrip.travelStyle.toUpperCase()}</Badge>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{generatedTrip.title}</h2>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-neutral-300">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span>{generatedTrip.durationDays} Days ({generatedTrip.startDate} – {generatedTrip.endDate})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span>{generatedTrip.travelerCount} Travelers</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-[#E07A5F]" />
                    <span>Est. Total Budget: ${generatedTrip.budgetTotalUSD.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button
                  size="lg"
                  variant="accent"
                  rightIcon={<ArrowRight className="w-4 h-4 text-[#0F1115]" />}
                  onClick={handleSaveAndOpenTrip}
                >
                  Save & Open in Trip Studio
                </Button>
              </div>
            </div>
          </div>

          {/* Generated Itinerary Days Preview */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">Generated Itinerary Timeline</h3>
            <div className="space-y-3">
              {generatedTrip.days.map((day) => (
                <div key={day.dayNumber} className="p-5 rounded-2xl bg-[#151922] border border-white/[0.08]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#E07A5F]">Day {day.dayNumber}</span>
                    <span className="text-xs text-neutral-400 font-mono">{day.items.length} curated stops</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{day.title}</h4>
                  <p className="text-xs text-neutral-400 mt-1">{day.description}</p>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap gap-2">
                    {day.items.map((item) => (
                      <span key={item.id} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-neutral-300">
                        {item.place.name} ({item.startTime})
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
