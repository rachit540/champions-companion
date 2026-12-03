import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BattleSession, BattleNote, BattleReview, BattleAnalysis } from '../types/battle';
import type { Pokemon } from '../types/pokemon';

interface BattleState {
  activeSession: BattleSession | null;
  history: BattleSession[];
  
  // Actions
  startBattle: (teamId: string) => void;
  updateOpponentSlot: (index: number, pokemon: Pokemon | null) => void;
  addNote: (text: string, tag?: BattleNote['tag']) => void;
  deleteNote: (noteId: string) => void;
  setAnalysis: (analysis: BattleAnalysis) => void;
  saveReviewAndEnd: (review: BattleReview) => void;
  cancelBattle: () => void;
  deleteHistoryItem: (sessionId: string) => void;
  clearHistory: () => void;
}

const createNewSession = (teamId: string): BattleSession => {
  const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9);
  return {
    id,
    teamId,
    opponentTeam: [null, null, null, null, null, null],
    notes: [],
    startedAt: new Date().toISOString(),
    endedAt: null,
    analysis: null,
    review: null,
  };
};

export const useBattleStore = create<BattleState>()(
  persist(
    (set, get) => ({
      activeSession: null,
      history: [],

      startBattle: (teamId: string) => {
        set({ activeSession: createNewSession(teamId) });
      },

      updateOpponentSlot: (index: number, pokemon: Pokemon | null) => {
        set((state) => {
          if (!state.activeSession) return {};
          
          const newOpponents = [...state.activeSession.opponentTeam];
          newOpponents[index] = pokemon;
          
          return {
            activeSession: {
              ...state.activeSession,
              opponentTeam: newOpponents,
            },
          };
        });
      },

      addNote: (text: string, tag?: BattleNote['tag']) => {
        set((state) => {
          if (!state.activeSession) return {};
          
          const noteId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9);
          const newNote: BattleNote = {
            id: noteId,
            text,
            timestamp: new Date().toISOString(),
            tag,
          };
          
          return {
            activeSession: {
              ...state.activeSession,
              notes: [...state.activeSession.notes, newNote],
            },
          };
        });
      },

      deleteNote: (noteId: string) => {
        set((state) => {
          if (!state.activeSession) return {};
          
          return {
            activeSession: {
              ...state.activeSession,
              notes: state.activeSession.notes.filter(n => n.id !== noteId),
            },
          };
        });
      },

      setAnalysis: (analysis: BattleAnalysis) => {
        set((state) => {
          if (!state.activeSession) return {};
          return {
            activeSession: {
              ...state.activeSession,
              analysis,
            },
          };
        });
      },

      saveReviewAndEnd: (review: BattleReview) => {
        const { activeSession } = get();
        if (!activeSession) return;

        const endedSession: BattleSession = {
          ...activeSession,
          review,
          endedAt: new Date().toISOString(),
        };

        set((state) => ({
          activeSession: null,
          history: [endedSession, ...state.history],
        }));
      },

      cancelBattle: () => {
        set({ activeSession: null });
      },

      deleteHistoryItem: (sessionId: string) => {
        set((state) => ({
          history: state.history.filter(h => h.id !== sessionId),
        }));
      },

      clearHistory: () => {
        set({ history: [] });
      },
    }),
    {
      name: 'pkmn-champions-battles',
    }
  )
);
