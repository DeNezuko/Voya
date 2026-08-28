import React from 'react';
import { motion } from 'motion/react';
import {
  Flame,
  Clock,
  Sun,
  Mountain,
  Building2,
  Trees,
  Utensils,
  Landmark,
  Compass,
  Crown,
  Sparkles
} from 'lucide-react';

export interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'All Curations', icon: Sparkles, tagline: 'Complete Global Atlas' },
  { id: 'Trending', name: 'Trending', icon: Flame, tagline: 'Surging in searches & saves' },
  { id: 'Weekend escapes', name: 'Weekend escapes', icon: Clock, tagline: 'Effortless 2-4 day getaways' },
  { id: 'Beaches', name: 'Beaches', icon: Sun, tagline: 'Azure coastlines & hidden coves' },
  { id: 'Mountains', name: 'Mountains', icon: Mountain, tagline: 'Jagged peaks & alpine serenity' },
  { id: 'Cities', name: 'Cities', icon: Building2, tagline: 'Vibrant cultural metropolises' },
  { id: 'Nature', name: 'Nature', icon: Trees, tagline: 'Pristine wilderness & sanctuaries' },
  { id: 'Food', name: 'Food', icon: Utensils, tagline: 'Michelin meccas & street feasts' },
  { id: 'Culture', name: 'Culture', icon: Landmark, tagline: 'Temples, heritage & timeless arts' },
  { id: 'Adventure', name: 'Adventure', icon: Compass, tagline: 'Adrenaline, treks & glacial trails' },
  { id: 'Luxury', name: 'Luxury', icon: Crown, tagline: 'Palatial villas & private charters' },
  { id: 'Hidden gems', name: 'Hidden gems', icon: Sparkles, tagline: 'Uncrowded, secret paradises' }
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div className="w-full relative">
      {/* Category Scroll Container */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar pt-1">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory.toLowerCase() === cat.id.toLowerCase() ||
            (cat.id === 'all' && (selectedCategory === '' || selectedCategory === 'all'));

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id === 'all' ? 'all' : cat.id)}
              className={`
                group relative flex items-center gap-2 px-4 py-2.5 rounded-2xl whitespace-nowrap text-xs font-semibold
                transition-all duration-200 shrink-0 cursor-pointer border
                ${isSelected
                  ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/20'
                  : 'bg-[#141924] text-neutral-300 border-white/[0.08] hover:border-white/20 hover:text-white hover:bg-[#181E2B]'
                }
              `}
            >
              <Icon
                className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 ${
                  isSelected ? 'text-[#0D1017]' : 'text-[#E07A5F]'
                }`}
              />
              <span>{cat.name}</span>

              {isSelected && (
                <motion.div
                  layoutId="categoryActiveGlow"
                  className="absolute inset-0 rounded-2xl bg-white/20 pointer-events-none"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
