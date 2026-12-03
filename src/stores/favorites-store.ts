import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../lib/storage';

interface FavoritesState {
  favorites: number[]; // Array of Pokemon IDs
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggleFavorite: (id: number) => {
        const { favorites } = get();
        const exists = favorites.includes(id);
        set({
          favorites: exists
            ? favorites.filter(fId => fId !== id)
            : [...favorites, id],
        });
      },

      isFavorite: (id: number) => {
        return get().favorites.includes(id);
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: STORAGE_KEYS.FAVORITES,
    }
  )
);
