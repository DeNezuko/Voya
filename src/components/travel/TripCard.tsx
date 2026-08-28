import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, MapPin, ArrowRight, DollarSign } from 'lucide-react';
import { Trip } from '../../types';
import { Badge } from '../ui/Badge';

export interface TripCardProps {
  trip: Trip;
  onClick?: () => void;
  id?: string;
}

export const TripCard: React.FC<TripCardProps> = ({
  trip,
  onClick,
  id
}) => {
  const getStatusBadge = (status: Trip['status']) => {
    switch (status) {
      case 'upcoming':
        return <Badge variant="emerald" size="xs">Upcoming</Badge>;
      case 'planning':
        return <Badge variant="accent" size="xs">Planning</Badge>;
      case 'ongoing':
        return <Badge variant="blue" size="xs">In Progress</Badge>;
      case 'completed':
        return <Badge variant="default" size="xs">Completed</Badge>;
    }
  };

  const percentSpent = trip.budgetTotalUSD > 0
    ? Math.min(100, Math.round((trip.budgetSpentUSD / trip.budgetTotalUSD) * 100))
    : 0;

  return (
    <motion.div
      id={id}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="group relative cursor-pointer flex flex-col md:flex-row rounded-2xl bg-[#141822] border border-white/[0.08] hover:border-white/[0.18] overflow-hidden shadow-lg shadow-black/40 transition-all"
    >
      {/* Cover Image Preview */}
      <div className="relative w-full md:w-56 h-48 md:h-auto overflow-hidden shrink-0 bg-[#1A1F2C]">
        <img
          src={trip.coverImage}
          alt={trip.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 to-transparent" />
        
        <div className="absolute top-3 left-3">
          {getStatusBadge(trip.status)}
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-semibold drop-shadow">
          <MapPin className="w-3.5 h-3.5 text-[#E07A5F]" />
          <span>{trip.destinationName}, {trip.country}</span>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg md:text-xl font-semibold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
              {trip.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs text-neutral-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-neutral-500" />
              <span>{trip.startDate} — {trip.endDate} ({trip.durationDays} days)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-neutral-500" />
              <span>{trip.travelerCount} {trip.travelerCount === 1 ? 'Traveler' : 'Travelers'}</span>
            </div>
          </div>
        </div>

        {/* Budget Progress & Collaborators */}
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <div className="flex justify-between items-center text-xs">
            <span className="text-neutral-400">
              Budget: <span className="text-white font-medium">${trip.budgetSpentUSD.toLocaleString()}</span> / ${trip.budgetTotalUSD.toLocaleString()}
            </span>
            <span className="text-neutral-500 font-mono text-[11px]">{percentSpent}% allocated</span>
          </div>

          {/* Mini progress bar */}
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${percentSpent > 90 ? 'bg-rose-400' : 'bg-[#E07A5F]'}`}
              style={{ width: `${percentSpent}%` }}
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center -space-x-2">
            {trip.collaborators?.map((collab) => (
              <img
                key={collab.id}
                src={collab.avatar}
                alt={collab.name}
                title={collab.name}
                className="w-6 h-6 rounded-full border-2 border-[#141822] object-cover"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
            <span>Open Itinerary</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
