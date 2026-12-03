import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../lib/storage';
import type { Team, TeamSlot } from '../types/team';

interface TeamState {
  teams: Team[];
  currentTeam: Team;
  
  // Actions for current team builder
  setCurrentTeam: (team: Team) => void;
  createNewTeam: (name?: string) => Team;
  updateCurrentTeamSlot: (slotId: string, updates: Partial<TeamSlot>) => void;
  updateCurrentTeamMeta: (updates: Partial<Pick<Team, 'name' | 'notes'>>) => void;
  resetCurrentTeam: () => void;

  // Actions for saved teams list
  saveTeam: (team?: Team) => void;
  deleteTeam: (id: string) => void;
  duplicateTeam: (id: string) => void;
}

const createEmptySlot = (slotId: string): TeamSlot => ({
  pokemon: null,
  moves: [],
  item: '',
  ability: '',
  nature: 'Hardy',
  evs: { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 },
  isMega: false,
  slotId,
});

const createNewEmptyTeam = (name: string = 'Unnamed Team'): Team => {
  const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9);
  return {
    id,
    name,
    slots: [
      createEmptySlot('slot-0'),
      createEmptySlot('slot-1'),
      createEmptySlot('slot-2'),
      createEmptySlot('slot-3'),
      createEmptySlot('slot-4'),
      createEmptySlot('slot-5'),
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    notes: '',
  };
};

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      teams: [],
      currentTeam: createNewEmptyTeam('New Team Workspace'),

      setCurrentTeam: (team: Team) => {
        set({ currentTeam: team });
      },

      createNewTeam: (name = 'New Team') => {
        const team = createNewEmptyTeam(name);
        set({ currentTeam: team });
        return team;
      },

      updateCurrentTeamSlot: (slotId: string, updates: Partial<TeamSlot>) => {
        set((state) => {
          const newSlots = state.currentTeam.slots.map((slot) => {
            if (slot.slotId === slotId) {
              const updatedSlot = { ...slot, ...updates };
              // If pokemon changes, reset moves/item/ability/mega status
              if (updates.hasOwnProperty('pokemon')) {
                const nextPkmn = updates.pokemon;
                updatedSlot.moves = [];
                updatedSlot.isMega = false;
                updatedSlot.item = nextPkmn ? (nextPkmn.megaEvolution ? '' : '') : '';
                updatedSlot.ability = nextPkmn ? (nextPkmn.abilities[0] || '') : '';
                updatedSlot.nature = 'Hardy';
                updatedSlot.evs = { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
              }
              return updatedSlot;
            }
            return slot;
          }) as [TeamSlot, TeamSlot, TeamSlot, TeamSlot, TeamSlot, TeamSlot];

          return {
            currentTeam: {
              ...state.currentTeam,
              slots: newSlots,
              updatedAt: new Date().toISOString(),
            },
          };
        });
      },

      updateCurrentTeamMeta: (updates: Partial<Pick<Team, 'name' | 'notes'>>) => {
        set((state) => ({
          currentTeam: {
            ...state.currentTeam,
            ...updates,
            updatedAt: new Date().toISOString(),
          },
        }));
      },

      resetCurrentTeam: () => {
        set({ currentTeam: createNewEmptyTeam('New Team Workspace') });
      },

      saveTeam: (teamToSave) => {
        const targetTeam = teamToSave || get().currentTeam;
        const timestamp = new Date().toISOString();
        const updatedTeam = {
          ...targetTeam,
          updatedAt: timestamp,
        };

        set((state) => {
          const index = state.teams.findIndex((t) => t.id === targetTeam.id);
          let newTeams;
          
          if (index >= 0) {
            newTeams = [...state.teams];
            newTeams[index] = updatedTeam;
          } else {
            newTeams = [updatedTeam, ...state.teams];
          }

          return {
            teams: newTeams,
            currentTeam: teamToSave ? state.currentTeam : updatedTeam, // sync builder if saving active
          };
        });
      },

      deleteTeam: (id: string) => {
        set((state) => {
          const filteredTeams = state.teams.filter((t) => t.id !== id);
          const currentReset = state.currentTeam.id === id 
            ? createNewEmptyTeam('New Team Workspace') 
            : state.currentTeam;
            
          return {
            teams: filteredTeams,
            currentTeam: currentReset,
          };
        });
      },

      duplicateTeam: (id: string) => {
        const team = get().teams.find((t) => t.id === id);
        if (!team) return;

        const newId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9);
        const duped: Team = {
          ...JSON.parse(JSON.stringify(team)),
          id: newId,
          name: `${team.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          teams: [duped, ...state.teams],
        }));
      },
    }),
    {
      name: STORAGE_KEYS.TEAMS,
    }
  )
);
