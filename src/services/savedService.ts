import { SavedItem } from '../types';
import { MOCK_SAVED_ITEMS } from '../data/mockUser';

const SAVED_STORAGE_KEY = 'voya_saved_items_v1';

class SavedService {
  private savedItems: SavedItem[] = [];

  constructor() {
    this.init();
  }

  private init() {
    try {
      const stored = localStorage.getItem(SAVED_STORAGE_KEY);
      if (stored) {
        this.savedItems = JSON.parse(stored);
      } else {
        this.savedItems = [...MOCK_SAVED_ITEMS];
        this.save();
      }
    } catch {
      this.savedItems = [...MOCK_SAVED_ITEMS];
    }
  }

  private save() {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(this.savedItems));
    } catch (e) {
      console.warn('Could not persist saved items', e);
    }
  }

  async getSavedItems(): Promise<SavedItem[]> {
    await new Promise((r) => setTimeout(r, 40));
    return [...this.savedItems];
  }

  async isSaved(itemId: string): Promise<boolean> {
    return this.savedItems.some((s) => s.itemId === itemId);
  }

  async toggleSave(item: Omit<SavedItem, 'id' | 'savedAt'>): Promise<boolean> {
    const existingIndex = this.savedItems.findIndex((s) => s.itemId === item.itemId);

    if (existingIndex >= 0) {
      this.savedItems.splice(existingIndex, 1);
      this.save();
      return false; // un-saved
    } else {
      const newItem: SavedItem = {
        ...item,
        id: `saved-${Date.now()}`,
        savedAt: new Date().toISOString().split('T')[0]
      };
      this.savedItems.unshift(newItem);
      this.save();
      return true; // saved
    }
  }
}

export const savedService = new SavedService();
