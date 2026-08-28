import React, { useState, useEffect } from 'react';
import { Bookmark, Sparkles, Trash2, ArrowRight, Compass, Star } from 'lucide-react';
import { SavedItem } from '../types';
import { savedService } from '../services/savedService';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../components/ui/ToastContext';

export interface SavedViewProps {
  onNavigate: (path: string) => void;
  id?: string;
}

export const SavedView: React.FC<SavedViewProps> = ({
  onNavigate,
  id
}) => {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const { success, info } = useToast();

  const loadSaved = () => {
    savedService.getSavedItems().then(setSavedItems);
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleRemove = async (itemId: string, title: string) => {
    await savedService.toggleSave({
      type: 'destination',
      itemId,
      title,
      subtitle: '',
      image: '',
      tags: []
    });
    info(`Removed ${title}`, 'Item removed from wishlist.');
    loadSaved();
  };

  const tabs = [
    { id: 'all', label: 'All Saved', badge: savedItems.length },
    { id: 'destination', label: 'Destinations', badge: savedItems.filter((i) => i.type === 'destination').length },
    { id: 'place', label: 'Places & Dining', badge: savedItems.filter((i) => i.type === 'place').length }
  ];

  const filteredItems = savedItems.filter((item) => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  return (
    <div id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 pb-24">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E07A5F]">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Wishlists & Collections</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
            Saved Sanctuaries & Spots
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
            Your personal treasury of places, boutique stays, and destinations saved for upcoming journeys.
          </p>
        </div>

        <Button
          size="md"
          variant="accent"
          leftIcon={<Sparkles className="w-4 h-4 text-[#0F1115]" />}
          onClick={() => onNavigate('/planner')}
        >
          Plan Trip with Saved
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="segmented"
      />

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.type === 'destination') {
                  onNavigate(`/destinations/${item.itemId}`);
                }
              }}
              className="group relative rounded-2xl bg-[#141822] border border-white/[0.08] hover:border-white/[0.18] overflow-hidden cursor-pointer shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#1A1F2C]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141822] via-transparent to-black/30" />

                <div className="absolute top-3 left-3">
                  <Badge variant="glass" size="xs">
                    {item.type === 'destination' ? 'Destination' : 'Curated Spot'}
                  </Badge>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(item.itemId, item.title);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white/80 hover:text-rose-400 hover:bg-black/80 transition-colors"
                  title="Remove from saved"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {item.rating && (
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                    <Star className="w-3 h-3 text-[#F4A261] fill-current" />
                    <span>{item.rating}</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-[#F4A261] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500 font-mono">Saved on {item.savedAt}</span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-[#E07A5F] group-hover:translate-x-0.5 transition-transform">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No saved items yet"
          description="Click the bookmark icon on any destination or place to save it to your wishlist."
          actionLabel="Discover Destinations"
          onAction={() => onNavigate('/discover')}
        />
      )}
    </div>
  );
};
