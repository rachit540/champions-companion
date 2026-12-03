/**
 * Unified Search Engine
 * 
 * Provides fuzzy search across all data types:
 * Pokémon, moves, abilities, types, and items.
 * Optimized for instant results with minimal latency.
 */

import type { Pokemon, Move, Ability, Item, PokemonType } from '../types/pokemon';
import { ALL_TYPES } from '../types/pokemon';

// ─── Search Result Types ────────────────────────────────────────

export type SearchResultCategory = 'pokemon' | 'move' | 'ability' | 'type' | 'item';

export interface SearchResult {
  /** Unique identifier for the result */
  id: string;
  /** Display name */
  name: string;
  /** Category of the result */
  category: SearchResultCategory;
  /** Optional subtitle (e.g., types for Pokémon, type for moves) */
  subtitle: string;
  /** The original data object */
  data: Pokemon | Move | Ability | Item | PokemonType;
  /** Relevance score (higher = better match) */
  score: number;
}

/**
 * Simple fuzzy matching: checks if the query appears as a
 * substring of the target (case-insensitive). Also supports
 * prefix matching with a higher score.
 * 
 * @param target - The string to search within
 * @param query - The search query
 * @returns Score (0 = no match, higher = better match)
 */
function fuzzyMatch(target: string, query: string): number {
  const lTarget = target.toLowerCase();
  const lQuery = query.toLowerCase();

  // Exact match — highest score
  if (lTarget === lQuery) return 100;

  // Starts with query — high score
  if (lTarget.startsWith(lQuery)) return 80;

  // Contains query — moderate score
  if (lTarget.includes(lQuery)) return 60;

  // Check each word in multi-word targets
  const words = lTarget.split(/\s+/);
  for (const word of words) {
    if (word.startsWith(lQuery)) return 70;
  }

  return 0;
}

/**
 * Search across all data types and return ranked results.
 * 
 * @param query - User's search text
 * @param pokemon - All Pokémon data
 * @param moves - All moves data
 * @param abilities - All abilities data
 * @param items - All items data
 * @param maxResults - Maximum number of results to return (default 20)
 * @returns Sorted array of SearchResult objects
 */
export function searchAll(
  query: string,
  pokemon: Pokemon[],
  moves: Move[],
  abilities: Ability[],
  items: Item[],
  maxResults: number = 20
): SearchResult[] {
  if (!query || query.trim().length === 0) return [];

  const trimmedQuery = query.trim();
  const results: SearchResult[] = [];

  // Search Pokémon
  for (const p of pokemon) {
    const score = fuzzyMatch(p.name, trimmedQuery);
    if (score > 0) {
      results.push({
        id: `pokemon-${p.id}`,
        name: p.name,
        category: 'pokemon',
        subtitle: p.types.join(' / '),
        data: p,
        score: score + 10, // Boost Pokémon results slightly
      });
    }
  }

  // Search moves
  for (const m of moves) {
    const score = fuzzyMatch(m.name, trimmedQuery);
    if (score > 0) {
      results.push({
        id: `move-${m.name}`,
        name: m.name,
        category: 'move',
        subtitle: `${m.type} ${m.category}${m.power ? ` — ${m.power} BP` : ''}`,
        data: m,
        score,
      });
    }
  }

  // Search abilities
  for (const a of abilities) {
    const score = fuzzyMatch(a.name, trimmedQuery);
    if (score > 0) {
      results.push({
        id: `ability-${a.name}`,
        name: a.name,
        category: 'ability',
        subtitle: a.description.slice(0, 60) + '…',
        data: a,
        score,
      });
    }
  }

  // Search items
  for (const i of items) {
    const score = fuzzyMatch(i.name, trimmedQuery);
    if (score > 0) {
      results.push({
        id: `item-${i.name}`,
        name: i.name,
        category: 'item',
        subtitle: i.description.slice(0, 60) + '…',
        data: i,
        score,
      });
    }
  }

  // Search types
  for (const type of ALL_TYPES) {
    const score = fuzzyMatch(type, trimmedQuery);
    if (score > 0) {
      results.push({
        id: `type-${type}`,
        name: type,
        category: 'type',
        subtitle: 'Type',
        data: type,
        score,
      });
    }
  }

  // Sort by score (descending), then alphabetically
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.name.localeCompare(b.name);
  });

  return results.slice(0, maxResults);
}

/**
 * Search only Pokémon. Used for team builder autocomplete
 * where we only want Pokémon results.
 * 
 * @param query - Search text
 * @param pokemon - All Pokémon data
 * @param maxResults - Max results (default 10)
 * @returns Filtered and ranked Pokémon array
 */
export function searchPokemon(
  query: string,
  pokemon: Pokemon[],
  maxResults: number = 10
): Pokemon[] {
  if (!query || query.trim().length === 0) return [];

  const trimmedQuery = query.trim();

  const scored = pokemon
    .map(p => ({
      pokemon: p,
      score: fuzzyMatch(p.name, trimmedQuery),
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.pokemon.name.localeCompare(b.pokemon.name);
    });

  return scored.slice(0, maxResults).map(item => item.pokemon);
}
