import { Destination } from '../types';
import { MOCK_DESTINATIONS } from '../data/mockDestinations';
import { enrichDestination } from './destinationEnrichment';

export interface DestinationFilters {
  search?: string;
  category?: string;
  region?: string;
  vibe?: string;
  maxBudget?: number;
  tags?: string[];
}

export interface PlaceWithDestination {
  place: import('../types').Place;
  destinationId: string;
  destinationName: string;
  destinationCountry: string;
}

class DestinationService {
  private destinations: Destination[] = [...MOCK_DESTINATIONS];

  async getDestinations(filters?: DestinationFilters): Promise<Destination[]> {
    // Simulate slight asynchronous resolution
    await new Promise((resolve) => setTimeout(resolve, 60));

    let results = [...this.destinations];

    if (!filters) return results;

    if (filters.search) {
      const q = filters.search.toLowerCase().trim();
      results = results.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.tagline.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)) ||
          d.vibes.some((v) => v.toLowerCase().includes(q)) ||
          d.highlights.some((h) => h.toLowerCase().includes(q)) ||
          d.popularSpots.some((s) => s.name.toLowerCase().includes(q) || s.tags.some((st) => st.toLowerCase().includes(q)))
      );
    }

    if (filters.category && filters.category !== 'all' && filters.category !== 'Trending') {
      const cat = filters.category.toLowerCase();
      results = results.filter((d) => {
        const matchesTag = d.tags.some((t) => t.toLowerCase().includes(cat) || cat.includes(t.toLowerCase()));
        const matchesVibe = d.vibes.some((v) => v.toLowerCase().includes(cat) || cat.includes(v.toLowerCase()));
        const matchesName = d.name.toLowerCase().includes(cat) || d.country.toLowerCase().includes(cat);
        const matchesHighlights = d.highlights.some((h) => h.toLowerCase().includes(cat));
        return matchesTag || matchesVibe || matchesName || matchesHighlights;
      });
    }

    if (filters.region && filters.region !== 'all') {
      results = results.filter((d) => d.region.toLowerCase() === filters.region?.toLowerCase());
    }

    if (filters.vibe && filters.vibe !== 'all') {
      results = results.filter((d) => d.vibes.some((v) => v.toLowerCase() === filters.vibe?.toLowerCase()));
    }

    if (filters.maxBudget) {
      results = results.filter((d) => d.averageDailyBudgetUSD <= (filters.maxBudget || 1000));
    }

    if (filters.tags && filters.tags.length > 0) {
      results = results.filter((d) => filters.tags?.some((t) => d.tags.includes(t)));
    }

    return results;
  }

  async getDestinationById(id: string): Promise<Destination | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    const dest = this.destinations.find((d) => d.id === id);
    return dest ? enrichDestination(dest) : null;
  }

  async getFeaturedDestinations(): Promise<Destination[]> {
    await new Promise((resolve) => setTimeout(resolve, 30));
    return this.destinations.slice(0, 4).map(enrichDestination);
  }

  async getTrendingDestinations(): Promise<{ destination: Destination; momentum: string; highlightReason: string }[]> {
    await new Promise((resolve) => setTimeout(resolve, 30));
    return [
      {
        destination: this.destinations.find((d) => d.id === 'kyoto') || this.destinations[0],
        momentum: '+34% this month',
        highlightReason: 'Peak spring cherry blossom forecast & ancient tea season'
      },
      {
        destination: this.destinations.find((d) => d.id === 'amalfi') || this.destinations[1],
        momentum: '+28% this week',
        highlightReason: 'Early Mediterranean sunshine & uncrowded Positano terraces'
      },
      {
        destination: this.destinations.find((d) => d.id === 'queenstown') || this.destinations[0],
        momentum: '+42% searches',
        highlightReason: 'Southern Alps clear skies & Fiordland helicopter season'
      },
      {
        destination: this.destinations.find((d) => d.id === 'lake-como') || this.destinations[2],
        momentum: '+19% wishlist saves',
        highlightReason: 'Villa gardens blooming & private wooden boat launches'
      },
      {
        destination: this.destinations.find((d) => d.id === 'lofoten') || this.destinations[3],
        momentum: '+51% trending',
        highlightReason: 'Reinebringen panoramic staircase & Arctic midnight light'
      },
      {
        destination: this.destinations.find((d) => d.id === 'san-sebastian') || this.destinations[0],
        momentum: '+23% bookings',
        highlightReason: 'Michelin culinary week & La Concha turquoise waters'
      }
    ];
  }

  async getAllPlaces(): Promise<PlaceWithDestination[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    const list: PlaceWithDestination[] = [];
    for (const dest of this.destinations) {
      for (const place of dest.popularSpots) {
        list.push({
          place,
          destinationId: dest.id,
          destinationName: dest.name,
          destinationCountry: dest.country
        });
      }
    }
    return list;
  }
}

export const destinationService = new DestinationService();
