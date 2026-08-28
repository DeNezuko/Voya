import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ToastProvider } from './components/ui/ToastContext';
import { Navbar } from './components/layout/Navbar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { GlobalSearchModal } from './components/travel/GlobalSearchModal';

// Pages
import { HomeView } from './pages/HomeView';
import { DiscoverView } from './pages/DiscoverView';
import { DestinationsView } from './pages/DestinationsView';
import { DestinationDetailView } from './pages/DestinationDetailView';
import { PlannerView } from './pages/PlannerView';
import { TripsView } from './pages/TripsView';
import { TripDetailView } from './pages/TripDetailView';
import { SavedView } from './pages/SavedView';
import { ProfileView } from './pages/ProfileView';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync with browser popstate
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Navigation handler
  const handleNavigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Resolver
  const renderCurrentRoute = () => {
    // 1. Home /
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomeView
          onNavigate={handleNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
      );
    }

    // 2. Discover /discover
    if (currentPath.startsWith('/discover')) {
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q') || '';
      return (
        <DiscoverView
          onNavigate={handleNavigate}
          initialQuery={query}
        />
      );
    }

    // 3. Destination Detail /destinations/:id
    if (currentPath.startsWith('/destinations/')) {
      const parts = currentPath.split('/');
      const destinationId = parts[2] || 'kyoto';
      return (
        <DestinationDetailView
          destinationId={destinationId}
          onNavigate={handleNavigate}
        />
      );
    }

    // 4. Destinations /destinations
    if (currentPath === '/destinations') {
      return (
        <DestinationsView
          onNavigate={handleNavigate}
        />
      );
    }

    // 5. Planner /planner, /planner/preferences, /planner/results
    if (currentPath.startsWith('/planner')) {
      const urlParams = new URLSearchParams(window.location.search);
      const dest = urlParams.get('dest') || undefined;
      return (
        <PlannerView
          onNavigate={handleNavigate}
          initialDestinationId={dest}
        />
      );
    }

    // 6. Trip Detail /trips/:id, /trips/:id/itinerary, /trips/:id/map, /trips/:id/budget
    if (currentPath.startsWith('/trips/')) {
      const parts = currentPath.split('/');
      const tripId = parts[2];
      const subTab = (parts[3] as 'itinerary' | 'map' | 'budget') || 'itinerary';
      return (
        <TripDetailView
          tripId={tripId}
          initialTab={subTab}
          onNavigate={handleNavigate}
        />
      );
    }

    // 7. Trips /trips
    if (currentPath === '/trips') {
      return (
        <TripsView
          onNavigate={handleNavigate}
        />
      );
    }

    // 8. Saved /saved
    if (currentPath.startsWith('/saved')) {
      return (
        <SavedView
          onNavigate={handleNavigate}
        />
      );
    }

    // 9. Profile /profile
    if (currentPath.startsWith('/profile')) {
      return (
        <ProfileView
          onNavigate={handleNavigate}
        />
      );
    }

    // Default Fallback
    return (
      <HomeView
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
    );
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#0D0F12] text-[#E5E7EB] flex flex-col font-sans selection:bg-[#E07A5F]/20 selection:text-[#FFF5F2]">
        {/* Top Navbar */}
        <Navbar
          currentPath={currentPath}
          onNavigate={handleNavigate}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Dynamic Route View */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {renderCurrentRoute()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Search Palette Modal (Cmd+K) */}
        <GlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onNavigate={handleNavigate}
        />

        {/* Mobile Bottom Navigation Bar */}
        <MobileBottomNav
          currentPath={currentPath}
          onNavigate={handleNavigate}
        />
      </div>
    </ToastProvider>
  );
}
