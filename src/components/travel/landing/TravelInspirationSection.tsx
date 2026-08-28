import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowUpRight, Sparkles, Clock, Compass } from 'lucide-react';
import { Button } from '../../ui/Button';

export interface TravelInspirationSectionProps {
  onNavigate: (path: string) => void;
}

export const TravelInspirationSection: React.FC<TravelInspirationSectionProps> = ({
  onNavigate
}) => {
  const articles = [
    {
      id: 'kyoto-morning',
      title: 'Dawn in the Ancient Capital: Why 06:00 is Kyoto’s Best Kept Secret',
      excerpt: 'How waking before the city unlocks serene stone courtyards, solitary monks sweeping moss pathways, and misty mountain light.',
      readTime: '4 min read',
      tag: 'Editorial Dispatch',
      destination: 'Kyoto, Japan',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
      date: 'Autumn 2026'
    },
    {
      id: 'amalfi-boat',
      title: 'The Art of Slow Sailing: Wooden Riva Charters along the Amalfi Cliffs',
      excerpt: 'Drifting into emerald grottos where road traffic cannot follow, paired with fresh lemon granita and seaside cliffside trattorias.',
      readTime: '6 min read',
      tag: 'Curated Guide',
      destination: 'Amalfi Coast, Italy',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop',
      date: 'Summer 2026'
    },
    {
      id: 'swiss-alps-trains',
      title: 'Glacier Express & Beyond: A Cogwheel Odyssey Across Swiss Summits',
      excerpt: 'Traversing 291 bridges and 91 tunnels through the heart of the snow-capped Bernese Oberland and Valais Alps.',
      readTime: '5 min read',
      tag: 'Scenic Rail',
      destination: 'Swiss Alps, Switzerland',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
      date: 'Autumn 2026'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Voya Journal & Dispatches</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
            Travel inspiration
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
            Immerse yourself in sensory dispatches, secret seasonal windows, and slow travel philosophies.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
          onClick={() => onNavigate('/discover')}
        >
          Read All Dispatches
        </Button>
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {articles.map((art, idx) => (
          <motion.div
            key={art.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            onClick={() => onNavigate('/discover')}
            className="group cursor-pointer rounded-3xl bg-[#141924] border border-white/[0.08] hover:border-white/20 transition-all overflow-hidden flex flex-col justify-between shadow-xl"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden bg-[#181E2B]">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/30" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                  {art.destination}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-[#F4A261] font-semibold">
                  <span>{art.tag}</span>
                  <span>•</span>
                  <span>{art.date}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed line-clamp-2">
                  {art.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-neutral-400">
                  <Clock className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>{art.readTime}</span>
                </div>

                <div className="flex items-center gap-1 font-bold text-[#E07A5F] group-hover:translate-x-1 transition-transform">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
