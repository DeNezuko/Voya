import { UserProfile, SavedItem } from '../types';

export const MOCK_USER: UserProfile = {
  id: 'user-1',
  name: 'Elena Vance',
  handle: '@elenavance',
  email: 'elena.vance@voya.travel',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  bio: 'Design architect & slow travel enthusiast. Chasing architectural sanctuaries, Alpine silence, and artisanal culinary crafts.',
  homeBase: 'San Francisco, CA',
  passportStampsCount: 28,
  countriesVisited: 19,
  totalTripsCount: 14,
  travelDNA: {
    primaryStyle: 'Cultural & Slow Living',
    preferredPace: 'Curated & Unrushed',
    budgetAffinity: 'Curated Boutique / Luxury',
    favoriteVibes: ['Artisanal', 'Architectural', 'Alpine', 'Serene', 'Gastronomic']
  }
};

export const MOCK_SAVED_ITEMS: SavedItem[] = [
  {
    id: 'saved-1',
    type: 'destination',
    itemId: 'kyoto',
    title: 'Kyoto',
    subtitle: 'Japan • Ancient temples & tea ceremonies',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    rating: 4.94,
    tags: ['Culture', 'Temples', 'Gardens'],
    savedAt: '2026-08-12',
    collectionName: 'Autumn Dreams'
  },
  {
    id: 'saved-2',
    type: 'place',
    itemId: 'spot-villa-cimbrone',
    title: 'Villa Cimbrone & Infinity Terrace',
    subtitle: 'Ravello, Italy • Terrace of Infinity',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
    rating: 4.95,
    tags: ['Architecture', 'Viewpoint'],
    savedAt: '2026-08-15',
    collectionName: 'Mediterranean Escapes'
  },
  {
    id: 'saved-3',
    type: 'destination',
    itemId: 'swiss-alps',
    title: 'Swiss Alps & Zermatt',
    subtitle: 'Switzerland • Matterhorn & Glacier trains',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
    rating: 4.96,
    tags: ['Alpine', 'Mountains', 'Wellness'],
    savedAt: '2026-07-28',
    collectionName: 'Alpine Solitude'
  },
  {
    id: 'saved-4',
    type: 'place',
    itemId: 'spot-criollo',
    title: 'Criollo Tasting Room by Enrique Olvera',
    subtitle: 'Oaxaca, Mexico • Garden Gastronomy',
    image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800&auto=format&fit=crop',
    rating: 4.89,
    tags: ['Gastronomy', 'Oaxacan'],
    savedAt: '2026-08-01',
    collectionName: 'Culinary Masterpieces'
  }
];
