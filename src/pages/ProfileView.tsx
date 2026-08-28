import React from 'react';
import { User, MapPin, Globe, Sparkles, Compass, Shield, Award, Calendar, Heart, ArrowRight } from 'lucide-react';
import { MOCK_USER } from '../data/mockUser';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

export interface ProfileViewProps {
  onNavigate: (path: string) => void;
  id?: string;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  onNavigate,
  id
}) => {
  const user = MOCK_USER;

  const stamps = [
    { country: 'Japan', city: 'Kyoto', year: '2025', vibe: 'Zen Temples' },
    { country: 'Switzerland', city: 'Zermatt', year: '2024', vibe: 'Alpine Peak' },
    { country: 'Italy', city: 'Amalfi', year: '2024', vibe: 'Mediterranean' },
    { country: 'Mexico', city: 'Oaxaca', year: '2023', vibe: 'Gastronomy' },
    { country: 'Iceland', city: 'Reykjavik', year: '2023', vibe: 'Aurora Borealis' },
    { country: 'South Africa', city: 'Cape Town', year: '2022', vibe: 'Oceanic' }
  ];

  return (
    <div id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10 pb-28">
      {/* Profile Header Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-[#141822] border border-white/[0.08] p-6 sm:p-10 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover ring-2 ring-[#E07A5F]/40 shadow-xl"
            referrerPolicy="no-referrer"
          />

          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">{user.name}</h1>
              <Badge variant="accent" size="sm">Voyager Tier</Badge>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-neutral-400">
              <span className="font-mono text-neutral-300">{user.handle}</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#E07A5F]" />
                <span>{user.homeBase}</span>
              </span>
              <span>{user.email}</span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl leading-relaxed">
              {user.bio}
            </p>
          </div>

          <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
            <Button
              variant="accent"
              size="sm"
              leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
              onClick={() => onNavigate('/planner')}
            >
              Plan New Trip
            </Button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/[0.06]">
          <div className="text-center md:text-left">
            <span className="text-[11px] text-neutral-400 font-mono uppercase">Passport Stamps</span>
            <div className="text-2xl font-bold text-white mt-1">{user.passportStampsCount}</div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[11px] text-neutral-400 font-mono uppercase">Countries Visited</span>
            <div className="text-2xl font-bold text-[#F4A261] mt-1">{user.countriesVisited}</div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[11px] text-neutral-400 font-mono uppercase">Created Journeys</span>
            <div className="text-2xl font-bold text-emerald-400 mt-1">{user.totalTripsCount}</div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[11px] text-neutral-400 font-mono uppercase">Traveler Score</span>
            <div className="text-2xl font-bold text-purple-400 mt-1">98/100</div>
          </div>
        </div>
      </div>

      {/* Travel DNA & Passport Stamps Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Travel DNA Box */}
        <Card variant="glass" padding="lg" className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E07A5F]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Intelligence Profile</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mt-1">Travel DNA</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
              <span className="text-neutral-400 text-[11px]">Primary Travel Archetype</span>
              <div className="font-semibold text-white text-sm">{user.travelDNA.primaryStyle}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
              <span className="text-neutral-400 text-[11px]">Preferred Circadian Rhythm</span>
              <div className="font-semibold text-white text-sm">{user.travelDNA.preferredPace}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
              <span className="text-neutral-400 text-[11px]">Budget Affinity</span>
              <div className="font-semibold text-white text-sm">{user.travelDNA.budgetAffinity}</div>
            </div>

            <div className="pt-2">
              <span className="text-neutral-400 text-[11px] block mb-2 font-mono">Favorite Atmosphere Vibes</span>
              <div className="flex flex-wrap gap-1.5">
                {user.travelDNA.favoriteVibes.map((v) => (
                  <Badge key={v} variant="accent" size="xs">
                    {v}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Passport Stamps Collection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">Digital Passport Stamps</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Verified destinations logged during voyages.</p>
            </div>
            <Badge variant="glass" size="xs">Verified by Voya</Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stamps.map((stamp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col items-center text-center justify-between gap-3 group relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#E07A5F]/40 flex items-center justify-center text-[#F4A261] font-serif font-bold text-sm group-hover:rotate-12 transition-transform">
                  {stamp.country.slice(0, 3).toUpperCase()}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">{stamp.city}</h4>
                  <p className="text-xs text-neutral-400">{stamp.country} • {stamp.year}</p>
                </div>

                <Badge variant="outline" size="xs">
                  {stamp.vibe}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
