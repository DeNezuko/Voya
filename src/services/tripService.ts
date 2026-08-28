import { Trip, TripDay, BudgetItem, ItineraryItem } from '../types';
import { MOCK_TRIPS } from '../data/mockTrips';

const STORAGE_KEY = 'voya_trips_data_v1';

class TripService {
  private trips: Trip[] = [];

  constructor() {
    this.init();
  }

  private init() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.trips = JSON.parse(stored);
      } else {
        this.trips = [...MOCK_TRIPS];
        this.save();
      }
    } catch {
      this.trips = [...MOCK_TRIPS];
    }
  }

  private save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.trips));
    } catch (e) {
      console.warn('Could not save trips to localStorage', e);
    }
  }

  async getAllTrips(): Promise<Trip[]> {
    await new Promise((r) => setTimeout(r, 50));
    return [...this.trips];
  }

  async getTripById(id: string): Promise<Trip | null> {
    await new Promise((r) => setTimeout(r, 40));
    const trip = this.trips.find((t) => t.id === id);
    return trip ? JSON.parse(JSON.stringify(trip)) : null;
  }

  async createTrip(tripData: Omit<Trip, 'id' | 'createdAt' | 'updatedAt' | 'budgetSpentUSD'>): Promise<Trip> {
    await new Promise((r) => setTimeout(r, 100));
    const newTrip: Trip = {
      ...tripData,
      id: `trip-${Date.now()}`,
      budgetSpentUSD: tripData.budgetItems?.reduce((sum, item) => sum + (item.status === 'paid' ? item.amountUSD : 0), 0) || 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    this.trips.unshift(newTrip);
    this.save();
    return newTrip;
  }

  async updateTrip(id: string, updates: Partial<Trip>): Promise<Trip | null> {
    await new Promise((r) => setTimeout(r, 80));
    const index = this.trips.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.trips[index],
      ...updates,
      updatedAt: new Date().toISOString().split('T')[0]
    };

    // Recalculate spent budget if budgetItems changed
    if (updates.budgetItems) {
      updated.budgetSpentUSD = updates.budgetItems.reduce((acc, curr) => acc + (curr.status === 'paid' ? curr.amountUSD : 0), 0);
    }

    this.trips[index] = updated;
    this.save();
    return updated;
  }

  async addBudgetItem(tripId: string, item: Omit<BudgetItem, 'id'>): Promise<Trip | null> {
    const trip = await this.getTripById(tripId);
    if (!trip) return null;

    const newItem: BudgetItem = {
      ...item,
      id: `budget-${Date.now()}`
    };

    const budgetItems = [...(trip.budgetItems || []), newItem];
    return this.updateTrip(tripId, { budgetItems });
  }

  async deleteBudgetItem(tripId: string, itemId: string): Promise<Trip | null> {
    const trip = await this.getTripById(tripId);
    if (!trip) return null;

    const budgetItems = trip.budgetItems.filter((b) => b.id !== itemId);
    return this.updateTrip(tripId, { budgetItems });
  }

  async addItineraryItem(tripId: string, dayNumber: number, item: Omit<ItineraryItem, 'id'>): Promise<Trip | null> {
    const trip = await this.getTripById(tripId);
    if (!trip) return null;

    const days = [...trip.days];
    let targetDay = days.find((d) => d.dayNumber === dayNumber);

    const newItem: ItineraryItem = {
      ...item,
      id: `item-${Date.now()}`
    };

    if (!targetDay) {
      targetDay = {
        dayNumber,
        title: `Day ${dayNumber}`,
        items: [newItem]
      };
      days.push(targetDay);
      days.sort((a, b) => a.dayNumber - b.dayNumber);
    } else {
      targetDay.items = [...targetDay.items, newItem];
    }

    return this.updateTrip(tripId, { days });
  }

  async deleteTrip(id: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 60));
    const initialLen = this.trips.length;
    this.trips = this.trips.filter((t) => t.id !== id);
    this.save();
    return this.trips.length < initialLen;
  }
}

export const tripService = new TripService();
