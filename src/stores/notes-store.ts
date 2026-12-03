import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../lib/storage';

interface NotesState {
  notes: Record<number, string>; // mapping from Pokemon ID -> note text
  setNote: (id: number, text: string) => void;
  deleteNote: (id: number) => void;
  getNote: (id: number) => string;
  clearAllNotes: () => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      notes: {},

      setNote: (id: number, text: string) => {
        set((state) => ({
          notes: {
            ...state.notes,
            [id]: text,
          },
        }));
      },

      deleteNote: (id: number) => {
        set((state) => {
          const newNotes = { ...state.notes };
          delete newNotes[id];
          return { notes: newNotes };
        });
      },

      getNote: (id: number) => {
        return get().notes[id] || '';
      },

      clearAllNotes: () => set({ notes: {} }),
    }),
    {
      name: STORAGE_KEYS.NOTES,
    }
  )
);
