import type { Team, TeamSlot, TeamAnalysis, TeamStats, TypeCoverageEntry, OffensiveCoverageEntry, TeamScore, ThreatEntry, SynergyEntry, SpeedTierEntry, TeamSuggestion, ThreatLevel } from '../types/team';
import type { Pokemon, PokemonType, Move } from '../types/pokemon';
import { ALL_TYPES } from '../types/pokemon';
import { getCombinedEffectiveness, getTypeEffectiveness, calculateBST } from './type-calc';

// Standard speed reference tiers for meta comparison
const META_SPEED_TIERS = [
  { name: 'Regieleki (Max Speed)', speed: 277 },
  { name: 'Deoxys-Speed (Max Speed)', speed: 255 },
  { name: 'Dragapult (Max Speed)', speed: 213 },
  { name: 'Iron Bundle (Max Speed)', speed: 206 },
  { name: 'Chien-Pao (Max Speed)', speed: 205 },
  { name: 'Roaring Moon (Max Speed)', speed: 188 },
  { name: 'Sneasler (Max Speed)', speed: 189 },
  { name: 'Tornadus (Max Speed)', speed: 179 },
  { name: 'Garchomp (Max Speed)', speed: 169 },
  { name: 'Base 100 (Max Speed)', speed: 167 },
  { name: 'Base 90 (Max Speed)', speed: 156 },
  { name: 'Base 80 (Max Speed)', speed: 145 },
  { name: 'Kingambit (Max Speed)', speed: 112 },
  { name: 'Torkoal (Min Speed/Trick Room)', speed: 22 },
];

/**
 * Main function to calculate all analysis results for a team.
 */
export function analyzeTeam(
  team: Team,
  allPokemon: Pokemon[],
  allMoves: Move[]
): TeamAnalysis {
  // Get active slots (where a Pokemon is selected)
  const activeSlots = team.slots.filter((slot) => slot.pokemon !== null) as (TeamSlot & { pokemon: Pokemon })[];

  const stats = calculateTeamStats(activeSlots);
  const weaknesses = calculateWeaknesses(activeSlots);
  const offensiveCoverage = calculateOffensiveCoverage(activeSlots, allMoves);
  const synergies = calculateSynergies(activeSlots, allMoves);
  const speedTiers = calculateSpeedTiers(activeSlots);
  const threats = calculateThreats(activeSlots, allPokemon, allMoves);
  const score = calculateTeamScore(activeSlots, stats, weaknesses, offensiveCoverage, synergies);
  const suggestions = calculateSuggestions(activeSlots, allPokemon, allMoves, weaknesses, offensiveCoverage, score.overall);

  return {
    stats,
    weaknesses,
    offensiveCoverage,
    score,
    threats,
    synergies,
    speedTiers,
    suggestions,
  };
}

/**
 * Calculate team averages for base stats.
 */
function calculateTeamStats(activeSlots: (TeamSlot & { pokemon: Pokemon })[]): TeamStats {
  if (activeSlots.length === 0) {
    return { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0, physicalBulk: 0, specialBulk: 0, bst: 0 };
  }

  const count = activeSlots.length;
  let hp = 0, attack = 0, defense = 0, spAtk = 0, spDef = 0, speed = 0;
  let physicalBulk = 0, specialBulk = 0;

  activeSlots.forEach((slot) => {
    // Resolve baseStats based on whether it is Mega or regular
    const base = slot.isMega && slot.pokemon.megaEvolution 
      ? slot.pokemon.megaEvolution.baseStats 
      : slot.pokemon.baseStats;
      
    hp += base.hp;
    attack += base.attack;
    defense += base.defense;
    spAtk += base.spAtk;
    spDef += base.spDef;
    speed += base.speed;
    
    // Approximation of bulks: HP * Def and HP * SpDef
    physicalBulk += (base.hp * base.defense);
    specialBulk += (base.hp * base.spDef);
  });

  const stats: TeamStats = {
    hp: Math.round(hp / count),
    attack: Math.round(attack / count),
    defense: Math.round(defense / count),
    spAtk: Math.round(spAtk / count),
    spDef: Math.round(spDef / count),
    speed: Math.round(speed / count),
    physicalBulk: Math.round(physicalBulk / count),
    specialBulk: Math.round(specialBulk / count),
    bst: 0,
  };
  
  stats.bst = calculateBST(stats);
  return stats;
}

/**
 * Calculate defensive weaknesses and resistances.
 */
function calculateWeaknesses(activeSlots: (TeamSlot & { pokemon: Pokemon })[]): TypeCoverageEntry[] {
  return ALL_TYPES.map((type) => {
    let weakCount = 0;
    let resistCount = 0;
    let immuneCount = 0;
    let neutralCount = 0;
    
    const weakPokemon: string[] = [];
    const resistPokemon: string[] = [];
    const immunePokemon: string[] = [];

    activeSlots.forEach((slot) => {
      const types = slot.isMega && slot.pokemon.megaEvolution 
        ? slot.pokemon.megaEvolution.types 
        : slot.pokemon.types;

      const eff = getCombinedEffectiveness(types, type);
      const name = slot.pokemon.name;

      if (eff > 1) {
        weakCount++;
        weakPokemon.push(name);
      } else if (eff === 0) {
        immuneCount++;
        immunePokemon.push(name);
      } else if (eff < 1) {
        resistCount++;
        resistPokemon.push(name);
      } else {
        neutralCount++;
      }
    });

    return {
      type,
      weakCount,
      resistCount,
      immuneCount,
      neutralCount,
      weakPokemon,
      resistPokemon,
      immunePokemon,
    };
  });
}

/**
 * Calculate what types are covered super effectively by the team's attacks.
 */
function calculateOffensiveCoverage(
  activeSlots: (TeamSlot & { pokemon: Pokemon })[],
  allMoves: Move[]
): OffensiveCoverageEntry[] {
  return ALL_TYPES.map((type) => {
    const coveredBy: string[] = [];

    activeSlots.forEach((slot) => {
      // Find types of attacks this slot has
      const typesSet = new Set<PokemonType>();
      
      // Add STAB types
      const currentTypes = slot.isMega && slot.pokemon.megaEvolution 
        ? slot.pokemon.megaEvolution.types 
        : slot.pokemon.types;
      currentTypes.forEach(t => typesSet.add(t));

      // Add selected moves' types
      slot.moves.forEach((moveName) => {
        const moveData = allMoves.find(m => m.name.toLowerCase() === moveName.toLowerCase());
        if (moveData && moveData.category !== 'Status') {
          typesSet.add(moveData.type);
        }
      });

      // Check if any of these attack types can hit 'type' def super effectively
      let hitsSE = false;
      for (const atkType of typesSet) {
        if (getTypeEffectiveness(atkType, type) === 2) {
          hitsSE = true;
          break;
        }
      }

      if (hitsSE) {
        coveredBy.push(slot.pokemon.name);
      }
    });

    return {
      type,
      coverageCount: coveredBy.length,
      coveredBy,
      isCovered: coveredBy.length > 0,
    };
  });
}

/**
 * Detect team strategies and strategic synergies.
 */
function calculateSynergies(
  activeSlots: (TeamSlot & { pokemon: Pokemon })[],
  _allMoves: Move[]
): SynergyEntry[] {
  const synergies: SynergyEntry[] = [];

  // Core 1: Fire/Water/Grass Core
  const fireCount = activeSlots.filter(s => s.pokemon.types.includes('Fire')).length;
  const waterCount = activeSlots.filter(s => s.pokemon.types.includes('Water')).length;
  const grassCount = activeSlots.filter(s => s.pokemon.types.includes('Grass')).length;
  
  let fwgStatus: 'complete' | 'partial' | 'missing' = 'missing';
  let fwgMissing = '';
  if (fireCount > 0 && waterCount > 0 && grassCount > 0) {
    fwgStatus = 'complete';
  } else if ((fireCount > 0 && waterCount > 0) || (fireCount > 0 && grassCount > 0) || (waterCount > 0 && grassCount > 0)) {
    fwgStatus = 'partial';
    fwgMissing = fireCount === 0 ? 'Fire Type' : waterCount === 0 ? 'Water Type' : 'Grass Type';
  } else if (fireCount > 0 || waterCount > 0 || grassCount > 0) {
    fwgStatus = 'partial';
    fwgMissing = 'Needs 2 more types to form FWG core';
  }

  synergies.push({
    name: 'Fire / Water / Grass Core',
    description: 'A classic defensive and offensive synergy core that covers each other\'s weaknesses.',
    status: fwgStatus,
    members: activeSlots.filter(s => s.pokemon.types.some(t => ['Fire', 'Water', 'Grass'].includes(t))).map(s => s.pokemon.name),
    missing: fwgMissing,
  });

  // Core 2: Fantasy Core (Dragon / Fairy / Steel)
  const dragonCount = activeSlots.filter(s => s.pokemon.types.includes('Dragon')).length;
  const fairyCount = activeSlots.filter(s => s.pokemon.types.includes('Fairy')).length;
  const steelCount = activeSlots.filter(s => s.pokemon.types.includes('Steel')).length;

  let dfsStatus: 'complete' | 'partial' | 'missing' = 'missing';
  let dfsMissing = '';
  if (dragonCount > 0 && fairyCount > 0 && steelCount > 0) {
    dfsStatus = 'complete';
  } else if ((dragonCount > 0 && fairyCount > 0) || (dragonCount > 0 && steelCount > 0) || (fairyCount > 0 && steelCount > 0)) {
    dfsStatus = 'partial';
    dfsMissing = dragonCount === 0 ? 'Dragon Type' : fairyCount === 0 ? 'Fairy Type' : 'Steel Type';
  }

  synergies.push({
    name: 'Dragon / Fairy / Steel Core',
    description: 'One of the strongest competitive type cores, blending high defensive resists (Steel) with offensive threats.',
    status: dfsStatus,
    members: activeSlots.filter(s => s.pokemon.types.some(t => ['Dragon', 'Fairy', 'Steel'].includes(t))).map(s => s.pokemon.name),
    missing: dfsMissing,
  });

  // Strategy 1: Speed Control (Tailwind, Trick Room, Icy Wind, Thunder Wave)
  const speedControlMembers: string[] = [];
  
  activeSlots.forEach((slot) => {
    let contributes = false;
    // Check moves
    if (slot.moves.some(m => ['Tailwind', 'Trick Room', 'Icy Wind', 'Thunder Wave', 'Electroweb', 'Glaciate'].includes(m))) {
      contributes = true;
    }
    // Check abilities
    if (slot.ability === 'Prankster' && slot.pokemon.moves.includes('Tailwind')) {
      contributes = true;
    }
    if (contributes) {
      speedControlMembers.push(slot.pokemon.name);
    }
  });

  synergies.push({
    name: 'Speed Control Strategy',
    description: 'Methods to dictate turn order (Tailwind, Trick Room, paralysis, speed drop spread moves).',
    status: speedControlMembers.length >= 2 ? 'complete' : speedControlMembers.length === 1 ? 'partial' : 'missing',
    members: speedControlMembers,
    missing: speedControlMembers.length === 0 ? 'Add Tailwind or Trick Room setters' : 'Add secondary speed control options',
  });

  // Strategy 2: Weather Synergies
  let weatherStatus: 'complete' | 'partial' | 'missing' = 'missing';
  let weatherName = 'Weather Strategy';
  const weatherMembers: string[] = [];
  let weatherMissing = 'Weather setter or weather abusers';

  const setters = activeSlots.filter(s => ['Drizzle', 'Drought', 'Sand Stream', 'Snow Warning'].includes(s.ability));
  if (setters.length > 0) {
    const mainSetter = setters[0];
    const setterAbility = mainSetter.ability;
    weatherMembers.push(mainSetter.pokemon.name);
    
    // Detect abusers
    let abuserAbilities: string[] = [];
    if (setterAbility === 'Drizzle') {
      weatherName = 'Rain Strategy';
      abuserAbilities = ['Swift Swim', 'Rain Dish', 'Hydration', 'Dry Skin'];
    } else if (setterAbility === 'Drought') {
      weatherName = 'Sun Strategy';
      abuserAbilities = ['Chlorophyll', 'Solar Power', 'Protosynthesis'];
    } else if (setterAbility === 'Sand Stream') {
      weatherName = 'Sand Strategy';
      abuserAbilities = ['Sand Rush', 'Sand Force', 'Sand Veil'];
    } else if (setterAbility === 'Snow Warning') {
      weatherName = 'Snow Strategy';
      abuserAbilities = ['Slush Rush', 'Ice Body', 'Snow Cloak'];
    }

    const abusers = activeSlots.filter(s => s.pokemon.name !== mainSetter.pokemon.name && (abuserAbilities.includes(s.ability) || s.pokemon.abilities.includes(s.ability)));
    abusers.forEach(a => weatherMembers.push(a.pokemon.name));

    if (abusers.length > 0) {
      weatherStatus = 'complete';
      weatherMissing = '';
    } else {
      weatherStatus = 'partial';
      weatherMissing = `Add abusers with abilities like: ${abuserAbilities.join(', ')}`;
    }
  }

  synergies.push({
    name: weatherName,
    description: 'Exploiting weather conditions (Sun, Rain, Sand, Snow) to double speeds or boost attack powers.',
    status: weatherStatus,
    members: weatherMembers,
    missing: weatherMissing,
  });

  // Strategy 3: VoltTurn (U-turn / Volt Switch / Parting Shot)
  const pivotMembers = activeSlots.filter(s => s.moves.some(m => ['U-turn', 'Volt Switch', 'Parting Shot', 'Flip Turn'].includes(m))).map(s => s.pokemon.name);
  synergies.push({
    name: 'VoltTurn Momentum Core',
    description: 'Pivoting moves (U-turn, Volt Switch, Parting Shot) to cycle Intimidates and maintain board control.',
    status: pivotMembers.length >= 2 ? 'complete' : pivotMembers.length === 1 ? 'partial' : 'missing',
    members: pivotMembers,
    missing: pivotMembers.length === 0 ? 'Needs moves like U-turn, Volt Switch, or Parting Shot' : 'Add a second pivot to form a cycling core',
  });

  return synergies;
}

/**
 * Sort team members and meta threats to build a speed hierarchy.
 */
function calculateSpeedTiers(activeSlots: (TeamSlot & { pokemon: Pokemon })[]): SpeedTierEntry[] {
  const list: SpeedTierEntry[] = [];

  // Add team members
  activeSlots.forEach((slot) => {
    const base = slot.isMega && slot.pokemon.megaEvolution 
      ? slot.pokemon.megaEvolution.baseStats.speed 
      : slot.pokemon.baseStats.speed;
      
    // Calculate actual stat values:
    // Min Speed (0 EVs, Neutral Nature, level 50) = Base + 20
    // Max Speed (252 EVs, Positive Nature, level 50) = Math.floor((Base + 52) * 1.1)
    const minSpeed = base + 20;
    const maxSpeed = Math.floor((base + 52) * 1.1);
    
    list.push({
      name: slot.pokemon.name,
      baseSpeed: base,
      isTeamMember: true,
      minSpeed,
      maxSpeed,
      notes: slot.moves.includes('Tailwind') ? ['Has Tailwind support'] : [],
    });
  });

  // Add meta references
  META_SPEED_TIERS.forEach((tier) => {
    // Only add if not duplicate name
    if (!list.some(item => item.name === tier.name)) {
      list.push({
        name: tier.name,
        baseSpeed: 0, // Not applicable for reference
        isTeamMember: false,
        minSpeed: tier.speed,
        maxSpeed: tier.speed,
        notes: [],
      });
    }
  });

  // Sort descending by maxSpeed
  return list.sort((a, b) => b.maxSpeed - a.maxSpeed);
}

/**
 * Scans the full database for Pokemon that threaten the team, ranking them.
 */
function calculateThreats(
  activeSlots: (TeamSlot & { pokemon: Pokemon })[],
  allPokemon: Pokemon[],
  allMoves: Move[]
): ThreatEntry[] {
  if (activeSlots.length === 0) return [];

  const threatsList: ThreatEntry[] = [];

  // Narrow scan to fully evolved/legendary competitive Pokemon in database
  const potentialThreats = allPokemon.filter(p => p.isFullyEvolved || p.isLegendary);

  potentialThreats.forEach((opponent) => {
    let threatPoints = 0;
    const reasons: string[] = [];
    const suggestedAnswers: string[] = [];

    // Analyze how opponent matchups against each team member
    activeSlots.forEach((slot) => {
      const myTypes = slot.isMega && slot.pokemon.megaEvolution 
        ? slot.pokemon.megaEvolution.types 
        : slot.pokemon.types;

      // 1. Check if opponent hits me super effectively (STAB check)
      let opponentStabSe = false;
      opponent.types.forEach((oppType) => {
        const eff = getCombinedEffectiveness(myTypes, oppType);
        if (eff >= 2) {
          opponentStabSe = true;
          threatPoints += (eff === 4 ? 40 : 20); // Massive threat for 4x weaknesses
        }
      });
      if (opponentStabSe) {
        reasons.push(`Hits ${slot.pokemon.name} super-effectively with STAB moves.`);
      }

      // 2. Check if I can hit opponent super effectively
      let iCanHitSe = false;
      const myAtkTypes = new Set<PokemonType>([...myTypes]);
      slot.moves.forEach((moveName) => {
        const mData = allMoves.find(m => m.name.toLowerCase() === moveName.toLowerCase());
        if (mData && mData.category !== 'Status') myAtkTypes.add(mData.type);
      });

      const oppTypes = opponent.megaEvolution 
        ? opponent.megaEvolution.types 
        : opponent.types;

      for (const myAtkType of myAtkTypes) {
        if (getCombinedEffectiveness(oppTypes, myAtkType) >= 2) {
          iCanHitSe = true;
          break;
        }
      }

      // If I can't hit them hard, threat goes up
      if (!iCanHitSe) {
        threatPoints += 15;
        reasons.push(`${slot.pokemon.name} lacks super-effective damage coverage against it.`);
      } else {
        // If this team member CAN hit the threat super effectively, it's an answer!
        suggestedAnswers.push(slot.pokemon.name);
      }
    });

    // 3. Outspeeding check
    const oppSpeed = opponent.megaEvolution ? opponent.megaEvolution.baseStats.speed : opponent.baseStats.speed;
    let outspeedsCount = 0;
    activeSlots.forEach((slot) => {
      const mySpeed = slot.isMega && slot.pokemon.megaEvolution 
        ? slot.pokemon.megaEvolution.baseStats.speed 
        : slot.pokemon.baseStats.speed;
      if (oppSpeed > mySpeed) outspeedsCount++;
    });

    if (outspeedsCount >= Math.ceil(activeSlots.length / 2)) {
      threatPoints += 15;
      reasons.push(`Outspeeds ${outspeedsCount}/${activeSlots.length} of your team members.`);
    }

    // Determine threat level (1 to 5)
    if (threatPoints >= 60) {
      let level: ThreatLevel = 1;
      if (threatPoints >= 120) level = 5;
      else if (threatPoints >= 100) level = 4;
      else if (threatPoints >= 80) level = 3;
      else level = 2;

      // Filter duplicate reasons
      const uniqueReasons = Array.from(new Set(reasons)).slice(0, 3);
      
      threatsList.push({
        pokemon: opponent,
        level,
        reasons: uniqueReasons,
        suggestedAnswers: Array.from(new Set(suggestedAnswers)),
      });
    }
  });

  // Sort threats by level descending, then by BST
  return threatsList
    .sort((a, b) => {
      if (b.level !== a.level) return b.level - a.level;
      return calculateBST(b.pokemon.baseStats) - calculateBST(a.pokemon.baseStats);
    })
    .slice(0, 5); // Return top 5 threats
}

/**
 * Calculate team strategic scores.
 */
function calculateTeamScore(
  activeSlots: (TeamSlot & { pokemon: Pokemon })[],
  stats: TeamStats,
  weaknesses: TypeCoverageEntry[],
  offensiveCoverage: OffensiveCoverageEntry[],
  synergies: SynergyEntry[]
): TeamScore {
  if (activeSlots.length === 0) {
    return {
      offense: 0, offenseReason: 'Add Pokemon to see score',
      defense: 0, defenseReason: 'Add Pokemon to see score',
      speedControl: 0, speedControlReason: 'Add Pokemon to see score',
      coverage: 0, coverageReason: 'Add Pokemon to see score',
      consistency: 0, consistencyReason: 'Add Pokemon to see score',
      overall: 0,
    };
  }

  // --- 1. OFFENSE SCORE (Max 100) ---
  // Based on average attack stats, STAB matching, and physical/special split
  const avgOffenseStat = Math.max(stats.attack, stats.spAtk);
  let offenseScore = Math.min(100, Math.round((avgOffenseStat / 130) * 100));
  
  // Penalize if all physical or all special (lack of split)
  const physicalAttackers = activeSlots.filter(s => s.pokemon.suggestedRoles.includes('Physical Sweeper') || s.pokemon.baseStats.attack > s.pokemon.baseStats.spAtk).length;
  const specialAttackers = activeSlots.filter(s => s.pokemon.suggestedRoles.includes('Special Sweeper') || s.pokemon.baseStats.spAtk > s.pokemon.baseStats.attack).length;
  let offenseReason = 'Good offensive stats with a good physical/special split.';
  
  if (physicalAttackers === activeSlots.length || specialAttackers === activeSlots.length) {
    offenseScore -= 15;
    offenseReason = 'Lack of physical/special balance. Opponent walls can easily shut down your entire team.';
  }

  // --- 2. DEFENSE SCORE (Max 100) ---
  // Based on weakness overlap and defensive bulk
  let defenseScore = 100;
  
  // Overlapping weaknesses penalty: If 3+ Pokemon are weak to the same type, deduct points
  let overlapsCount = 0;
  weaknesses.forEach((w) => {
    if (w.weakCount >= 3) {
      defenseScore -= 15;
      overlapsCount++;
    }
  });

  let defenseReason = 'No major overlapping weaknesses detected.';
  if (overlapsCount > 0) {
    defenseScore = Math.max(20, defenseScore);
    defenseReason = `Critical overlapping weaknesses! ${overlapsCount} types can hit 3 or more of your members super-effectively.`;
  }

  // --- 3. SPEED CONTROL (Max 100) ---
  // Based on speed tiers, priority moves, and speed control synergies
  const speedSynergy = synergies.find(s => s.name === 'Speed Control Strategy');
  let speedControlScore = 40; // Default baseline
  let speedControlReason = 'Add priority moves or speed-control moves (Tailwind/Trick Room) to dictate turn order.';

  if (speedSynergy) {
    if (speedSynergy.status === 'complete') {
      speedControlScore = 95;
      speedControlReason = 'Excellent speed control options with Tailwind or Trick Room cores.';
    } else if (speedSynergy.status === 'partial') {
      speedControlScore = 70;
      speedControlReason = 'Partial speed control. Consider adding a backup Tailwind/Trick Room setter.';
    }
  }

  // --- 4. COVERAGE SCORE (Max 100) ---
  // Percentage of types hit super effectively
  const coveredTypes = offensiveCoverage.filter(o => o.isCovered).length;
  const coverageScore = Math.round((coveredTypes / 18) * 100);
  const uncoveredTypes = offensiveCoverage.filter(o => !o.isCovered).map(o => o.type);
  const coverageReason = uncoveredTypes.length === 0 
    ? 'Perfect offensive coverage! You can hit all 18 types super-effectively.'
    : `Hits ${coveredTypes}/18 types super-effectively. Lacks coverage for: ${uncoveredTypes.slice(0, 3).join(', ')}`;

  // --- 5. CONSISTENCY (Max 100) ---
  // Based on role balance (sweepers, support, tank/walls)
  let consistencyScore = 50;
  const supports = activeSlots.filter(s => s.pokemon.suggestedRoles.includes('Support') || s.pokemon.suggestedRoles.includes('Utility')).length;
  const attackers = activeSlots.filter(s => s.pokemon.suggestedRoles.includes('Physical Sweeper') || s.pokemon.suggestedRoles.includes('Special Sweeper') || s.pokemon.suggestedRoles.includes('Setup Sweeper')).length;

  let consistencyReason = 'Good balance of sweepers, supports, and bulky pivots.';
  if (activeSlots.length >= 4) {
    if (attackers >= 4) {
      consistencyScore = 60;
      consistencyReason = 'Hyper offensive team. High burst damage but vulnerable to stall and weather controls.';
    } else if (supports === 0) {
      consistencyScore = 45;
      consistencyReason = 'No support units. Your sweepers lack screens, redirection (Follow Me), or speed buffers.';
    } else if (supports >= 3) {
      consistencyScore = 55;
      consistencyReason = 'Passive build. Too many support units may result in insufficient damage output.';
    } else {
      consistencyScore = 90;
    }
  }

  // Weighted average
  // Offense (25%), Defense (25%), Speed Control (20%), Coverage (15%), Consistency (15%)
  const overall = Math.round(
    offenseScore * 0.25 +
    defenseScore * 0.25 +
    speedControlScore * 0.20 +
    coverageScore * 0.15 +
    consistencyScore * 0.15
  );

  return {
    offense: offenseScore, offenseReason,
    defense: defenseScore, defenseReason,
    speedControl: speedControlScore, speedControlReason,
    coverage: coverageScore, coverageReason,
    consistency: consistencyScore, consistencyReason,
    overall,
  };
}

/**
 * Calculates swap suggestions to improve the team.
 */
function calculateSuggestions(
  activeSlots: (TeamSlot & { pokemon: Pokemon })[],
  allPokemon: Pokemon[],
  _allMoves: Move[],
  weaknesses: TypeCoverageEntry[],
  offensiveCoverage: OffensiveCoverageEntry[],
  currentScore: number
): TeamSuggestion[] {
  if (activeSlots.length < 3) return [];

  const suggestions: TeamSuggestion[] = [];

  // 1. Find the type with the worst defensive overlap (most weaknesses)
  const sortedWeaknesses = [...weaknesses].sort((a, b) => b.weakCount - a.weakCount);
  const worstWeakness = sortedWeaknesses[0];

  // 2. Find the type with no offensive coverage (gaps)
  const uncoveredTypes = offensiveCoverage.filter(o => !o.isCovered).map(o => o.type);

  if (worstWeakness && worstWeakness.weakCount >= 3) {
    // We have a severe defensive weakness. Let's suggest replacing a weak Pokemon
    // with a Pokemon that resists or is immune to this type, and has a high meta rating.
    const weakName = worstWeakness.weakPokemon[0];
    const weakSlot = activeSlots.find(s => s.pokemon.name === weakName);
    
    if (weakSlot) {
      // Find a replacement that resists worstWeakness.type and hits uncoveredTypes SE if possible
      const candidates = allPokemon.filter((cand) => {
        // Must be fully evolved/competitive
        if (!cand.isFullyEvolved && !cand.isLegendary) return false;
        // Don't suggest a Pokemon already on the team
        if (activeSlots.some(s => s.pokemon.name === cand.name)) return false;
        
        // Matchup
        const candTypes = cand.megaEvolution ? cand.megaEvolution.types : cand.types;
        const eff = getCombinedEffectiveness(candTypes, worstWeakness.type);
        return eff < 1; // Resists or immune
      });

      if (candidates.length > 0) {
        // Select the one with the best BST
        candidates.sort((a, b) => calculateBST(b.baseStats) - calculateBST(a.baseStats));
        const bestCandidate = candidates[0];

        suggestions.push({
          replaceName: weakName,
          replacement: bestCandidate,
          reasons: [
            `Replaces ${weakName} to fix the severe team weakness to ${worstWeakness.type}.`,
            `${bestCandidate.name} resists or is immune to ${worstWeakness.type} and brings high base stats.`,
          ],
          scoreImprovement: Math.min(15, 100 - currentScore),
        });
      }
    }
  }

  // Fallback: If no suggestion yet, try to cover an uncovered type
  if (suggestions.length === 0 && uncoveredTypes.length > 0 && activeSlots.length > 0) {
    const targetType = uncoveredTypes[0];
    // Suggest replacing the weakest member (lowest BST) with someone who covers targetType
    const sortedTeam = [...activeSlots].sort((a, b) => {
      const bstA = calculateBST(a.isMega && a.pokemon.megaEvolution ? a.pokemon.megaEvolution.baseStats : a.pokemon.baseStats);
      const bstB = calculateBST(b.isMega && b.pokemon.megaEvolution ? b.pokemon.megaEvolution.baseStats : b.pokemon.baseStats);
      return bstA - bstB;
    });

    const worstMember = sortedTeam[0];
    
    // Find candidates that cover targetType super effectively
    const candidates = allPokemon.filter((cand) => {
      if (!cand.isFullyEvolved && !cand.isLegendary) return false;
      if (activeSlots.some(s => s.pokemon.name === cand.name)) return false;

      // Can hit targetType super-effectively with STAB
      const candTypes = cand.megaEvolution ? cand.megaEvolution.types : cand.types;
      return candTypes.some(t => getTypeEffectiveness(t, targetType) === 2);
    });

    if (candidates.length > 0) {
      candidates.sort((a, b) => calculateBST(b.baseStats) - calculateBST(a.baseStats));
      const bestCandidate = candidates[0];

      suggestions.push({
        replaceName: worstMember.pokemon.name,
        replacement: bestCandidate,
        reasons: [
          `Replaces ${worstMember.pokemon.name} to add missing offensive coverage against ${targetType} types.`,
          `${bestCandidate.name} can deal super-effective damage to ${targetType} with STAB moves.`,
        ],
        scoreImprovement: Math.min(8, 100 - currentScore),
      });
    }
  }

  return suggestions.slice(0, 2);
}
