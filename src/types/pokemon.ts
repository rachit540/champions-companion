/**
 * Core Pokémon type definitions.
 * These interfaces define the shape of all Pokémon-related data
 * loaded from JSON files. They are the foundation for type safety
 * across the entire application.
 */

// ─── Pokémon Types ──────────────────────────────────────────────

/** All 18 Pokémon types */
export type PokemonType =
  | 'Normal' | 'Fire' | 'Water' | 'Electric' | 'Grass' | 'Ice'
  | 'Fighting' | 'Poison' | 'Ground' | 'Flying' | 'Psychic' | 'Bug'
  | 'Rock' | 'Ghost' | 'Dragon' | 'Dark' | 'Steel' | 'Fairy';

/** Array of all types in standard order (used for iteration) */
export const ALL_TYPES: PokemonType[] = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
];

// ─── Base Stats ─────────────────────────────────────────────────

/** The six core stats every Pokémon has */
export interface BaseStats {
  hp: number;
  attack: number;
  defense: number;
  spAtk: number;
  spDef: number;
  speed: number;
}

/** Stat names as a union type (useful for dynamic access) */
export type StatName = keyof BaseStats;

/** EV spread — same shape as stats, values 0-252, total max 510 */
export interface EVSpread {
  hp: number;
  attack: number;
  defense: number;
  spAtk: number;
  spDef: number;
  speed: number;
}

// ─── Mega Evolution ─────────────────────────────────────────────

/** Mega Evolution data — only present for Pokémon that can Mega Evolve */
export interface MegaEvolution {
  name: string;
  types: [PokemonType] | [PokemonType, PokemonType];
  baseStats: BaseStats;
  ability: string;
  sprite?: string;
}

export interface AlternateForm {
  name: string;
  types: [PokemonType] | [PokemonType, PokemonType];
  baseStats: BaseStats;
  abilities: string[];
  hiddenAbility: string | null;
  sprite: string;
  moves: string[];
}

// ─── Common Competitive Sets ────────────────────────────────────

/**
 * A pre-built competitive set for a Pokémon.
 * These represent common strategies seen in ranked play.
 * Usage is a decimal (0.45 = 45% of players use this set).
 */
export interface CompetitiveSet {
  name: string;
  item: string;
  ability: string;
  moves: [string, string, string, string];
  nature: string;
  evs: EVSpread;
  usage: number;  // 0.0 - 1.0
}

// ─── Pokémon ────────────────────────────────────────────────────

/** Suggested competitive roles a Pokémon can fill */
export type PokemonRole =
  | 'Physical Sweeper'
  | 'Special Sweeper'
  | 'Tank'
  | 'Wall'
  | 'Pivot'
  | 'Support'
  | 'Trick Room'
  | 'Speed Control'
  | 'Setup Sweeper'
  | 'Bulky Attacker'
  | 'Utility'
  | 'Weather Setter'
  | 'Hazard Setter'
  | 'Hazard Remover';

/**
 * Complete Pokémon data entry.
 * This is the primary data structure loaded from pokemon.json.
 * Each entry represents one Pokémon with all competitive information.
 */
export interface Pokemon {
  /** National Pokédex number */
  id: number;
  /** English name */
  name: string;
  /** One or two types */
  types: [PokemonType] | [PokemonType, PokemonType];
  /** Base stat values (before EVs/IVs/nature) */
  baseStats: BaseStats;
  /** Regular abilities */
  abilities: string[];
  /** Hidden ability (null if none) */
  hiddenAbility: string | null;
  /** All moves this Pokémon can learn in Champions */
  moves: string[];
  /** Evolution chain names in order (e.g., ["Charmander", "Charmeleon", "Charizard"]) */
  evolutionLine: string[];
  /** Whether this is a Legendary Pokémon */
  isLegendary: boolean;
  /** Whether this is a Mythical Pokémon */
  isMythical: boolean;
  /** Whether this is the final evolution stage */
  isFullyEvolved: boolean;
  /** Competitive roles this Pokémon excels at */
  suggestedRoles: PokemonRole[];
  /** Generation this Pokémon was introduced */
  generation: number;
  /** URL to the official artwork sprite */
  sprite: string;
  /** Mega Evolution data (null if it can't Mega Evolve) */
  megaEvolution: MegaEvolution | null;
  /** List of all available Mega Evolutions (for X/Y forms) */
  megaEvolutions?: MegaEvolution[];
  /** List of all alternate forms (Rotom, Castform, etc.) */
  alternateForms?: AlternateForm[];
  /** Common competitive sets with usage data */
  commonSets: CompetitiveSet[];
}

// ─── Moves ──────────────────────────────────────────────────────

/** Move damage category */
export type MoveCategory = 'Physical' | 'Special' | 'Status';

/** Move targeting mode in doubles */
export type MoveTarget =
  | 'single'
  | 'self'
  | 'all-adjacent'
  | 'all-opponents'
  | 'all-allies'
  | 'field'
  | 'team';

/** Tags for categorizing moves by properties */
export type MoveTag =
  | 'spread' | 'priority' | 'contact' | 'sound' | 'pulse'
  | 'ball' | 'slicing' | 'punch' | 'bite' | 'setup' | 'hazard'
  | 'recovery' | 'pivot' | 'weather' | 'terrain' | 'screen'
  | 'status' | 'protect' | 'recoil';

/**
 * Complete move data entry.
 * Loaded from moves.json.
 */
export interface Move {
  name: string;
  type: PokemonType;
  category: MoveCategory;
  /** Base power (null for status moves) */
  power: number | null;
  /** Accuracy percentage (null for moves that can't miss) */
  accuracy: number | null;
  pp: number;
  /** Priority bracket (-7 to +5, 0 is normal) */
  priority: number;
  /** Whether the move makes contact */
  contact: boolean;
  description: string;
  targets: MoveTarget;
  /** Categorization tags for filtering */
  tags: MoveTag[];
}

// ─── Abilities ──────────────────────────────────────────────────

export interface Ability {
  name: string;
  description: string;
  /** Whether this ability sees competitive use */
  competitive: boolean;
}

// ─── Items ──────────────────────────────────────────────────────

export type ItemCategory = 'offensive' | 'defensive' | 'utility' | 'mega-stone' | 'berry';

export interface Item {
  name: string;
  description: string;
  category: ItemCategory;
}

// ─── Natures ────────────────────────────────────────────────────

/**
 * Nature data. Neutral natures have both increased and decreased as null.
 * Stat modifiers: increased stat gets ×1.1, decreased stat gets ×0.9
 */
export interface Nature {
  name: string;
  /** Stat that gets +10% (null for neutral natures) */
  increased: StatName | null;
  /** Stat that gets -10% (null for neutral natures) */
  decreased: StatName | null;
}

// ─── Game Metadata ──────────────────────────────────────────────

export interface GameMeta {
  gameName: string;
  regulation: string;
  regulationDates: string;
  format: string;
  totalPokemon: number;
  totalMegas: number;
  lastUpdated: string;
  version: string;
}

// ─── Type Chart ─────────────────────────────────────────────────

/**
 * The type effectiveness chart.
 * Outer key = attacking type, inner key = defending type.
 * Value = damage multiplier (2, 1, 0.5, or 0)
 */
export type TypeChart = Record<PokemonType, Record<PokemonType, number>>;

// ─── Defensive Profile ──────────────────────────────────────────

/**
 * Result of calculating a Pokémon's defensive type matchups.
 * Used by the Type Calculator and Team Analysis features.
 */
export interface DefensiveProfile {
  /** Types that deal 4× damage (dual type only) */
  quad: PokemonType[];
  /** Types that deal 2× damage */
  double: PokemonType[];
  /** Types that deal 0.5× damage */
  half: PokemonType[];
  /** Types that deal 0.25× damage (dual type only) */
  quarter: PokemonType[];
  /** Types that deal 0× damage */
  immune: PokemonType[];
}

// ─── Offensive Profile ──────────────────────────────────────────

export interface OffensiveProfile {
  /** Types this type hits for 2× damage */
  superEffective: PokemonType[];
  /** Types this type hits for 0.5× damage */
  notVeryEffective: PokemonType[];
  /** Types this type hits for 0× damage */
  noEffect: PokemonType[];
}
