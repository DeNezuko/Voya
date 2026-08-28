import { PlannerPreferences, Trip, TripDay, Destination } from '../types';
import { destinationService } from './destinationService';

class PlannerService {
  async generateTripPlan(prefs: PlannerPreferences): Promise<Trip> {
    // Simulate AI generation stages delay
    await new Promise((r) => setTimeout(r, 1400));

    let destination: Destination | null = null;
    if (prefs.destinationId) {
      destination = await destinationService.getDestinationById(prefs.destinationId);
    }

    if (!destination && prefs.destinationQuery) {
      const results = await destinationService.getDestinations({ search: prefs.destinationQuery });
      destination = results[0] || (await destinationService.getDestinationById('kyoto'));
    }

    if (!destination) {
      destination = (await destinationService.getDestinationById('kyoto'))!;
    }

    const durationDays = prefs.durationDays || 5;
    const travelerCount = prefs.travelerCount || 2;
    const dailyCost = destination.averageDailyBudgetUSD * (prefs.budgetTier === 'luxury' || prefs.budgetTier === 'ultra-luxe' ? 1.8 : prefs.budgetTier === 'budget' ? 0.6 : 1.1);
    const budgetTotal = Math.round(dailyCost * durationDays * travelerCount);

    const generatedDays: TripDay[] = [];
    const spots = destination.popularSpots || [];

    for (let dayNum = 1; dayNum <= durationDays; dayNum++) {
      const daySpots = spots.slice((dayNum - 1) % spots.length, ((dayNum - 1) % spots.length) + 2);
      
      generatedDays.push({
        dayNumber: dayNum,
        title: `Day ${dayNum}: ${dayNum === 1 ? 'Arrival & Neighborhood Immersion' : dayNum === durationDays ? 'Farewell & Cultural Highlights' : 'Deep Exploration & Gastronomy'}`,
        description: `Curated for a ${prefs.travelStyle || 'balanced'} pace with optimal proximity and timing.`,
        items: daySpots.map((spot, idx) => ({
          id: `gen-item-${dayNum}-${idx}`,
          place: spot,
          startTime: idx === 0 ? '09:30' : '14:00',
          endTime: idx === 0 ? '12:00' : '16:30',
          order: idx + 1,
          bookingStatus: idx === 0 ? 'needed' : 'optional',
          estimatedCostUSD: spot.priceLevel * 30,
          travelTimeToNextMinutes: 20,
          transportModeToNext: 'walk',
          notes: `Optimized for ${prefs.pacing || 'balanced'} rhythm.`
        }))
      });
    }

    const today = new Date();
    const startDate = prefs.startDate || new Date(today.setDate(today.getDate() + 30)).toISOString().split('T')[0];
    const endDate = prefs.endDate || new Date(today.setDate(today.getDate() + durationDays)).toISOString().split('T')[0];

    const generatedTrip: Trip = {
      id: `trip-ai-${Date.now()}`,
      title: `${prefs.travelStyle ? prefs.travelStyle.charAt(0).toUpperCase() + prefs.travelStyle.slice(1) : 'Curated'} ${durationDays}-Day Journey in ${destination.name}`,
      destinationId: destination.id,
      destinationName: destination.name,
      country: destination.country,
      coverImage: destination.coverImage,
      startDate,
      endDate,
      durationDays,
      travelerCount,
      travelStyle: prefs.travelStyle || 'balanced',
      budgetTotalUSD: budgetTotal,
      budgetSpentUSD: Math.round(budgetTotal * 0.35),
      currency: { code: 'USD', symbol: '$' },
      status: 'planning',
      days: generatedDays,
      budgetItems: [
        { id: `b-gen-1`, title: 'Curated Boutique Stay', category: 'stay', amountUSD: Math.round(budgetTotal * 0.45), status: 'projected' },
        { id: `b-gen-2`, title: 'High-Speed Transit & Taxis', category: 'transport', amountUSD: Math.round(budgetTotal * 0.15), status: 'projected' },
        { id: `b-gen-3`, title: 'Culinary Experiences & Tastings', category: 'food', amountUSD: Math.round(budgetTotal * 0.25), status: 'projected' },
        { id: `b-gen-4`, title: 'Private Tours & Admission Passes', category: 'activities', amountUSD: Math.round(budgetTotal * 0.15), status: 'projected' }
      ],
      collaborators: [
        { id: 'user-1', name: 'Elena Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', role: 'owner' }
      ],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    return generatedTrip;
  }
}

export const plannerService = new PlannerService();
