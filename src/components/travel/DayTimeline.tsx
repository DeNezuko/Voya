import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Navigation, Plus, MapPin, CheckCircle, HelpCircle, AlertCircle, Trash2, ChevronDown, ChevronUp, Footprints } from 'lucide-react';
import { TripDay, ItineraryItem, Place } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface DayTimelineProps {
  days: TripDay[];
  activeDayNumber: number;
  onSelectDay: (dayNumber: number) => void;
  onAddItem?: (dayNumber: number) => void;
  onDeleteItem?: (dayNumber: number, itemId: string) => void;
  id?: string;
}

export const DayTimeline: React.FC<DayTimelineProps> = ({
  days,
  activeDayNumber,
  onSelectDay,
  onAddItem,
  onDeleteItem,
  id
}) => {
  const currentDay = days.find((d) => d.dayNumber === activeDayNumber) || days[0];

  const getBookingBadge = (status?: ItineraryItem['bookingStatus']) => {
    switch (status) {
      case 'booked':
        return <Badge variant="emerald" size="xs" icon={<CheckCircle className="w-2.5 h-2.5" />}>Booked</Badge>;
      case 'needed':
        return <Badge variant="amber" size="xs" icon={<AlertCircle className="w-2.5 h-2.5" />}>Booking Needed</Badge>;
      case 'optional':
        return <Badge variant="default" size="xs" icon={<HelpCircle className="w-2.5 h-2.5" />}>Flexible</Badge>;
      default:
        return null;
    }
  };

  if (!currentDay) {
    return (
      <div className="p-8 text-center border border-white/10 rounded-2xl bg-[#141822]">
        <p className="text-neutral-400 text-sm">No itinerary days created yet.</p>
      </div>
    );
  }

  return (
    <div id={id} className="flex flex-col gap-6">
      {/* Day Selector Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {days.map((day) => {
          const isActive = day.dayNumber === activeDayNumber;
          return (
            <button
              key={day.dayNumber}
              onClick={() => onSelectDay(day.dayNumber)}
              className={`
                px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 border
                ${isActive
                  ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F] shadow-lg shadow-[#E07A5F]/20'
                  : 'bg-[#151922] text-neutral-300 border-white/10 hover:border-white/20 hover:text-white'
                }
              `}
            >
              <span>Day {day.dayNumber}</span>
              {day.date && (
                <span className={`text-[10px] opacity-75 font-mono`}>
                  {day.date.slice(5)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Day Header Banner */}
      <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E07A5F]">Day {currentDay.dayNumber}</span>
            {currentDay.date && <span className="text-xs text-neutral-500">• {currentDay.date}</span>}
          </div>
          <h3 className="text-xl font-semibold text-white mt-1">{currentDay.title}</h3>
          {currentDay.description && (
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed max-w-2xl">{currentDay.description}</p>
          )}
        </div>

        {onAddItem && (
          <Button
            size="sm"
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => onAddItem(currentDay.dayNumber)}
            className="shrink-0"
          >
            Add Stop
          </Button>
        )}
      </div>

      {/* Items Timeline Sequence */}
      <div className="relative pl-6 sm:pl-8 flex flex-col gap-6 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-white/10">
        {currentDay.items && currentDay.items.length > 0 ? (
          currentDay.items.map((item, index) => (
            <div key={item.id} className="relative group">
              {/* Order Node Dot */}
              <div className="absolute -left-6 sm:-left-8 top-4 w-6 h-6 rounded-full bg-[#1A1F2C] border-2 border-[#E07A5F] text-[#E07A5F] text-xs font-bold flex items-center justify-center -translate-x-1/2 shadow-md">
                {item.order || index + 1}
              </div>

              {/* Item Card */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="p-5 rounded-2xl bg-[#151922] border border-white/[0.08] group-hover:border-white/[0.16] transition-all shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1">
                  <img
                    src={item.place.image}
                    alt={item.place.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {item.startTime && (
                        <div className="flex items-center gap-1 text-xs font-mono text-[#F4A261]">
                          <Clock className="w-3 h-3" />
                          <span>{item.startTime} {item.endTime ? `– ${item.endTime}` : ''}</span>
                        </div>
                      )}
                      {getBookingBadge(item.bookingStatus)}
                    </div>

                    <h4 className="text-base font-semibold text-white group-hover:text-[#F4A261] transition-colors truncate">
                      {item.place.name}
                    </h4>

                    <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5 truncate">
                      <MapPin className="w-3 h-3 text-neutral-500 shrink-0" />
                      <span className="truncate">{item.place.address}</span>
                    </p>

                    {item.notes && (
                      <p className="text-xs text-neutral-300 mt-2 p-2 rounded-lg bg-black/30 border border-white/[0.05] italic">
                        {item.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right side cost & actions */}
                <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-white/[0.06] gap-2">
                  {item.estimatedCostUSD !== undefined && (
                    <div className="text-right">
                      <span className="text-xs text-neutral-500 font-mono">Est. Cost</span>
                      <div className="text-sm font-semibold text-white">
                        {item.estimatedCostUSD === 0 ? 'Free' : `$${item.estimatedCostUSD}`}
                      </div>
                    </div>
                  )}

                  {onDeleteItem && (
                    <button
                      onClick={() => onDeleteItem(currentDay.dayNumber, item.id)}
                      className="p-1.5 text-neutral-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                      title="Remove from itinerary"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>

              {/* Transit connector badge if not last item */}
              {index < currentDay.items.length - 1 && item.travelTimeToNextMinutes && (
                <div className="my-2 ml-4 flex items-center gap-2 text-[11px] text-neutral-400 font-mono">
                  <Footprints className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>~{item.travelTimeToNextMinutes} min {item.transportModeToNext || 'transit'} to next stop</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center border border-dashed border-white/10 rounded-2xl bg-[#121620]/40">
            <p className="text-neutral-400 text-xs mb-3">No activities scheduled for this day yet.</p>
            {onAddItem && (
              <Button
                size="xs"
                variant="outline"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={() => onAddItem(currentDay.dayNumber)}
              >
                Add First Stop
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
