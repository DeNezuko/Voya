import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  Bookmark,
  Calendar,
  DollarSign,
  Compass,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Destination } from '../../../types';
import { savedService } from '../../../services/savedService';
import { useToast } from '../../ui/ToastContext';
import { Button } from '../../ui/Button';

export interface DestinationQuickModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const DestinationQuickModal: React.FC<DestinationQuickModalProps> = ({
  destination,
  isOpen,
  onClose,
  onNavigate
}) => {
  const [isSaved, setIsSaved] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const { success, info } = useToast();

  useEffect(() => {
    if (destination) {
      savedService.isSaved(destination.id).then(setIsSaved);
      setActiveImageIdx(0);
    }
  }, [destination]);

  if (!isOpen || !destination) return null;

  const allImages = [destination.coverImage, ...(destination.galleryImages || [])];

  const handleBookmark = async () => {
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
      success(`Saved ${destination.name}`, 'Added to your dream destinations wishlist.');
    } else {
      info(`Removed ${destination.name}`, 'Removed from saved wishlist.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl rounded-3xl bg-[#141924] border border-white/15 overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 border border-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Content - Scrollable */}
          <div className="overflow-y-auto flex-1 p-0 custom-scrollbar">
            {/* Gallery Top */}
            <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#181E2B]">
              <img
                src={allImages[activeImageIdx] || destination.coverImage}
                alt={destination.name}
                className="w-full h-full object-cover transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141924] via-transparent to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E07A5F] text-[#0D1017] text-xs font-bold shadow-md">
                  {destination.region}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-semibold">
                  {destination.country}
                </span>
              </div>

              {/* Image Thumbnails Selector */}
              {allImages.length > 1 && (
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImageIdx === idx ? 'border-[#E07A5F] scale-105 shadow-md' : 'border-white/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#F4A261] font-semibold">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold text-white">{destination.rating.toFixed(2)}</span>
                    <span className="text-neutral-400">({destination.reviewCount} reviews)</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-white mt-1">
                    {destination.name}
                  </h2>
                  <p className="text-xs text-neutral-300 mt-1 font-medium italic">
                    {destination.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleBookmark}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                      isSaved
                        ? 'bg-[#E07A5F] text-[#0D1017] border-[#E07A5F]'
                        : 'bg-white/[0.05] text-white border-white/15 hover:bg-white/10'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'Saved to Wishlist' : 'Save'}</span>
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {destination.description}
              </p>

              {/* Key Metrics Bento */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-xs">
                <div>
                  <div className="text-neutral-400 text-[11px]">Best Time</div>
                  <div className="text-white font-semibold mt-0.5">{destination.bestTimeToVisit.split('&')[0]}</div>
                </div>
                <div>
                  <div className="text-neutral-400 text-[11px]">Daily Budget</div>
                  <div className="text-white font-semibold font-mono mt-0.5">${destination.averageDailyBudgetUSD}/day</div>
                </div>
                <div>
                  <div className="text-neutral-400 text-[11px]">Currency</div>
                  <div className="text-white font-semibold mt-0.5">{destination.currency.code} ({destination.currency.symbol})</div>
                </div>
                <div>
                  <div className="text-neutral-400 text-[11px]">Language</div>
                  <div className="text-white font-semibold mt-0.5">{destination.language}</div>
                </div>
              </div>

              {/* Highlights */}
              {destination.highlights && destination.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                    Curated Highlights
                  </h4>
                  <div className="space-y-2">
                    {destination.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E07A5F] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="p-4 sm:p-6 border-t border-white/[0.08] bg-[#10141D] flex items-center justify-between gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Close
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => {
                  onClose();
                  onNavigate(`/destinations/${destination.id}`);
                }}
              >
                Open Full Destination Guide
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
