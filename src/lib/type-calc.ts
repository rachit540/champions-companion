/**
 * Type Effectiveness Calculation Engine
 * 
 * Provides functions to calculate type matchups for both
 * offensive and defensive scenarios, including dual types.
 * This is the mathematical core used by the Type Chart page,
 * Team Builder analysis, and Battle Time predictions.
 */

import typeChartData from '../data/type-chart.json';
import type { PokemonType, TypeChart, DefensiveProfile, OffensiveProfile } from '../types/pokemon';
import { ALL_TYPES } from '../types/pokemon';

/** The loaded type effectiveness chart */
const typeChart = typeChartData as TypeChart;

/**
 * Get the effectiveness multiplier for a single attack type vs defense type.
 * @returns 2 (super effective), 1 (normal), 0.5 (not very effective), 0 (immune)
 */
export function getTypeEffectiveness(attackType: PokemonType, defenseType: PokemonType): number {
  return typeChart[attackType]?.[defenseType] ?? 1;
}

/**
 * Calculate the combined defensive multiplier for a dual-type Pokémon
 * against a single attacking type.
 * 
 * Example: Water/Ground vs Electric = 0 (Ground is immune)
 * Example: Water/Ground vs Grass = 2 × 2 = 4 (4× weakness)
 * 
 * @param types - Array of one or two defending types
 * @param attackType - The incoming attack type
 * @returns Combined multiplier (4, 2, 1, 0.5, 0.25, or 0)
 */
export function getCombinedEffectiveness(
  types: PokemonType[],
  attackType: PokemonType
): number {
  return types.reduce((multiplier, defType) => {
    return multiplier * getTypeEffectiveness(attackType, defType);
  }, 1);
}

/**
 * Calculate the full defensive profile for a Pokémon's type(s).
 * Groups all 18 attack types by their effectiveness multiplier.
 * 
 * @param types - The defending Pokémon's type(s)
 * @returns DefensiveProfile with quad/double/half/quarter/immune arrays
 */
export function getDefensiveProfile(types: PokemonType[]): DefensiveProfile {
  const profile: DefensiveProfile = {
    quad: [],
    double: [],
    half: [],
    quarter: [],
    immune: [],
  };

  for (const attackType of ALL_TYPES) {
    const multiplier = getCombinedEffectiveness(types, attackType);

    if (multiplier === 0) {
      profile.immune.push(attackType);
    } else if (multiplier === 0.25) {
      profile.quarter.push(attackType);
    } else if (multiplier === 0.5) {
      profile.half.push(attackType);
    } else if (multiplier === 2) {
      profile.double.push(attackType);
    } else if (multiplier === 4) {
      profile.quad.push(attackType);
    }
    // multiplier === 1 → neutral, not stored
  }

  return profile;
}

/**
 * Calculate the offensive profile for a single attacking type.
 * Shows what this type is super effective, not very effective,
 * and immune against.
 * 
 * @param attackType - The attack type to analyze
 * @returns OffensiveProfile with categorized defending types
 */
export function getOffensiveProfile(attackType: PokemonType): OffensiveProfile {
  const profile: OffensiveProfile = {
    superEffective: [],
    notVeryEffective: [],
    noEffect: [],
  };

  for (const defType of ALL_TYPES) {
    const multiplier = getTypeEffectiveness(attackType, defType);

    if (multiplier === 2) {
      profile.superEffective.push(defType);
    } else if (multiplier === 0.5) {
      profile.notVeryEffective.push(defType);
    } else if (multiplier === 0) {
      profile.noEffect.push(defType);
    }
  }

  return profile;
}

/**
 * Get the CSS class name for a type badge.
 * @param type - Pokémon type name
 * @returns CSS class string like "type-badge-fire"
 */
export function getTypeBadgeClass(type: PokemonType): string {
  return `type-badge type-badge-${type.toLowerCase()}`;
}

/**
 * Get the CSS color variable for a Pokémon type.
 * @param type - Pokémon type name
 * @returns CSS variable reference like "var(--color-type-fire)"
 */
export function getTypeColor(type: PokemonType): string {
  return `var(--color-type-${type.toLowerCase()})`;
}

/**
 * Get a human-readable description of a multiplier.
 * @param multiplier - The damage multiplier
 * @returns Description string like "Super Effective (4×)"
 */
export function getEffectivenessLabel(multiplier: number): string {
  if (multiplier === 0) return 'Immune';
  if (multiplier === 0.25) return '¼× Resistant';
  if (multiplier === 0.5) return '½× Resistant';
  if (multiplier === 1) return 'Neutral';
  if (multiplier === 2) return '2× Weak';
  if (multiplier === 4) return '4× Weak';
  return `${multiplier}×`;
}

/**
 * Calculate Base Stat Total (BST) for a Pokémon.
 */
export function calculateBST(stats: { hp: number; attack: number; defense: number; spAtk: number; spDef: number; speed: number }): number {
  return stats.hp + stats.attack + stats.defense + stats.spAtk + stats.spDef + stats.speed;
}
