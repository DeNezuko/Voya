import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, SlidersHorizontal, ArrowRight, Check, Compass, Sun, Mountain, Utensils, Landmark, Waves, Trees } from 'lucide-react';
import { Button } from '../../ui/Button';

export interface TravelPreferencesSectionProps {
  onNavigate: (path: string) => void;
  onApplyPreferences: (prefs: { vibe: string; pacing: string; companion: string; tier: string }) => void;
}

export const TravelPreferencesSection: React.FC<TravelPreferencesSectionProps> = ({
  onNavigate,
  onApplyPreferences
}) => {
  const [selectedAtmosphere, setSelectedAtmosphere] = useState('culture');
  const [selectedPacing, setSelectedPacing] = useState('balanced');
  const [selectedCompanion, setSelectedCompanion] = useState('duo');
  const [selectedTier, setSelectedTier] = useState('luxury');

  const atmospheres = [
    { id: 'culture', label: 'Historic & Temples', icon: Landmark, desc: 'Ancient shrines, artisan craft & living rituals' },
    { id: 'culinary', label: 'Michelin & Foodie', icon: Utensils, desc: 'Kaiseki, secret wine cellars & local markets' },
    { id: 'alpine', label: 'Alpine & Wilderness', icon: Mountain, desc: 'Glacial summits, crystal lakes & mountain passes' },
    { id: 'coastal', label: 'Coastal & Romantic', icon: Waves, desc: 'Clifftop villas, turquoise bays & private boats' },
    { id: 'nature', label: 'Silent Nature & Spas', icon: Trees, desc: 'Thermal springs, fjord vistas & deep forests' }
  ];

  const pacings = [
    { id: 'relaxed', label: 'Slow Living', desc: '1–2 deep activities/day, late mornings, restorative pauses' },
    { id: 'balanced', label: 'Curated Rhythm', desc: '2–3 handpicked stops/day with seamless transit & dining' },
    { id: 'high', label: 'High Velocity', desc: '4+ immersive sites/day, packed highlights & maximum discovery' }
  ];

  const companions = [
    { id: 'solo', label: 'Solo Explorer', desc: 'Mindful freedom & tailored solitude' },
    { id: 'duo', label: 'Couple / Romance', desc: 'Intimate dining & scenic sunset walks' },
    { id: 'friends', label: 'Group of Friends', desc: 'Social villas & shared adventures' },
    { id: 'family', label: 'Family Journey', desc: 'Kid-friendly pacing & spacious suites' }
  ];

  const tiers = [
    { id: 'comfort', label: 'Boutique Comfort', budget: '$180–300/day' },
    { id: 'luxury', label: 'Refined Luxury', budget: '$350–650/day' },
    { id: 'ultra', label: 'Ultra Prestige', budget: '$700+/day' }
  ];

  // Dynamic recommendation derived from preference matrix
  const getRecommendation = () => {
    if (selectedAtmosphere === 'culture') {
      return {
        destination: 'Kyoto, Japan',
        match: 99,
        reason: 'Matches your affinity for heritage masterclasses, quiet temple gardens, and serene tea masters.',
        samplePlan: '7 Days: Arashiyama Bamboo Grove, Gion Kaiseki, and Fushimi Inari at twilight',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
        destId: 'kyoto'
      };
    }
    if (selectedAtmosphere === 'culinary') {
      return {
        destination: 'San Sebastián, Spain',
        match: 98,
        reason: 'World-record constellation of Michelin stars and vibrant Parte Vieja pintxo bar crawls.',
        samplePlan: '5 Days: Arzak masterclass, La Concha Bay private yacht, and Txakoli vineyard tour',
        image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop',
        destId: 'san-sebastian'
      };
    }
    if (selectedAtmosphere === 'alpine') {
      return {
        destination: 'Zermatt & Swiss Alps',
        match: 97,
        reason: 'Matterhorn panoramic cogwheel rail, crystalline high-alpine lakes, and thermal spas.',
        samplePlan: '6 Days: Gornergrat sunrise pass, Findeln fondue hut, and Glacier Express train',
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
        destId: 'swiss-alps'
      };
    }
    if (selectedAtmosphere === 'coastal') {
      return {
        destination: 'Amalfi Coast, Italy',
        match: 99,
        reason: 'Positano clifftop suites, wooden Riva charters to Capri grottos, and Path of the Gods trail.',
        samplePlan: '6 Days: Ravello villa gardens, Capri blue grotto cruise, and seaside lemon groves',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop',
        destId: 'amalfi'
      };
    }
    return {
      destination: 'Lofoten Islands, Norway',
      match: 96,
      reason: 'Pristine Arctic fjords, midnight sun / aurora borealis, and historic red rorbu cabins.',
      samplePlan: '5 Days: Reinebringen summit ridge, sea kayak in Reinefjorden, and sauna dips',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop',
      destId: 'lofoten'
    };
  };

  const rec = getRecommendation();

  const handleLaunchPlanner = () => {
    onApplyPreferences({
      vibe: selectedAtmosphere,
      pacing: selectedPacing,
      companion: selectedCompanion,
      tier: selectedTier
    });
    onNavigate(`/planner?dest=${rec.destId}`);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#151A26] via-[#121622] to-[#0E121B] border border-white/15 shadow-2xl space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
              <Heart className="w-3.5 h-3.5 fill-[#E07A5F]" />
              <span>Personalized Travel Engine</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              Tell us what you love
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-2xl">
              Calibrate your travel atmosphere, ideal pacing, companions, and budget tier. Voya dynamically matches your rhythm to ideal sanctuaries worldwide.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-[#F4A261]" />
            <span>Interactive Live Match</span>
          </div>
        </div>

        {/* 2-Column Layout: Left Controls, Right Live Match Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Preferences Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Atmosphere Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
                1. What atmosphere speaks to you?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {atmospheres.map((atm) => {
                  const Icon = atm.icon;
                  const isSelected = selectedAtmosphere === atm.id;
                  return (
                    <button
                      key={atm.id}
                      onClick={() => setSelectedAtmosphere(atm.id)}
                      className={`flex items-start gap-3 p-3 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'bg-[#E07A5F]/15 border-[#E07A5F] text-white shadow-lg'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] text-neutral-300'
                      }`}
                    >
                      <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-[#E07A5F] text-[#0D1017]' : 'bg-white/10 text-white'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white flex items-center justify-between">
                          <span>{atm.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#E07A5F]" />}
                        </div>
                        <div className="text-[11px] text-neutral-400 mt-0.5 leading-snug">{atm.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pacing Rhythm */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
                2. Your ideal daily rhythm
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {pacings.map((p) => {
                  const isSelected = selectedPacing === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPacing(p.id)}
                      className={`p-3 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'bg-[#F4A261]/15 border-[#F4A261] text-white shadow-md'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] text-neutral-300'
                      }`}
                    >
                      <div className="text-xs font-bold text-white flex items-center justify-between">
                        <span>{p.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#F4A261]" />}
                      </div>
                      <div className="text-[11px] text-neutral-400 mt-1 leading-snug">{p.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Companion & Budget Tier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                  3. Travel Companion
                </label>
                <div className="space-y-1.5">
                  {companions.map((c) => {
                    const isSelected = selectedCompanion === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCompanion(c.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs border transition-all ${
                          isSelected
                            ? 'bg-white/10 border-white/30 text-white font-bold'
                            : 'bg-white/[0.02] border-white/10 text-neutral-300 hover:bg-white/[0.05]'
                        }`}
                      >
                        <span>{c.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#E07A5F]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                  4. Comfort Tier
                </label>
                <div className="space-y-1.5">
                  {tiers.map((t) => {
                    const isSelected = selectedTier === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTier(t.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs border transition-all ${
                          isSelected
                            ? 'bg-[#E07A5F] border-[#E07A5F] text-[#0D1017] font-bold shadow-md'
                            : 'bg-white/[0.02] border-white/10 text-neutral-300 hover:bg-white/[0.05]'
                        }`}
                      >
                        <span>{t.label}</span>
                        <span className="font-mono text-[11px] opacity-80">{t.budget}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Reactive AI Match Showcase (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col h-full justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAtmosphere + selectedPacing + selectedTier}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl bg-[#181F2D] border border-white/15 p-6 shadow-2xl flex flex-col justify-between space-y-6"
              >
                {/* Image Top */}
                <div className="relative h-52 rounded-2xl overflow-hidden bg-[#121620]">
                  <img
                    src={rec.image}
                    alt={rec.destination}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181F2D] via-transparent to-black/30" />

                  <div className="absolute top-3 left-3">
                    <div className="px-3 py-1 rounded-full bg-[#E07A5F] text-[#0D1017] text-xs font-bold shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 fill-current" />
                      <span>{rec.match}% AI Match</span>
                    </div>
                  </div>
                </div>

                {/* Match Narrative */}
                <div className="space-y-3">
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#F4A261]">
                      Calibrated Recommendation
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mt-1">
                      {rec.destination}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <span className="text-[#F4A261] font-semibold">Why it fits: </span>
                    {rec.reason}
                  </p>

                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 mb-1">
                      Suggested Journey Blueprint
                    </div>
                    <div className="text-neutral-200 font-medium">{rec.samplePlan}</div>
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    onClick={handleLaunchPlanner}
                  >
                    Build This Itinerary with AI
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
