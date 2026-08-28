import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Destination, Place } from '../types';
import { destinationService } from '../services/destinationService';
import { savedService } from '../services/savedService';
import { useToast } from '../components/ui/ToastContext';
import { DestinationHeroSkeleton } from '../components/ui/Skeleton';
import { Footer } from '../components/layout/Footer';

// Destination Page Sections
import { DestinationHero } from '../components/travel/destination/DestinationHero';
import { DestinationIntelligenceSection } from '../components/travel/destination/DestinationIntelligenceSection';
import { DestinationThingsToDoSection } from '../components/travel/destination/DestinationThingsToDoSection';
import { DestinationWhereToStaySection } from '../components/travel/destination/DestinationWhereToStaySection';
import { DestinationFoodSection } from '../components/travel/destination/DestinationFoodSection';
import { DestinationSampleItinerarySection } from '../components/travel/destination/DestinationSampleItinerarySection';
import { DestinationMapSection } from '../components/travel/destination/DestinationMapSection';
import { DestinationAskVoyaSection } from '../components/travel/destination/DestinationAskVoyaSection';

export interface DestinationDetailViewProps {
  destinationId: string;
  onNavigate: (path: string) => void;
  id?: string;
}

export const DestinationDetailView: React.FC<DestinationDetailViewProps> = ({
  destinationId,
  onNavigate,
  id
}) => {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('intelligence');
  const { success, info } = useToast();

  useEffect(() => {
    setIsLoading(true);
    destinationService.getDestinationById(destinationId).then((dest) => {
      if (dest) {
        setDestination(dest);
        savedService.isSaved(dest.id).then(setIsSaved);
      } else {
        // Fallback to kyoto if id not found
        destinationService.getDestinationById('kyoto').then((fallback) => {
          setDestination(fallback);
          if (fallback) savedService.isSaved(fallback.id).then(setIsSaved);
        });
      }
      setIsLoading(false);
    });
  }, [destinationId]);

  // Section Observer for smooth highlight
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = [
        'intelligence',
        'things-to-do',
        'where-to-stay',
        'food',
        'sample-itinerary',
        'map',
        'ask-voya'
      ];

      for (const sId of sectionIds) {
        const el = document.getElementById(sId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleToggleBookmark = async () => {
    if (!destination) return;
    const saved = await savedService.toggleSave({
      type: 'destination',
      itemId: destination.id,
      title: destination.name,
      subtitle: `${destination.country} • ${destination.tagline}`,
      image: destination.coverImage,
      rating: destination.rating,
      tags: destination.tags
    });
    setIsSaved(saved);
    if (saved) {
      success(`Saved ${destination.name}`, 'Saved to your destination wishlist.');
    } else {
      info(`Removed ${destination.name}`, 'Removed from saved wishlist.');
    }
  };

  const handlePlanTrip = () => {
    if (!destination) return;
    onNavigate(`/planner?dest=${destination.id}`);
  };

  const handlePlanTripWithPrompt = (prompt: string) => {
    if (!destination) return;
    onNavigate(`/planner?dest=${destination.id}&prompt=${encodeURIComponent(prompt)}`);
  };

  const handleAddToPlanner = (place: Place) => {
    if (!destination) return;
    success(`Added to Itinerary`, `${place.name} was staged for your ${destination.name} trip plan.`);
    onNavigate(`/planner?dest=${destination.id}`);
  };

  if (isLoading || !destination) {
    return (
      <div className="min-h-screen bg-[#0D1017] text-neutral-100 flex flex-col">
        <DestinationHeroSkeleton />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-44 rounded-2xl bg-[#141822] border border-white/[0.06]" />
            <div className="h-44 rounded-2xl bg-[#141822] border border-white/[0.06]" />
            <div className="h-44 rounded-2xl bg-[#141822] border border-white/[0.06]" />
          </div>
          <div className="h-80 rounded-3xl bg-[#141822] border border-white/[0.06]" />
        </div>
      </div>
    );
  }

  return (
    <div id={id} className="min-h-screen bg-[#0D1017] text-neutral-100 flex flex-col selection:bg-[#E07A5F]/30 selection:text-white">
      {/* 1. Cinematic Editorial Hero & Sub-Navigation */}
      <DestinationHero
        destination={destination}
        isSaved={isSaved}
        onToggleSave={handleToggleBookmark}
        onPlanTrip={handlePlanTrip}
        onBack={() => onNavigate('/destinations')}
        onNavigateSection={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* Main Content Body */}
      <main className="flex-1 flex flex-col space-y-4">
        {/* 2. Destination Intelligence (Overview, Weather, Cost, Duration, Transit, Safety, Neighborhoods, Culture) */}
        <DestinationIntelligenceSection
          destination={destination}
          onPlanTrip={handlePlanTrip}
          id="intelligence"
        />

        {/* 3. Things to Do (Editorial Categorized Experiences) */}
        <DestinationThingsToDoSection
          destination={destination}
          onAddToPlanner={handleAddToPlanner}
          id="things-to-do"
        />

        {/* 4. Where to Stay (Curated Stays & Retreats) */}
        <DestinationWhereToStaySection
          destination={destination}
          onPlanTrip={handlePlanTrip}
          id="where-to-stay"
        />

        {/* 5. Food & Dining (Local Dishes & Celebrated Tables) */}
        <DestinationFoodSection
          destination={destination}
          onPlanTrip={handlePlanTrip}
          id="food"
        />

        {/* 6. Sample Itinerary (3-Day Preview with CTA "Build my itinerary") */}
        <DestinationSampleItinerarySection
          destination={destination}
          onBuildItinerary={handlePlanTrip}
          id="sample-itinerary"
        />

        {/* 7. Interactive Map Section */}
        <DestinationMapSection
          destination={destination}
          onAddToPlanner={handleAddToPlanner}
          id="map"
        />

        {/* 8. Ask Voya AI Section */}
        <DestinationAskVoyaSection
          destination={destination}
          onPlanTripWithPrompt={handlePlanTripWithPrompt}
          id="ask-voya"
        />
      </main>

      {/* Global Brand Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
