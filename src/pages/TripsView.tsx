import React, { useState, useEffect } from 'react';
import { Map, Plus, Sparkles, Search, Calendar, Users, ArrowRight } from 'lucide-react';
import { Trip } from '../types';
import { tripService } from '../services/tripService';
import { TripCard } from '../components/travel/TripCard';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { TripCardSkeleton } from '../components/ui/Skeleton';

export interface TripsViewProps {
  onNavigate: (path: string) => void;
  id?: string;
}

export const TripsView: React.FC<TripsViewProps> = ({
  onNavigate,
  id
}) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    tripService.getAllTrips().then((res) => {
      setTrips(res);
      setIsLoading(false);
    });
  }, []);

  const tabs = [
    { id: 'all', label: 'All Trips', badge: trips.length },
    { id: 'upcoming', label: 'Upcoming', badge: trips.filter((t) => t.status === 'upcoming').length },
    { id: 'planning', label: 'In Planning', badge: trips.filter((t) => t.status === 'planning').length },
    { id: 'completed', label: 'Past Voyages', badge: trips.filter((t) => t.status === 'completed').length }
  ];

  const filteredTrips = trips
    .filter((t) => activeFilter === 'all' || t.status === activeFilter)
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.destinationName.toLowerCase().includes(search.toLowerCase()) ||
      t.country.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 pb-24">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Map className="w-3.5 h-3.5" />
            <span>Trip Command Center</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
            Your Travel Workspace
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
            Access active travel itineraries, custom route maps, expenses, and collaborated notes.
          </p>
        </div>

        <Button
          size="md"
          variant="accent"
          leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
          onClick={() => onNavigate('/planner')}
        >
          Plan New Journey
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Tabs
          tabs={tabs}
          activeTab={activeFilter}
          onChange={setActiveFilter}
          variant="segmented"
        />

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search trips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#171C26] text-white text-xs rounded-xl pl-10 pr-4 py-2.5 border border-white/10 focus:border-[#E07A5F] focus:outline-none"
          />
        </div>
      </div>

      {/* Trips Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TripCardSkeleton />
          <TripCardSkeleton />
          <TripCardSkeleton />
          <TripCardSkeleton />
        </div>
      ) : filteredTrips.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onClick={() => onNavigate(`/trips/${trip.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No journeys found"
          description={search ? "No trips matched your search filter." : "You don't have any trips in this view yet. Launch the planner to generate one."}
          actionLabel="Generate Trip with AI"
          onAction={() => onNavigate('/planner')}
        />
      )}
    </div>
  );
};
