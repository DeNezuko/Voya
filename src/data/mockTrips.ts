import { Trip } from '../types';

export const MOCK_TRIPS: Trip[] = [
  {
    id: 'trip-kyoto-2026',
    title: 'Autumn Zen & Tea Sanctuaries in Kyoto',
    destinationId: 'kyoto',
    destinationName: 'Kyoto',
    country: 'Japan',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    startDate: '2026-10-14',
    endDate: '2026-10-19',
    durationDays: 6,
    travelerCount: 2,
    travelStyle: 'cultural',
    budgetTotalUSD: 3600,
    budgetSpentUSD: 2450,
    currency: { code: 'USD', symbol: '$' },
    status: 'upcoming',
    createdAt: '2026-08-10',
    updatedAt: '2026-08-22',
    collaborators: [
      { id: 'user-1', name: 'Elena Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', role: 'owner' },
      { id: 'user-2', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop', role: 'editor' }
    ],
    notes: 'Focus on slow mornings, dawn temple visits, private matcha ceremonies, and evening Kaiseki experiences.',
    days: [
      {
        dayNumber: 1,
        date: '2026-10-14',
        title: 'Arrival & Gion Twilight Walk',
        description: 'Check in to the riverside ryokan, savor an introductory seasonal soba lunch, and stroll the lantern-lit stone alleys of Gion.',
        items: [
          {
            id: 'item-1-1',
            place: {
              id: 'spot-hoshinoya-stay',
              name: 'Hoshinoya Kyoto Ryokan',
              category: 'stay',
              tagline: 'Riverside pavilion reached by wooden boat',
              address: 'Arashiyama, Ukyo Ward',
              coordinates: { lat: 35.0125, lng: 135.6710 },
              rating: 4.96,
              reviewCount: 380,
              priceLevel: 4,
              image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
              estimatedDuration: 'Check-in',
              tags: ['Ryokan', 'Luxury']
            },
            startTime: '15:00',
            endTime: '16:30',
            order: 1,
            notes: 'Boat transfer departs from Togetsukyo bridge pier at 14:45.',
            bookingStatus: 'booked',
            estimatedCostUSD: 650,
            travelTimeToNextMinutes: 30,
            transportModeToNext: 'taxi'
          },
          {
            id: 'item-1-2',
            place: {
              id: 'spot-gion-michelin',
              name: 'Gion Sasaki Kaiseki Dining',
              category: 'eat',
              tagline: 'Three-star Michelin innovative Kaiseki theater experience',
              address: 'Gion, Higashiyama Ward',
              coordinates: { lat: 35.0037, lng: 135.7770 },
              rating: 4.95,
              reviewCount: 220,
              priceLevel: 4,
              image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop',
              estimatedDuration: '2.5 hours',
              tags: ['Kaiseki', 'Fine Dining']
            },
            startTime: '18:30',
            endTime: '21:00',
            order: 2,
            notes: 'Confirmed 2-seat chef counter reservation.',
            bookingStatus: 'booked',
            estimatedCostUSD: 380
          }
        ]
      },
      {
        dayNumber: 2,
        date: '2026-10-15',
        title: 'Dawn Shrines & Golden Pavilion',
        description: 'Wake early to experience Fushimi Inari before the crowds, followed by quiet Zen meditation at Kinkaku-ji.',
        items: [
          {
            id: 'item-2-1',
            place: {
              id: 'spot-fushimi',
              name: 'Fushimi Inari-taisha Torii Trail',
              category: 'culture',
              tagline: 'Iconic hillside shrine with endless vermilion torii tunnels',
              address: '68 Fukakusa Yabunouchicho, Fushimi Ward',
              coordinates: { lat: 34.9671, lng: 135.7727 },
              rating: 4.9,
              reviewCount: 4200,
              priceLevel: 1,
              image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
              estimatedDuration: '2.5 hours',
              tags: ['Torii Gates', 'Sunrise']
            },
            startTime: '06:30',
            endTime: '09:00',
            order: 1,
            notes: 'Hike past Yotsutsuji junction for golden hour mountain light.',
            bookingStatus: 'optional',
            estimatedCostUSD: 0,
            travelTimeToNextMinutes: 40,
            transportModeToNext: 'transit'
          },
          {
            id: 'item-2-2',
            place: {
              id: 'spot-kinkakuji',
              name: 'Kinkaku-ji (Golden Pavilion)',
              category: 'culture',
              tagline: 'Zen temple covered in pure gold leaf',
              address: '1 Kinkakujicho, Kita Ward',
              coordinates: { lat: 35.0394, lng: 135.7292 },
              rating: 4.85,
              reviewCount: 3100,
              priceLevel: 2,
              image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop',
              estimatedDuration: '1.5 hours',
              tags: ['Zen', 'Gardens']
            },
            startTime: '10:30',
            endTime: '12:00',
            order: 2,
            bookingStatus: 'needed',
            estimatedCostUSD: 10
          }
        ]
      }
    ],
    budgetItems: [
      { id: 'b-1', title: 'Hoshinoya Ryokan (5 nights)', category: 'stay', amountUSD: 1650, status: 'paid' },
      { id: 'b-2', title: 'Shinkansen Bullet Train Passes', category: 'transport', amountUSD: 280, status: 'paid' },
      { id: 'b-3', title: 'Gion Sasaki Kaiseki Dinner', category: 'food', amountUSD: 380, status: 'paid' },
      { id: 'b-4', title: 'Private Tea Ceremony Experience', category: 'activities', amountUSD: 140, status: 'paid' },
      { id: 'b-5', title: 'Local Transit & Taxis Budget', category: 'transport', amountUSD: 200, status: 'projected' },
      { id: 'b-6', title: 'Daily Lunch & Matchas', category: 'food', amountUSD: 450, status: 'projected' },
      { id: 'b-7', title: 'Kyoto Ceramics & Green Tea', category: 'shopping', amountUSD: 500, status: 'pending' }
    ]
  },
  {
    id: 'trip-amalfi-2027',
    title: 'Amalfi Coast Sun & Riva Cruising',
    destinationId: 'amalfi',
    destinationName: 'Amalfi Coast',
    country: 'Italy',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop',
    startDate: '2027-06-04',
    endDate: '2027-06-11',
    durationDays: 8,
    travelerCount: 2,
    travelStyle: 'luxury',
    budgetTotalUSD: 5200,
    budgetSpentUSD: 1800,
    currency: { code: 'USD', symbol: '$' },
    status: 'planning',
    createdAt: '2026-08-18',
    updatedAt: '2026-08-24',
    collaborators: [
      { id: 'user-1', name: 'Elena Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', role: 'owner' }
    ],
    notes: 'Positano base with day charters to Capri and quiet evening walks in Ravello.',
    days: [],
    budgetItems: [
      { id: 'b-amalfi-1', title: 'Villa Franca Positano deposit', category: 'stay', amountUSD: 1200, status: 'paid' },
      { id: 'b-amalfi-2', title: 'Private Riva Boat to Capri', category: 'activities', amountUSD: 600, status: 'paid' },
      { id: 'b-amalfi-3', title: 'Car Rental & Coastal Transfers', category: 'transport', amountUSD: 450, status: 'pending' }
    ]
  },
  {
    id: 'trip-swiss-2026',
    title: 'Matterhorn Peaks & Glacier Trains',
    destinationId: 'swiss-alps',
    destinationName: 'Swiss Alps',
    country: 'Switzerland',
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop',
    startDate: '2026-12-20',
    endDate: '2026-12-27',
    durationDays: 7,
    travelerCount: 4,
    travelStyle: 'adventure',
    budgetTotalUSD: 6400,
    budgetSpentUSD: 4800,
    currency: { code: 'USD', symbol: '$' },
    status: 'upcoming',
    createdAt: '2026-07-15',
    updatedAt: '2026-08-20',
    collaborators: [
      { id: 'user-1', name: 'Elena Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', role: 'owner' }
    ],
    notes: 'Alpine ski week, thermal spa days, and cogwheel panoramic train expeditions.',
    days: [],
    budgetItems: []
  }
];
