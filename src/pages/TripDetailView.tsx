import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Users, DollarSign, Map, Clock, Plus, Share2, Sparkles, Check, Trash2, Edit3, Shield, Compass } from 'lucide-react';
import { Trip, TripDay, Place, BudgetItem, ItineraryItem, Destination } from '../types';
import { tripService } from '../services/tripService';
import { destinationService } from '../services/destinationService';
import { DayTimeline } from '../components/travel/DayTimeline';
import { MapViewer } from '../components/travel/MapViewer';
import { BudgetOverview } from '../components/travel/BudgetOverview';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';
import { PlaceCard } from '../components/travel/PlaceCard';
import { TripTimelineSkeleton, Skeleton } from '../components/ui/Skeleton';
import { useToast } from '../components/ui/ToastContext';

export interface TripDetailViewProps {
  tripId: string;
  initialTab?: 'itinerary' | 'map' | 'budget';
  onNavigate: (path: string) => void;
  id?: string;
}

export const TripDetailView: React.FC<TripDetailViewProps> = ({
  tripId,
  initialTab = 'itinerary',
  onNavigate,
  id
}) => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [destination, setDestination] = useState<Destination | null>(null);
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [activeDayNumber, setActiveDayNumber] = useState<number>(1);
  const [isAddStopModalOpen, setIsAddStopModalOpen] = useState(false);
  const [targetDayForAdd, setTargetDayForAdd] = useState<number>(1);
  const { success, error } = useToast();

  useEffect(() => {
    tripService.getTripById(tripId).then(async (t) => {
      if (t) {
        setTrip(t);
        if (t.destinationId) {
          const dest = await destinationService.getDestinationById(t.destinationId);
          setDestination(dest);
        }
      }
    });
  }, [tripId]);

  if (!trip) {
    return (
      <div className="min-h-screen pb-24 flex flex-col gap-8">
        <div className="h-64 sm:h-72 w-full bg-[#121620] animate-pulse flex flex-col justify-end p-6 sm:p-10 space-y-3">
          <Skeleton className="w-24 h-5 rounded-full" />
          <Skeleton className="w-1/2 h-10 rounded-xl" />
          <div className="flex gap-4">
            <Skeleton className="w-36 h-4" />
            <Skeleton className="w-28 h-4" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
          <TripTimelineSkeleton />
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'itinerary', label: 'Itinerary Schedule', icon: <Clock className="w-4 h-4" /> },
    { id: 'map', label: 'Route Cartography', icon: <Map className="w-4 h-4" /> },
    { id: 'budget', label: 'Financial Budget', icon: <DollarSign className="w-4 h-4" />, badge: `$${trip.budgetSpentUSD.toLocaleString()}` }
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onNavigate(`/trips/${tripId}/${tabId}`);
  };

  const handleOpenAddStop = (dayNumber: number) => {
    setTargetDayForAdd(dayNumber);
    setIsAddStopModalOpen(true);
  };

  const handleAddPlaceToItinerary = async (place: Place) => {
    const updated = await tripService.addItineraryItem(trip.id, targetDayForAdd, {
      place,
      startTime: '14:00',
      endTime: '16:00',
      order: 99,
      bookingStatus: 'needed',
      estimatedCostUSD: place.priceLevel * 25
    });

    if (updated) {
      setTrip(updated);
      setIsAddStopModalOpen(false);
      success(`Added ${place.name}`, `Added to Day ${targetDayForAdd} itinerary.`);
    }
  };

  const handleDeleteItineraryItem = async (dayNumber: number, itemId: string) => {
    const day = trip.days.find((d) => d.dayNumber === dayNumber);
    if (!day) return;
    const newItems = day.items.filter((i) => i.id !== itemId);
    const newDays = trip.days.map((d) => d.dayNumber === dayNumber ? { ...d, items: newItems } : d);

    const updated = await tripService.updateTrip(trip.id, { days: newDays });
    if (updated) {
      setTrip(updated);
      success('Item Removed', 'Itinerary timeline updated.');
    }
  };

  const handleAddExpense = async (item: Omit<BudgetItem, 'id'>) => {
    const updated = await tripService.addBudgetItem(trip.id, item);
    if (updated) {
      setTrip(updated);
      success('Expense Logged', `${item.title} ($${item.amountUSD}) added.`);
    }
  };

  const handleDeleteExpense = async (itemId: string) => {
    const updated = await tripService.deleteBudgetItem(trip.id, itemId);
    if (updated) {
      setTrip(updated);
      success('Expense Deleted', 'Trip budget recalculated.');
    }
  };

  // Get active day items for the map view
  const currentDayItems = trip.days.find((d) => d.dayNumber === activeDayNumber)?.items || [];
  const allTripItems = trip.days.flatMap((d) => d.items);

  return (
    <div id={id} className="min-h-screen pb-24 flex flex-col gap-8">
      {/* Editorial Header Banner */}
      <section className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#0F1115]">
        <img
          src={trip.coverImage}
          alt={trip.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/60 to-black/30" />

        {/* Action bar */}
        <div className="absolute top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between z-10">
          <Button
            size="sm"
            variant="glass"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => onNavigate('/trips')}
          >
            All Trips
          </Button>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="glass"
              leftIcon={<Share2 className="w-4 h-4" />}
              onClick={() => success('Share Link Generated', 'Trip read-only invitation copied to clipboard.')}
            >
              Share Trip
            </Button>
          </div>
        </div>

        {/* Title and metadata */}
        <div className="absolute bottom-6 left-4 sm:left-8 right-4 sm:right-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="emerald" size="xs">{trip.status.toUpperCase()}</Badge>
            <Badge variant="glass" size="xs">{trip.travelStyle.toUpperCase()}</Badge>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            {trip.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-neutral-300">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>{trip.startDate} – {trip.endDate} ({trip.durationDays} Days)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>{trip.travelerCount} Travelers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-[#E07A5F]" />
              <span>${trip.budgetSpentUSD.toLocaleString()} of ${trip.budgetTotalUSD.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace with Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        {/* Navigation Tabs Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={handleTabChange}
            variant="segmented"
          />
        </div>

        {/* Tab 1: Itinerary */}
        {activeTab === 'itinerary' && (
          <DayTimeline
            days={trip.days}
            activeDayNumber={activeDayNumber}
            onSelectDay={setActiveDayNumber}
            onAddItem={handleOpenAddStop}
            onDeleteItem={handleDeleteItineraryItem}
          />
        )}

        {/* Tab 2: Map Cartography */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Interactive Route Cartography</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Plotting Day {activeDayNumber} stops and transit polylines.</p>
              </div>

              {/* Day filter selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {trip.days.map((d) => (
                  <button
                    key={d.dayNumber}
                    onClick={() => setActiveDayNumber(d.dayNumber)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border ${
                      activeDayNumber === d.dayNumber
                        ? 'bg-[#E07A5F] text-[#0F1115] border-[#E07A5F]'
                        : 'bg-[#171C26] text-neutral-300 border-white/10'
                    }`}
                  >
                    Day {d.dayNumber}
                  </button>
                ))}
              </div>
            </div>

            <MapViewer
              itineraryItems={currentDayItems.length > 0 ? currentDayItems : allTripItems}
              centerCoordinates={destination?.coordinates || { lat: 35.0116, lng: 135.7681 }}
            />
          </div>
        )}

        {/* Tab 3: Budget Management */}
        {activeTab === 'budget' && (
          <BudgetOverview
            trip={trip}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        )}
      </div>

      {/* Add Spot to Day Modal */}
      <Modal
        isOpen={isAddStopModalOpen}
        onClose={() => setIsAddStopModalOpen(false)}
        title={`Add Stop to Day ${targetDayForAdd}`}
        description="Select from curated destination highlights or search verified spots."
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto custom-scrollbar p-1">
            {(destination?.popularSpots || []).map((spot) => (
              <PlaceCard
                key={spot.id}
                place={spot}
                onAdd={handleAddPlaceToItinerary}
              />
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};
