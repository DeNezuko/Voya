import React, { useState, useEffect } from 'react';
import { Destination } from '../types';
import { destinationService } from '../services/destinationService';
import { LandingHero } from '../components/travel/landing/LandingHero';
import { PopularDestinationsSection } from '../components/travel/landing/PopularDestinationsSection';
import { TravelPreferencesSection } from '../components/travel/landing/TravelPreferencesSection';
import { AIItineraryPreviewSection } from '../components/travel/landing/AIItineraryPreviewSection';
import { TripPlanningShowcaseSection } from '../components/travel/landing/TripPlanningShowcaseSection';
import { DiscoverExperiencesSection } from '../components/travel/landing/DiscoverExperiencesSection';
import { MapPlanningShowcaseSection } from '../components/travel/landing/MapPlanningShowcaseSection';
import { BudgetIntelligenceSection } from '../components/travel/landing/BudgetIntelligenceSection';
import { TravelInspirationSection } from '../components/travel/landing/TravelInspirationSection';
import { FinalCTASection } from '../components/travel/landing/FinalCTASection';
import { Footer } from '../components/layout/Footer';
import { DestinationQuickModal } from '../components/travel/discover/DestinationQuickModal';

export interface HomeViewProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  id?: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenSearch,
  id
}) => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [quickViewDest, setQuickViewDest] = useState<Destination | null>(null);

  useEffect(() => {
    destinationService.getDestinations().then(setDestinations);
  }, []);

  const handlePlanTrip = (params: { destination: string; days: number; travelers: number; style: string }) => {
    // Navigate to planner with query params for smooth handoff
    const matched = destinations.find(
      (d) => d.name.toLowerCase().includes(params.destination.toLowerCase()) || d.id.toLowerCase().includes(params.destination.toLowerCase())
    );
    const destId = matched ? matched.id : 'kyoto';
    onNavigate(`/planner?dest=${destId}`);
  };

  const handleApplyPreferences = (prefs: { vibe: string; pacing: string; companion: string; tier: string }) => {
    // Handle preferences
  };

  return (
    <div id={id} className="min-h-screen flex flex-col bg-[#0D1017] text-[#E5E7EB] selection:bg-[#E07A5F]/20 selection:text-[#FFF5F2] overflow-x-hidden">
      {/* 1. Full-Screen Cinematic Hero */}
      <LandingHero
        onNavigate={onNavigate}
        onPlanTrip={handlePlanTrip}
      />

      {/* 2. Popular Destinations Showcase */}
      <PopularDestinationsSection
        destinations={destinations}
        onNavigate={onNavigate}
        onSelectDestination={(dest) => setQuickViewDest(dest)}
      />

      {/* 3. "Tell Us What You Love" Travel Preferences */}
      <TravelPreferencesSection
        onNavigate={onNavigate}
        onApplyPreferences={handleApplyPreferences}
      />

      {/* 4. AI Itinerary Preview */}
      <AIItineraryPreviewSection
        onNavigate={onNavigate}
      />

      {/* 5. Interactive Trip Planning Showcase */}
      <TripPlanningShowcaseSection
        onNavigate={onNavigate}
      />

      {/* 6. Discover Experiences */}
      <DiscoverExperiencesSection
        onNavigate={onNavigate}
      />

      {/* 7. Map-Based Planning Showcase */}
      <MapPlanningShowcaseSection
        onNavigate={onNavigate}
      />

      {/* 8. Budget Intelligence */}
      <BudgetIntelligenceSection
        onNavigate={onNavigate}
      />

      {/* 9. Travel Inspiration */}
      <TravelInspirationSection
        onNavigate={onNavigate}
      />

      {/* 10. Final Conversion CTA */}
      <FinalCTASection
        onNavigate={onNavigate}
        onPlanTrip={handlePlanTrip}
      />

      {/* 11. Premium Editorial Footer */}
      <Footer
        onNavigate={onNavigate}
      />

      {/* Destination Quick View Inspection Modal */}
      <DestinationQuickModal
        destination={quickViewDest}
        isOpen={Boolean(quickViewDest)}
        onClose={() => setQuickViewDest(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
