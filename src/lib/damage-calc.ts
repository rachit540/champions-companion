import type { Pokemon, Move } from '../types/pokemon';
import { getCombinedEffectiveness } from './type-calc';

/**
 * Calculates a quick damage estimation of an attacker using a move against a defender.
 * All computations assume standard competitive Level 50 stats.
 */
export function estimateDamage(
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  isAttackerMega: boolean = false,
  isDefenderMega: boolean = false
): {
  minPercent: number;
  maxPercent: number;
  description: string;
  label: string;
  isOHKO: boolean;
  is2HKO: boolean;
} {
  // 1. Get active stats
  const atkStats = isAttackerMega && attacker.megaEvolution
    ? attacker.megaEvolution.baseStats
    : attacker.baseStats;

  const defStats = isDefenderMega && defender.megaEvolution
    ? defender.megaEvolution.baseStats
    : defender.baseStats;

  const atkTypes = isAttackerMega && attacker.megaEvolution
    ? attacker.megaEvolution.types
    : attacker.types;

  const defTypes = isDefenderMega && defender.megaEvolution
    ? defender.megaEvolution.types
    : defender.types;

  // 2. Determine move category and stats
  const isSpecial = move.category === 'Special';

  if (move.category === 'Status' || move.power === null) {
    return { minPercent: 0, maxPercent: 0, description: 'Status move, deals no direct damage.', label: 'N/A', isOHKO: false, is2HKO: false };
  }

  // 3. Level 50 stat estimation:
  // We assume standard competitive configurations:
  // - Attacker: max offensive EV (252) and matching positive nature (+10%)
  // - Defender: typical bulk EV spread (252 HP, 0 Def/SpDef for sweepers, or 252 Def/SpDef for walls)
  const isAttackerSweeper = attacker.suggestedRoles.some(r => r.includes('Sweeper') || r.includes('Attacker'));
  const isDefenderWall = defender.suggestedRoles.some(r => r.includes('Wall') || r.includes('Tank') || r.includes('Pivot'));

  // Calculate actual offensive stat (Level 50)
  const baseAtk = isSpecial ? atkStats.spAtk : atkStats.attack;
  // Sweep/Attacker has 252 EV & positive nature
  const rawAtkStat = isAttackerSweeper 
    ? Math.floor((baseAtk + 52) * 1.1) 
    : (baseAtk + 52); // default max EV neutral nature

  // Apply basic items boosts (Choice items, Life Orb)
  let itemBoost = 1.0;
  if (isAttackerSweeper) {
    // Guess item
    if (isSpecial) {
      itemBoost = 1.3; // Choice Specs / Life Orb average multiplier
    } else {
      itemBoost = 1.3; // Choice Band / Life Orb average
    }
  }
  const attackerStat = Math.floor(rawAtkStat * itemBoost);

  // Calculate actual defensive HP and Defense (Level 50)
  const baseDef = isSpecial ? defStats.spDef : defStats.defense;
  const defenderHP = isDefenderWall ? (defStats.hp + 107) : (defStats.hp + 75); // 252 HP vs 0 HP EVs
  const defenderDef = isDefenderWall 
    ? Math.floor((baseDef + 52) * 1.1) 
    : (baseDef + 36); // 252 EV positive vs 0 EV neutral

  // 4. Core Level 50 Damage Formula
  // Damage = (((2 * Level / 5 + 2) * Power * A/D) / 50 + 2) * Modifier
  // Level = 50 -> (2 * 50 / 5 + 2) = 22
  const baseDamage = Math.floor(((22 * move.power * (attackerStat / defenderDef)) / 50) + 2);

  // 5. Modifiers
  // STAB
  const hasStab = atkTypes.some(t => t === move.type);
  const stabMod = hasStab ? 1.5 : 1.0;

  // Type effectiveness
  const typeMod = getCombinedEffectiveness(defTypes, move.type);

  if (typeMod === 0) {
    return { minPercent: 0, maxPercent: 0, description: `Immune: ${defender.name} is immune to ${move.type} attacks.`, label: '0%', isOHKO: false, is2HKO: false };
  }

  // Combined modifiers (excluding random roll)
  const modTotal = stabMod * typeMod;
  
  // Calculate Min and Max rolls (0.85 to 1.00)
  const maxDmg = Math.floor(baseDamage * modTotal);
  const minDmg = Math.floor(baseDamage * modTotal * 0.85);

  const minPercent = Math.round((minDmg / defenderHP) * 100);
  const maxPercent = Math.round((maxDmg / defenderHP) * 100);

  // 6. Summary description
  let label = `${minPercent}% – ${maxPercent}%`;
  let isOHKO = minPercent >= 100;
  let is2HKO = minPercent * 2 >= 100;

  let description = '';
  if (minPercent >= 100) {
    description = `Guaranteed OHKO (One-Hit KO) on ${defender.name}.`;
  } else if (maxPercent >= 100) {
    description = `Potential OHKO on ${defender.name} (${Math.round((maxPercent - 100) * 2)}% chance).`;
  } else if (minPercent * 2 >= 100) {
    description = `Guaranteed 2HKO (Two-Hit KO) on ${defender.name}.`;
  } else if (maxPercent * 2 >= 100) {
    description = `Potential 2HKO on ${defender.name}.`;
  } else {
    const hitsNeeded = Math.ceil(100 / maxPercent);
    description = `Deals moderate damage. Likely a ${hitsNeeded}-Hit KO.`;
  }

  return {
    minPercent,
    maxPercent,
    description,
    label,
    isOHKO,
    is2HKO,
  };
}
