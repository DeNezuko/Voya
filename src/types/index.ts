export type TravelStyle = 'luxury' | 'slow' | 'adventure' | 'cultural' | 'foodie' | 'balanced';
export type BudgetTier = 'budget' | 'moderate' | 'luxury' | 'ultra-luxe';
export type PlaceCategory = 'stay' | 'eat' | 'culture' | 'nature' | 'activity' | 'nightlife' | 'transport';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  tagline?: string;
  address: string;
  coordinates: Coordinates;
  rating: number;
  reviewCount: number;
  priceLevel: 1 | 2 | 3 | 4;
  image: string;
  estimatedDuration: string; // e.g. "2-3 hours"
  openingHours?: string;
  tips?: string;
  tags: string[];
  costEstimate?: number;
  websiteUrl?: string;
}

export interface WeatherSeasonInfo {
  season: string;
  months: string;
  tempRange: string;
  description: string;
  isPeak: boolean;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  tagline: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  rating: number;
  reviewCount: number;
  coordinates: Coordinates;
  tags: string[];
  bestTimeToVisit: string;
  currency: {
    code: string;
    symbol: string;
    rateToUSD: number;
  };
  language: string;
  timezone: string;
  averageDailyBudgetUSD: number;
  vibes: string[];
  weatherInfo: WeatherSeasonInfo[];
  highlights: string[];
  popularSpots: Place[];
  localTips: string[];
  safetyInfo?: {
    safetyScore: number;
    emergencyNumbers: { police: string; ambulance: string; touristHelp?: string };
    safetyTips: string[];
    tapWaterSafe: boolean;
    scamAlerts?: string[];
  };
  transportationInfo?: {
    primaryModes: string[];
    transitPasses: { name: string; cost: string; description: string }[];
    navigationTips: string[];
    walkableScore: number;
  };
  neighborhoods?: {
    id: string;
    name: string;
    vibe: string;
    description: string;
    highlights: string[];
    bestFor: string;
    image?: string;
  }[];
  cultureAndEtiquette?: {
    customs: string[];
    tipping: string;
    dressCode: string;
    keyPhrases: { phrase: string; translation: string; pronunciation: string }[];
  };
  whereToStay?: {
    id: string;
    name: string;
    neighborhood: string;
    style: string;
    pricePerNightUSD: number;
    rating: number;
    image: string;
    whyWeLoveIt: string;
    perks: string[];
  }[];
  localDishes?: {
    id: string;
    name: string;
    localName?: string;
    description: string;
    mustTryAt: string;
    priceEstimateUSD: number;
    image: string;
    tags: string[];
  }[];
  sampleItinerary3Days?: {
    day: number;
    title: string;
    theme: string;
    stops: {
      time: string;
      period: 'morning' | 'afternoon' | 'sunset' | 'evening';
      title: string;
      location: string;
      description: string;
      image?: string;
      transitNote?: string;
    }[];
  }[];
  durationRecommendations?: {
    days: string;
    title: string;
    description: string;
    idealFor: string;
  }[];
  costBreakdowns?: {
    tier: string;
    dailyUSD: number;
    stayEstimate: string;
    foodEstimate: string;
    activitiesEstimate: string;
  }[];
}

export interface ItineraryItem {
  id: string;
  place: Place;
  startTime?: string;
  endTime?: string;
  order: number;
  notes?: string;
  bookingStatus?: 'booked' | 'needed' | 'optional';
  estimatedCostUSD?: number;
  travelTimeToNextMinutes?: number;
  transportModeToNext?: 'walk' | 'transit' | 'taxi' | 'drive';
}

export interface TripDay {
  dayNumber: number;
  date?: string;
  title: string;
  description?: string;
  items: ItineraryItem[];
  accommodation?: Place;
}

export interface BudgetItem {
  id: string;
  title: string;
  category: 'stay' | 'transport' | 'food' | 'activities' | 'shopping' | 'other';
  amountUSD: number;
  date?: string;
  paidBy?: string;
  status: 'paid' | 'pending' | 'projected';
}

export interface Trip {
  id: string;
  title: string;
  destinationId: string;
  destinationName: string;
  country: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  travelerCount: number;
  travelStyle: TravelStyle;
  budgetTotalUSD: number;
  budgetSpentUSD: number;
  currency: {
    code: string;
    symbol: string;
  };
  status: 'planning' | 'upcoming' | 'ongoing' | 'completed';
  days: TripDay[];
  budgetItems: BudgetItem[];
  notes?: string;
  collaborators?: {
    id: string;
    name: string;
    avatar: string;
    role: 'owner' | 'editor' | 'viewer';
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface PlannerPreferences {
  destinationId?: string;
  destinationQuery?: string;
  vibes: string[];
  travelStyle: TravelStyle;
  budgetTier: BudgetTier;
  durationDays: number;
  travelerCount: number;
  pacing: 'relaxed' | 'balanced' | 'fast-paced';
  dietaryPreferences: string[];
  mustInclude: string[];
  startDate?: string;
  endDate?: string;
}

export interface SavedItem {
  id: string;
  type: 'destination' | 'place' | 'trip';
  itemId: string;
  title: string;
  subtitle: string;
  image: string;
  rating?: number;
  tags: string[];
  savedAt: string;
  collectionName?: string;
  metadata?: {
    country?: string;
    category?: PlaceCategory;
    priceLevel?: number;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  email: string;
  avatar: string;
  bio: string;
  homeBase: string;
  passportStampsCount: number;
  countriesVisited: number;
  totalTripsCount: number;
  travelDNA: {
    primaryStyle: string;
    preferredPace: string;
    budgetAffinity: string;
    favoriteVibes: string[];
  };
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}
