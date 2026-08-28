import React from 'react';
import { Star, Clock, MapPin, Plus, DollarSign } from 'lucide-react';
import { Place } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface PlaceCardProps {
  place: Place;
  onAdd?: (place: Place) => void;
  isAdded?: boolean;
  compact?: boolean;
  id?: string;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  onAdd,
  isAdded = false,
  compact = false,
  id
}) => {
  const getCategoryBadge = (cat: Place['category']) => {
    switch (cat) {
      case 'eat':
        return <Badge variant="accent" size="xs">Dining</Badge>;
      case 'stay':
        return <Badge variant="purple" size="xs">Stay</Badge>;
      case 'culture':
        return <Badge variant="amber" size="xs">Culture</Badge>;
      case 'nature':
        return <Badge variant="emerald" size="xs">Nature</Badge>;
      case 'activity':
        return <Badge variant="blue" size="xs">Activity</Badge>;
      default:
        return <Badge variant="default" size="xs">Spot</Badge>;
    }
  };

  const renderPriceLevel = (level: number) => {
    return (
      <span className="text-xs text-neutral-400 font-mono">
        {'$'.repeat(level)}
        <span className="text-neutral-600">{'$'.repeat(4 - level)}</span>
      </span>
    );
  };

  if (compact) {
    return (
      <div
        id={id}
        className="flex items-center gap-3 p-2.5 rounded-xl bg-[#171C26] border border-white/[0.08] hover:border-white/20 transition-all"
      >
        <img
          src={place.image}
          alt={place.name}
          className="w-12 h-12 rounded-lg object-cover shrink-0"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-semibold text-white truncate">{place.name}</h4>
          <div className="flex items-center gap-2 mt-0.5 text-[11px] text-neutral-400">
            {getCategoryBadge(place.category)}
            <span>★ {place.rating}</span>
          </div>
        </div>
        {onAdd && (
          <Button
            size="xs"
            variant={isAdded ? 'secondary' : 'primary'}
            onClick={() => onAdd(place)}
            className="shrink-0"
          >
            {isAdded ? 'Added' : 'Add'}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      id={id}
      className="group relative flex flex-col rounded-xl bg-[#141822] border border-white/[0.08] hover:border-white/[0.16] overflow-hidden transition-all shadow-md"
    >
      <div className="relative h-44 w-full overflow-hidden bg-[#1A1F2C]">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        <div className="absolute top-2.5 left-2.5">
          {getCategoryBadge(place.category)}
        </div>

        <div className="absolute top-2.5 right-2.5">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[11px] font-semibold text-white border border-white/10">
            <Star className="w-3 h-3 text-[#F4A261] fill-current" />
            <span>{place.rating}</span>
          </div>
        </div>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-xs text-white">
          <div className="flex items-center gap-1 text-white/90">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{place.estimatedDuration}</span>
          </div>
          {renderPriceLevel(place.priceLevel)}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
            {place.name}
          </h4>
          {place.tagline && (
            <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
              {place.tagline}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
          <div className="flex items-center gap-1 text-[11px] text-neutral-400 truncate max-w-[180px]">
            <MapPin className="w-3 h-3 shrink-0 text-neutral-500" />
            <span className="truncate">{place.address}</span>
          </div>

          {onAdd && (
            <Button
              size="xs"
              variant={isAdded ? 'outline' : 'primary'}
              leftIcon={<Plus className="w-3 h-3" />}
              onClick={() => onAdd(place)}
            >
              {isAdded ? 'Added' : 'Add to Day'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
