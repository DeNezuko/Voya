import React from 'react';
import { Compass, Map, Sparkles, Bookmark, User } from 'lucide-react';

export interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  id?: string;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPath,
  onNavigate,
  id
}) => {
  const items = [
    { label: 'Discover', path: '/discover', icon: <Compass className="w-5 h-5" /> },
    { label: 'Trips', path: '/trips', icon: <Map className="w-5 h-5" /> },
    { label: 'Planner', path: '/planner', icon: <Sparkles className="w-5 h-5" />, isHighlight: true },
    { label: 'Saved', path: '/saved', icon: <Bookmark className="w-5 h-5" /> },
    { label: 'Profile', path: '/profile', icon: <User className="w-5 h-5" /> }
  ];

  const isActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <div
      id={id}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D1017]/95 backdrop-blur-2xl border-t border-white/10 px-3 py-2 flex items-center justify-around shadow-2xl"
    >
      {items.map((item) => {
        const active = isActive(item.path);

        if (item.isHighlight) {
          return (
            <button
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className="flex flex-col items-center justify-center -mt-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E07A5F] to-[#F2CC8F] p-[1px] shadow-lg shadow-[#E07A5F]/40 flex items-center justify-center">
                <div className="w-full h-full bg-[#0F1115] rounded-[15px] flex items-center justify-center text-[#F4A261]">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <span className="text-[10px] font-semibold text-[#F4A261] mt-1">Planner</span>
            </button>
          );
        }

        return (
          <button
            key={item.path}
            onClick={() => onNavigate(item.path)}
            className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
              active ? 'text-[#E07A5F]' : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium mt-1">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
