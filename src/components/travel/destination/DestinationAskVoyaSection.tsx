import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Send,
  MessageSquare,
  Bot,
  User,
  ArrowRight,
  Compass,
  CheckCircle2,
  Calendar,
  DollarSign,
  AlertTriangle,
  Flame,
  Lightbulb,
  Copy,
  Check
} from 'lucide-react';
import { Destination } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useToast } from '../../ui/ToastContext';

export interface DestinationAskVoyaSectionProps {
  destination: Destination;
  onPlanTripWithPrompt?: (prompt: string) => void;
  id?: string;
}

interface AIResponse {
  query: string;
  summary: string;
  keyTakeaways: string[];
  recommendedSpots: string[];
  suggestedPacing: string;
  estimatedBudgetNotice: string;
}

export const DestinationAskVoyaSection: React.FC<DestinationAskVoyaSectionProps> = ({
  destination,
  onPlanTripWithPrompt,
  id = 'ask-voya'
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeResponse, setActiveResponse] = useState<AIResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const { success } = useToast();

  const examplePrompts = [
    'Plan a romantic 5-day trip',
    'What should I avoid?',
    'Best food experiences?',
    'Create a budget itinerary'
  ];

  const generateAnswer = async (query: string) => {
    setIsLoading(true);
    setInputQuery(query);

    // Simulate AI synthesis with hyper-contextual smart generator
    await new Promise((r) => setTimeout(r, 600));

    const q = query.toLowerCase();
    let response: AIResponse;

    if (q.includes('romantic')) {
      response = {
        query,
        summary: `For a romantic 5-day escape in ${destination.name}, focus on twilight serenity, private traditional dining, and unhurried morning views before day-trippers arrive. Stay in a boutique pavilion or heritage ryokan/villa with private garden terraces.`,
        keyTakeaways: [
          'Dawn excursions to sacred viewpoints (7:00 AM) to experience intimate quiet together.',
          'Private boat charters or riverside dining decks for candlelit golden hour aperitifs.',
          'Boutique spa rituals incorporating local botanical cedar and mineral hot springs.',
          'Multi-course chef tasting reservations booked at least 6 weeks in advance.'
        ],
        recommendedSpots: [
          destination.popularSpots?.[0]?.name || 'Scenic Sunset Sanctuary',
          destination.whereToStay?.[0]?.name || 'Luxury Terrace Suites',
          'Private Garden Teahouse Pavilion'
        ],
        suggestedPacing: 'Relaxed & Sensory (Max 2 curated experiences per day with generous leisure windows)',
        estimatedBudgetNotice: `Approx. $${Math.round(destination.averageDailyBudgetUSD * 1.8)} / couple / day for romantic tier accommodations & dining.`
      };
    } else if (q.includes('avoid') || q.includes('mistake') || q.includes('scam')) {
      response = {
        query,
        summary: `Key pitfalls to avoid when visiting ${destination.name} include peak midday crowds at top landmarks, rigid schedules that overlook local quiet hours, and overlooking local etiquette rules.`,
        keyTakeaways: [
          `Avoid visiting the primary UNESCO landmarks between 10:30 AM and 3:30 PM when tour groups peak; visit at dawn or golden hour.`,
          `Do not rely solely on international cards at smaller generational family stalls; keep some ${destination.currency.code} or IC tap cards on hand.`,
          `Respect local photography rules in residential alleys and sacred inner sanctums.`,
          `Avoid unmetered street taxis outside central transit hubs—use licensed stands or the official transit app.`
        ],
        recommendedSpots: [
          'Off-peak early morning temple paths',
          'Neighborhood food markets before 11:00 AM',
          'Quiet northern residential quarters'
        ],
        suggestedPacing: 'Strategic Timing (Early mornings & twilight evenings; relax at cozy cafes during midday rushes)',
        estimatedBudgetNotice: 'Avoiding tourist traps saves approx. 25–35% on daily dining and transit costs.'
      };
    } else if (q.includes('food') || q.includes('eat') || q.includes('dining') || q.includes('restaurant')) {
      response = {
        query,
        summary: `${destination.name} boasts a profound culinary legacy combining ancestral preparation methods with hyper-seasonal local harvests. prioritize neighborhood market stalls by morning and Michelin/izakaya counters by night.`,
        keyTakeaways: [
          `Taste iconic local dishes: ${destination.localDishes?.map(d => d.name).slice(0, 3).join(', ') || 'Signature seasonal specialties'}.`,
          `Seek out intimate counter seating where chefs prepare seasonal courses directly in front of you.`,
          `Pair regional specialties with local wines, craft sakes, or artisanal tea flights.`,
          `Reserve high-demand tasting tables on the 1st of the preceding month.`
        ],
        recommendedSpots: [
          destination.localDishes?.[0]?.mustTryAt || 'Historic Central Market',
          destination.popularSpots?.find(s => s.category === 'eat')?.name || 'Michelin Kaiseki Table',
          'Lantern-lit twilight dining alley'
        ],
        suggestedPacing: 'Epicurean Rhythm (Light breakfast, bustling street lunch, leisurely 2.5h multi-course evening tasting)',
        estimatedBudgetNotice: `Daily culinary allocation: $40 for market street food up to $180+ for multi-star Michelin tasting menus.`
      };
    } else if (q.includes('budget') || q.includes('cheap') || q.includes('cost')) {
      response = {
        query,
        summary: `You can experience the absolute best of ${destination.name} on a smart budget without sacrificing quality by leveraging regional transit passes, self-guided sunrise walks, and neighborhood casual izakayas/bistros.`,
        keyTakeaways: [
          `Purchase the official multi-day transit pass for unlimited bus and metro transit.`,
          `Enjoy morning pastries, bento boxes, and noodle bowls from artisanal bakeries and local markets ($6–$12).`,
          `Many of the most breathtaking viewpoints, hiking trails, and historical alleys have free or low-cost admission ($0–$5).`,
          `Stay in restored guesthouses or boutique design pods in walkable residential quarters just 2 stops from the center.`
        ],
        recommendedSpots: [
          'Historic Walking Promenades & Public Gardens',
          'Authentic Soba / Noodle Taverns',
          'Scenic Hilltop Sunrise Overlooks'
        ],
        suggestedPacing: 'Active Explorer (Efficient public transit with self-guided neighborhood immersion)',
        estimatedBudgetNotice: `Budget Explorer Tier: Approx. $${Math.round(destination.averageDailyBudgetUSD * 0.45)} / person / day including stay, meals, and entry passes.`
      };
    } else {
      response = {
        query,
        summary: `Voya Intelligence recommends an immersive, balanced exploration of ${destination.name} blending iconic UNESCO landmarks with intimate neighborhood discoveries, seasonal dining, and unhurried scenic vistas.`,
        keyTakeaways: [
          `Prime travel window: ${destination.bestTimeToVisit}.`,
          `Recommended pacing: 5 to 7 days for the classic signature immersion.`,
          `Safety index is ${destination.safetyInfo?.safetyScore || 9.6}/10 with highly dependable local transit infrastructure.`,
          `Average daily budget benchmark: $${destination.averageDailyBudgetUSD} / day.`
        ],
        recommendedSpots: [
          destination.highlights[0] || destination.name,
          destination.neighborhoods?.[0]?.name || 'Historic Center',
          destination.whereToStay?.[0]?.name || 'Boutique Retreat'
        ],
        suggestedPacing: 'Balanced & Refined (Morning icons, afternoon cultural workshops, sunset drinks, and curated dinners)',
        estimatedBudgetNotice: `Average baseline: $${destination.averageDailyBudgetUSD} / day across moderate comfort tier.`
      };
    }

    setActiveResponse(response);
    setIsLoading(false);
  };

  const handleCopyResponse = () => {
    if (!activeResponse) return;
    const text = `Voya Advice for ${destination.name}: "${activeResponse.query}"\n\n${activeResponse.summary}\n\nKey Takeaways:\n${activeResponse.keyTakeaways.map(k => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    success('Advice Copied', 'Voya destination advice copied to your clipboard.');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      <div className="rounded-3xl bg-gradient-to-br from-[#181E2C] via-[#141924] to-[#0E121A] border border-white/[0.1] p-6 sm:p-10 relative overflow-hidden shadow-2xl">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E07A5F]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2A9D8F]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 max-w-3xl mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E07A5F]/15 text-[#F4A261] border border-[#E07A5F]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
            <span>AI Travel Intelligence</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ask Voya about {destination.name}
          </h2>
          <p className="text-sm text-neutral-300 font-light leading-relaxed">
            Get instant expert insights on hidden spots, ideal pacing, budget modeling, safety nuances, or personalized trip styles.
          </p>
        </div>

        {/* Example Prompt Chips */}
        <div className="relative z-10 space-y-2 mb-6">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            Popular Prompt Inquiries:
          </div>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => generateAnswer(prompt)}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.05] hover:bg-white/[0.12] text-neutral-200 hover:text-white border border-white/10 hover:border-[#E07A5F]/50 transition-all text-left"
              >
                ✦ &quot;{prompt}&quot;
              </button>
            ))}
          </div>
        </div>

        {/* Query Input Bar */}
        <div className="relative z-10 mb-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (inputQuery.trim()) {
                generateAnswer(inputQuery);
              }
            }}
            className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-black/50 border border-white/15 focus-within:border-[#E07A5F] transition-all"
          >
            <div className="flex items-center gap-3 w-full pl-3">
              <Sparkles className="w-4 h-4 text-[#E07A5F] shrink-0" />
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={`Ask anything about ${destination.name}... (e.g. Best sunset views without crowds)`}
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder-neutral-500 focus:outline-none py-2"
              />
            </div>

            <Button
              type="submit"
              size="md"
              variant="accent"
              disabled={isLoading || !inputQuery.trim()}
              leftIcon={<Send className="w-4 h-4 text-[#0F1115]" />}
              className="w-full sm:w-auto bg-[#E07A5F] hover:bg-[#c9674e] text-white font-semibold shrink-0"
            >
              {isLoading ? 'Analyzing...' : 'Ask Voya'}
            </Button>
          </form>
        </div>

        {/* AI Response Output Display */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-8 rounded-2xl bg-black/40 border border-white/10 text-center space-y-3"
            >
              <div className="inline-block p-3 rounded-full bg-[#E07A5F]/20 text-[#E07A5F] animate-pulse">
                <Sparkles className="w-6 h-6 animate-spin" />
              </div>
              <div className="text-sm font-medium text-white font-serif">
                Synthesizing destination knowledge for {destination.name}...
              </div>
              <div className="text-xs text-neutral-400">
                Cross-referencing seasonal calendars, local transit tables, and tastemaker archives.
              </div>
            </motion.div>
          )}

          {!isLoading && activeResponse && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 rounded-2xl bg-black/40 border border-white/15 p-6 sm:p-8 space-y-6"
            >
              {/* Query & Header Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F4A261]">
                  <Bot className="w-4 h-4 text-[#E07A5F]" />
                  <span>Voya Intelligence Report: &quot;{activeResponse.query}&quot;</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyResponse}
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-300 hover:text-white transition-colors text-xs flex items-center gap-1.5"
                    title="Copy advice"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#2A9D8F]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Prose Summary */}
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-light">
                {activeResponse.summary}
              </p>

              {/* Key Takeaways */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  Key Strategic Recommendations:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeResponse.keyTakeaways.map((takeaway, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-neutral-300 leading-relaxed flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Waypoints & Pacing Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/[0.08] text-xs">
                <div className="space-y-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="font-semibold text-neutral-400 uppercase text-[10px] tracking-wider">
                    Recommended Waypoints
                  </div>
                  <div className="text-neutral-200 font-medium space-y-0.5">
                    {activeResponse.recommendedSpots.map((spot, i) => (
                      <div key={i} className="truncate">• {spot}</div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="font-semibold text-neutral-400 uppercase text-[10px] tracking-wider">
                    Recommended Rhythm
                  </div>
                  <div className="text-neutral-200 font-light">
                    {activeResponse.suggestedPacing}
                  </div>
                </div>

                <div className="space-y-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="font-semibold text-neutral-400 uppercase text-[10px] tracking-wider">
                    Financial Expectation
                  </div>
                  <div className="text-[#F4A261] font-light">
                    {activeResponse.estimatedBudgetNotice}
                  </div>
                </div>
              </div>

              {/* Conversion Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">
                  Ready to turn this recommendation into a custom day-by-day plan?
                </span>

                <Button
                  size="md"
                  variant="accent"
                  leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
                  onClick={() => onPlanTripWithPrompt?.(activeResponse.query)}
                  className="w-full sm:w-auto bg-[#E07A5F] hover:bg-[#c9674e] text-white font-semibold"
                >
                  Convert this advice into an Itinerary
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
