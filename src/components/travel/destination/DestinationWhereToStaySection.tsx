import React from 'react';
import { motion } from 'motion/react';
import {
  Bed,
  Star,
  MapPin,
  Sparkles,
  Check,
  Plus,
  ExternalLink,
  ShieldCheck,
  Bookmark
} from 'lucide-react';
import { Destination } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useToast } from '../../ui/ToastContext';

export interface DestinationWhereToStaySectionProps {
  destination: Destination;
  onPlanTrip: () => void;
  id?: string;
}

export const DestinationWhereToStaySection: React.FC<DestinationWhereToStaySectionProps> = ({
  destination,
  onPlanTrip,
  id = 'where-to-stay'
}) => {
  const { success } = useToast();
  const stays = destination.whereToStay || [];

  return (
    <section id={id} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#F4A261]">
            Sanctuary & Lodging
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Where to Stay in {destination.name}
          </h2>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            From historic heritage ryokans and clifftop villas to visionary design hotels with private gardens.
          </p>
        </div>

        <Badge variant="glass" size="sm">
          <Bed className="w-3.5 h-3.5 text-[#E07A5F] mr-1" />
          {stays.length} Verified Retreats
        </Badge>
      </div>

      {/* Stays Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stays.map((stay, idx) => (
          <motion.div
            key={stay.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl shadow-black/20"
          >
            {/* Image Header */}
            <div className="relative h-64 w-full overflow-hidden bg-black/40">
              <img
                src={stay.image}
                alt={stay.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

              {/* Floating Meta */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wide bg-black/60 backdrop-blur-md text-[#F4A261] border border-white/10">
                  {stay.style}
                </span>

                <span className="flex items-center gap-1 text-xs font-bold text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                  <Star className="w-3.5 h-3.5 fill-[#E07A5F] text-[#E07A5F]" />
                  {stay.rating.toFixed(2)}
                </span>
              </div>

              {/* Price Pill */}
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1.5 rounded-lg text-sm font-bold bg-black/70 backdrop-blur-md text-white border border-white/15">
                  ${stay.pricePerNightUSD} <span className="text-xs font-normal text-neutral-300">/ night</span>
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                  <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                  <span>{stay.neighborhood} • {destination.name}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#F4A261] transition-colors">
                  {stay.name}
                </h3>

                {/* Editorial Why We Love It */}
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-xs font-semibold text-[#E07A5F] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Why We Love It</span>
                  </div>
                  <p className="text-xs text-neutral-300 font-light leading-relaxed">
                    {stay.whyWeLoveIt}
                  </p>
                </div>
              </div>

              {/* Signature Perks Grid */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Signature Inclusions:
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300">
                  {stay.perks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#2A9D8F] shrink-0" />
                      <span className="truncate">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <Button
                  size="sm"
                  variant="glass"
                  onClick={() => {
                    success('Bookmark Saved', `${stay.name} has been added to your accommodation wishlist.`);
                  }}
                  leftIcon={<Bookmark className="w-4 h-4 text-neutral-300" />}
                  className="bg-white/[0.04] hover:bg-white/10 text-white"
                >
                  Save Stay
                </Button>

                <Button
                  size="sm"
                  variant="accent"
                  onClick={onPlanTrip}
                  leftIcon={<Plus className="w-4 h-4 text-[#0F1115]" />}
                  className="bg-[#E07A5F] hover:bg-[#c9674e] text-white"
                >
                  Include in My Plan
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
