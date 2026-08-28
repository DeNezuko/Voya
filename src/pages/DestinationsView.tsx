import React, { useState, useEffect } from 'react';
import { Compass, Search, Filter, Sparkles } from 'lucide-react';
import { Destination } from '../types';
import { destinationService } from '../services/destinationService';
import { DestinationCard } from '../components/travel/DestinationCard';
import { DestinationCardSkeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { Badge } from '../components/ui/Badge';

export interface DestinationsViewProps {
  onNavigate: (path: string) => void;
  id?: string;
}

export const DestinationsView: React.FC<DestinationsViewProps> = ({
  onNavigate,
  id
}) => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    destinationService.getDestinations().then((res) => {
      setDestinations(res);
      setIsLoading(false);
    });
  }, []);

  const regions = ['All', 'Asia', 'Europe', 'Americas', 'Oceania', 'Africa'];

  const filtered = destinations
    .filter((d) => selectedRegion === 'All' || d.region.toLowerCase().includes(selectedRegion.toLowerCase()) || d.country.toLowerCase().includes(selectedRegion.toLowerCase()))
    .filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    );

  return (
    <div id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 pb-24">
      <div className="border-b border-white/[0.08] pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
          <Compass className="w-3.5 h-3.5" />
          <span>Curated Sanctuary Portfolio</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
          Explore All Destinations
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
          Browse our worldwide portfolio of extraordinary cities, serene archipelagos, and alpine sanctuaries.
        </p>

        {/* Controls: Search and Region Filter Pills */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by city, country, or interest (e.g. temples, dining)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#171C26] text-white text-xs rounded-xl pl-10 pr-4 py-2.5 border border-white/10 focus:border-[#E07A5F] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                  selectedRegion === region
                    ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F] shadow-sm'
                    : 'bg-[#151922] text-neutral-300 border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-neutral-500 font-mono">
          <span>{filtered.length} {filtered.length === 1 ? 'destination' : 'destinations'} found</span>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DestinationCardSkeleton />
          <DestinationCardSkeleton />
          <DestinationCardSkeleton />
          <DestinationCardSkeleton />
          <DestinationCardSkeleton />
          <DestinationCardSkeleton />
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onClick={() => onNavigate(`/destinations/${dest.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No destinations match your criteria"
          description="Try adjusting your search query or selecting a different region filter."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearch('');
            setSelectedRegion('All');
          }}
        />
      )}
    </div>
  );
};
