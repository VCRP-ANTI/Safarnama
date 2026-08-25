/**
 * SAFARNAMA - LocalStorage & Offline Data Persistence Layer
 */

const STORAGE_KEYS = {
  ACTIVE_ITINERARY: 'safarnama_active_itinerary',
  SAVED_ITINERARIES: 'safarnama_saved_itineraries',
  SAVED_TEMPLES: 'safarnama_saved_temples',
  PACKING_CHECKLIST: 'safarnama_packing_state',
  OFFLINE_PACK: 'safarnama_offline_pack_downloaded',
  USER_PREFERENCES: 'safarnama_user_preferences',
  JOURNAL_ENTRIES: 'safarnama_journal_entries'
};

export const Storage = {
  // Active Itinerary
  getActiveItinerary() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVE_ITINERARY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error reading active itinerary:', e);
      return null;
    }
  },

  saveActiveItinerary(itinerary) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_ITINERARY, JSON.stringify(itinerary));
      return true;
    } catch (e) {
      console.error('Error saving active itinerary:', e);
      return false;
    }
  },

  // Saved Itineraries
  getSavedItineraries() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_ITINERARIES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveItineraryToList(itinerary) {
    try {
      const list = this.getSavedItineraries();
      const existingIdx = list.findIndex(item => item.id === itinerary.id);
      if (existingIdx >= 0) {
        list[existingIdx] = { ...itinerary, updatedAt: new Date().toISOString() };
      } else {
        list.unshift({ ...itinerary, id: itinerary.id || 'yatra-' + Date.now(), createdAt: new Date().toISOString() });
      }
      localStorage.setItem(STORAGE_KEYS.SAVED_ITINERARIES, JSON.stringify(list));
      return true;
    } catch (e) {
      console.error('Error saving to itinerary list:', e);
      return false;
    }
  },

  removeSavedItinerary(id) {
    try {
      const list = this.getSavedItineraries().filter(item => item.id !== id);
      localStorage.setItem(STORAGE_KEYS.SAVED_ITINERARIES, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Bookmarked / Saved Temples
  getSavedTemples() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_TEMPLES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  toggleSaveTemple(temple) {
    try {
      let list = this.getSavedTemples();
      const exists = list.some(t => t.id === temple.id);
      if (exists) {
        list = list.filter(t => t.id !== temple.id);
      } else {
        list.push({
          id: temple.id,
          name: temple.name,
          city: temple.city,
          state: temple.state,
          category: temple.category,
          image: temple.image,
          savedAt: new Date().toISOString()
        });
      }
      localStorage.setItem(STORAGE_KEYS.SAVED_TEMPLES, JSON.stringify(list));
      return !exists; // returns true if now saved, false if removed
    } catch (e) {
      console.error('Error toggling temple:', e);
      return false;
    }
  },

  isTempleSaved(templeId) {
    const list = this.getSavedTemples();
    return list.some(t => t.id === templeId);
  },

  // Packing Checklist
  getPackingState() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PACKING_CHECKLIST);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  savePackingState(stateObj) {
    try {
      localStorage.setItem(STORAGE_KEYS.PACKING_CHECKLIST, JSON.stringify(stateObj));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Offline Pack Download Status
  isOfflinePackDownloaded() {
    try {
      return localStorage.getItem(STORAGE_KEYS.OFFLINE_PACK) === 'true';
    } catch (e) {
      return false;
    }
  },

  setOfflinePackDownloaded(val = true) {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFLINE_PACK, val ? 'true' : 'false');
      return true;
    } catch (e) {
      return false;
    }
  },

  // Journal Entries
  getJournalEntries() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOURNAL_ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveJournalEntry(entry) {
    try {
      const list = this.getJournalEntries();
      list.unshift({ ...entry, id: 'entry-' + Date.now(), createdAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEYS.JOURNAL_ENTRIES, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Calculate Dynamic Readiness Score (0 to 100%)
  calculateReadinessScore() {
    let score = 0;
    const activeItinerary = this.getActiveItinerary() || (this.getSavedItineraries().length > 0);
    const savedTemples = this.getSavedTemples().length > 0;
    const isOffline = this.isOfflinePackDownloaded();
    const packingState = this.getPackingState();
    
    // Count checked items
    const checkedCount = Object.values(packingState).filter(Boolean).length;
    
    // 1. Itinerary planned: 30%
    if (activeItinerary) score += 30;

    // 2. Offline Pack downloaded: 25%
    if (isOffline) score += 25;

    // 3. Packing checklist progress: up to 30%
    if (checkedCount >= 15) score += 30;
    else if (checkedCount >= 8) score += 20;
    else if (checkedCount >= 1) score += 10;

    // 4. Saved Sacred Shrines / Contacts checked: 15%
    if (savedTemples) score += 15;

    return Math.min(score, 100);
  }
};
