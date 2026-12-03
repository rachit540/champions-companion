/**
 * LocalStorage and Backup/Restore Utility
 * 
 * Provides helper functions for interacting with localStorage and
 * handles full backup and restore of user data (teams, notes, favorites).
 */

const STORAGE_KEYS = {
  TEAMS: 'pkmn-champions-teams',
  FAVORITES: 'pkmn-champions-favorites',
  NOTES: 'pkmn-champions-notes',
  SETTINGS: 'pkmn-champions-settings',
};

/**
 * Load data from localStorage with a fallback default.
 */
export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  } catch (error) {
    console.error(`Error reading key "${key}" from localStorage:`, error);
    return defaultValue;
  }
}

/**
 * Save data to localStorage.
 */
export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing key "${key}" to localStorage:`, error);
  }
}

/**
 * Export all user data as a single JSON string for backup.
 */
export function exportBackupData(): string {
  const data = {
    teams: loadFromStorage(STORAGE_KEYS.TEAMS, []),
    favorites: loadFromStorage(STORAGE_KEYS.FAVORITES, []),
    notes: loadFromStorage(STORAGE_KEYS.NOTES, {}),
    settings: loadFromStorage(STORAGE_KEYS.SETTINGS, {}),
    exportedAt: new Date().toISOString(),
    version: '1.0.0',
  };
  return JSON.stringify(data, null, 2);
}

/**
 * Import backup data and restore it to localStorage.
 * Validates the structure before importing.
 * @returns true if import was successful, false otherwise
 */
export function importBackupData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    
    // Basic validation
    if (!data || typeof data !== 'object') return false;
    
    // Restore elements if present
    if (Array.isArray(data.teams)) {
      saveToStorage(STORAGE_KEYS.TEAMS, data.teams);
    }
    if (Array.isArray(data.favorites)) {
      saveToStorage(STORAGE_KEYS.FAVORITES, data.favorites);
    }
    if (data.notes && typeof data.notes === 'object') {
      saveToStorage(STORAGE_KEYS.NOTES, data.notes);
    }
    if (data.settings && typeof data.settings === 'object') {
      saveToStorage(STORAGE_KEYS.SETTINGS, data.settings);
    }
    
    return true;
  } catch (error) {
    console.error('Error importing backup data:', error);
    return false;
  }
}

export { STORAGE_KEYS };
