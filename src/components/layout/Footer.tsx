import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  MapPin,
  Mail,
  ArrowRight,
  Globe,
  CheckCircle2,
  Shield,
  Heart,
  Bookmark
} from 'lucide-react';
import { useToast } from '../ui/ToastContext';
import { Button } from '../ui/Button';

export interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { success } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      success('Subscribed to Voya Dispatches', 'You will receive our bi-weekly editorial digest.');
      setEmail('');
    }
  };

  const navColumns = [
    {
      title: 'Destinations',
      links: [
        { label: 'Kyoto, Japan', path: '/destinations/kyoto' },
        { label: 'Amalfi Coast, Italy', path: '/destinations/amalfi' },
        { label: 'Swiss Alps, Switzerland', path: '/destinations/swiss-alps' },
        { label: 'Lofoten Islands, Norway', path: '/destinations/lofoten' },
        { label: 'Queenstown, New Zealand', path: '/destinations/queenstown' },
        { label: 'Oaxaca, Mexico', path: '/destinations/oaxaca' }
      ]
    },
    {
      title: 'Product & AI',
      links: [
        { label: 'AI Trip Planner', path: '/planner' },
        { label: 'Discover Sanctuaries', path: '/discover' },
        { label: 'All Destinations', path: '/destinations' },
        { label: 'My Saved Trips', path: '/trips' },
        { label: 'Saved Wishlist', path: '/saved' }
      ]
    },
    {
      title: 'Experiences',
      links: [
        { label: 'Michelin Dining & Kaiseki', path: '/discover' },
        { label: 'Private Boat Charters', path: '/discover' },
        { label: 'Alpine Cogwheel Treks', path: '/discover' },
        { label: 'Zen Tea Masterclasses', path: '/discover' },
        { label: 'Arctic Fjord Kayaking', path: '/discover' }
      ]
    },
    {
      title: 'Company & Craft',
      links: [
        { label: 'About Voya', path: '/discover' },
        { label: 'Editorial Standards', path: '/discover' },
        { label: 'Curator Network', path: '/discover' },
        { label: 'Privacy & Security', path: '/profile' }
      ]
    }
  ];

  return (
    <footer className="w-full bg-[#0A0C10] border-t border-white/[0.08] text-neutral-300">
      {/* Top Newsletter & Brand Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#E07A5F] to-[#F2CC8F] p-[1px] shadow-lg shadow-[#E07A5F]/20">
                <div className="w-full h-full bg-[#0F1115] rounded-[11px] flex items-center justify-center">
                  <span className="font-serif text-lg font-bold text-[#F4A261] tracking-wider">V</span>
                </div>
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                VOYA
              </span>
            </div>

            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              The intelligent travel operating system designed for intentional explorers. Synthesizing curated global discovery, precision itineraries, and seamless budget modeling in one calm canvas.
            </p>

            {/* Live Engine Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AI Intelligence Engine: <strong>Operational</strong></span>
            </div>
          </div>

          {/* Newsletter Box (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center rounded-3xl bg-[#121622] border border-white/10 p-6 sm:p-8 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
                <Mail className="w-3.5 h-3.5" />
                <span>The Voya Dispatch</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Quiet dispatches on world craft, seasonal escapes, and slow luxury.
              </h3>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#E07A5F]"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="whitespace-nowrap"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Subscribe
              </Button>
            </form>
            <span className="text-[11px] text-neutral-400">
              Curated bi-weekly. Never spam. Unsubscribe anytime with one click.
            </span>
          </div>
        </div>

        {/* 4-Column Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          {navColumns.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <button
                      onClick={() => onNavigate(link.path)}
                      className="text-neutral-400 hover:text-white transition-colors hover:underline text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright & Settings */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Voya Travel Intelligence Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-neutral-400">
              <Globe className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>Global Edition • USD ($) • English (US)</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
