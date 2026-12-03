import { create } from 'zustand';
import pokemonData from '../data/pokemon.json';
import movesData from '../data/moves.json';
import abilitiesData from '../data/abilities.json';
import itemsData from '../data/items.json';
import naturesData from '../data/natures.json';
import typeChartData from '../data/type-chart.json';
import metaData from '../data/meta.json';

import type { Pokemon, Move, Ability, Item, Nature, TypeChart, GameMeta } from '../types/pokemon';

interface PokemonState {
  pokemon: Pokemon[];
  moves: Move[];
  abilities: Ability[];
  items: Item[];
  natures: Nature[];
  typeChart: TypeChart;
  meta: GameMeta;
  isLoaded: boolean;
  
  // Helpers
  getPokemonById: (id: number) => Pokemon | undefined;
  getPokemonByName: (name: string) => Pokemon | undefined;
  getMoveByName: (name: string) => Move | undefined;
  getAbilityByName: (name: string) => Ability | undefined;
  getItemByName: (name: string) => Item | undefined;
  getNatureByName: (name: string) => Nature | undefined;
}

export const usePokemonStore = create<PokemonState>((_, get) => ({
  pokemon: pokemonData as Pokemon[],
  moves: movesData as Move[],
  abilities: abilitiesData as Ability[],
  items: itemsData as Item[],
  natures: naturesData as Nature[],
  typeChart: typeChartData as TypeChart,
  meta: metaData as GameMeta,
  isLoaded: true,

  getPokemonById: (id: number) => {
    return get().pokemon.find(p => p.id === id);
  },

  getPokemonByName: (name: string) => {
    return get().pokemon.find(p => p.name.toLowerCase() === name.toLowerCase());
  },

  getMoveByName: (name: string) => {
    return get().moves.find(m => m.name.toLowerCase() === name.toLowerCase());
  },

  getAbilityByName: (name: string) => {
    return get().abilities.find(a => a.name.toLowerCase() === name.toLowerCase());
  },

  getItemByName: (name: string) => {
    return get().items.find(i => i.name.toLowerCase() === name.toLowerCase());
  },

  getNatureByName: (name: string) => {
    return get().natures.find(n => n.name.toLowerCase() === name.toLowerCase());
  },
}));
