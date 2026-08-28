import React, { useState } from 'react';
import { Compass, Sparkles, Map, Bookmark, User, Search, Bell, Menu, X, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MOCK_USER } from '../../data/mockUser';

export interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  id?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  id
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close notifications on escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Discover', path: '/discover', icon: <Compass className="w-4 h-4" /> },
    { label: 'Destinations', path: '/destinations', icon: <Map className="w-4 h-4" /> },
    { label: 'Trips', path: '/trips', icon: <Map className="w-4 h-4" /> },
    { label: 'Planner', path: '/planner', icon: <Sparkles className="w-4 h-4" />, badge: 'AI' },
    { label: 'Saved', path: '/saved', icon: <Bookmark className="w-4 h-4" /> }
  ];

  const isActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      id={id}
      className="sticky top-0 z-40 w-full bg-[#0D1017]/85 backdrop-blur-xl border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#E07A5F] to-[#F2CC8F] p-[1px] shadow-lg shadow-[#E07A5F]/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0F1115] rounded-[11px] flex items-center justify-center">
                <span className="font-serif text-lg font-bold text-[#F4A261] tracking-wider">V</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight text-white group-hover:text-[#F4A261] transition-colors">
                VOYA
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => onNavigate(link.path)}
                  className={`
                    px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all
                    ${active
                      ? 'bg-white/10 text-white shadow-sm border border-white/10'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }
                  `}
                >
                  {link.icon}
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#E07A5F]/20 text-[#E07A5F] font-mono font-bold">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3">
          {/* Quick Search Bar Trigger */}
          <button
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#161B26] border border-white/10 text-xs text-neutral-400 hover:text-white hover:border-white/20 transition-colors shadow-inner"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search places, trips...</span>
            <kbd className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-neutral-400">
              ⌘K
            </kbd>
          </button>

          {/* AI Planner Direct Button */}
          <Button
            size="sm"
            variant="accent"
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#0F1115]" />}
            onClick={() => onNavigate('/planner')}
            className="hidden lg:inline-flex"
          >
            Create Trip
          </Button>

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E07A5F]" />
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-[#161B26] border border-white/15 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-white">Notifications</span>
                  <Badge variant="accent" size="xs">2 New</Badge>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-white font-medium">Kyoto Fall Leaves Forecast</p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">Peak foliage predicted Oct 15–Nov 10 during your trip dates.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-white font-medium">Amalfi Coast Trip Saved</p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">Marcus Chen added 2 beach clubs to your shared itinerary.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <button
            onClick={() => onNavigate('/profile')}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
          >
            <img
              src={MOCK_USER.avatar}
              alt={MOCK_USER.name}
              className="w-7 h-7 rounded-lg object-cover ring-1 ring-white/20"
              referrerPolicy="no-referrer"
            />
            <span className="hidden xl:inline text-xs font-semibold text-neutral-200">
              {MOCK_USER.name}
            </span>
          </button>

          {/* Mobile menu hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 py-4 border-t border-white/10 bg-[#0F1115] space-y-2">
          <button
            onClick={() => {
              onOpenSearch();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl bg-[#161B26] text-neutral-300 text-xs"
          >
            <Search className="w-4 h-4" />
            <span>Search destinations & trips...</span>
          </button>
          
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  isActive(link.path) ? 'bg-[#E07A5F]/20 text-[#E07A5F] border border-[#E07A5F]/30' : 'bg-[#161B26] text-neutral-300'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
