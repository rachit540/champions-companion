import type { Team, TeamSlot, ThreatLevel } from '../types/team';
import type { Pokemon, Move } from '../types/pokemon';
import type { 
  BattleAnalysis, 
  ArchetypeMatch, 
  LeadRecommendation, 
  OpponentLeadPrediction, 
  OpponentPokemonAnalysis, 
  HazardPrediction, 
  SetupPrediction, 
  WinCondition, 
  BattlePlan, 
  ThreatAlert, 
  SacrificeRecommendation, 
  PredictedSet 
} from '../types/battle';
import { getCombinedEffectiveness } from './type-calc';
import { estimateDamage } from './damage-calc';

/**
 * Main live battle analyzer. Runs when both teams are set.
 * Returns a complete tactical report for the user.
 */
export function analyzeBattle(
  myTeam: Team,
  opponentTeam: (Pokemon | null)[],
  allMoves: Move[]
): BattleAnalysis {
  // Filter active members
  const myActive = myTeam.slots.filter(s => s.pokemon !== null) as (TeamSlot & { pokemon: Pokemon })[];
  const oppActive = opponentTeam.filter(p => p !== null) as Pokemon[];

  // 1. Archetype Detection
  const archetypes = detectArchetypes(oppActive);

  // 2. Predict Opponent Leads
  const opponentLeads = predictOpponentLeads(oppActive);

  // 3. Recommending my Leads
  const myLeads = recommendMyLeads(myActive, opponentLeads, allMoves);

  // 4. Opponent Pokemon Sets & Threat Matchup
  const opponentAnalysis = analyzeOpponents(myActive, oppActive, allMoves);

  // 5. Hazards & Setup sweepers
  const hazards = predictHazards(oppActive);
  const setups = predictSetups(oppActive);

  // 6. Win Conditions
  const myWinCondition = determineMyWinCondition(myActive, oppActive);
  const opponentWinCondition = determineOpponentWinCondition(myActive, oppActive);

  // 7. Tactical plan
  const plan = compileBattlePlan(myLeads, opponentLeads, oppActive, setups);

  // 8. Alerts
  const alerts = generateAlerts(oppActive, hazards, setups);

  // 9. Sacrifice recommendation
  const sacrifice = recommendSacrifice(myActive, oppActive);

  return {
    archetypes,
    myLeads,
    opponentLeads,
    opponentAnalysis,
    hazards,
    setups,
    myWinCondition,
    opponentWinCondition,
    plan,
    alerts,
    sacrifice,
  };
}

/**
 * Heuristics to detect opponent archetype.
 */
function detectArchetypes(oppActive: Pokemon[]): ArchetypeMatch[] {
  const matches: ArchetypeMatch[] = [];
  const count = oppActive.length;
  if (count === 0) return [];

  // Weather check
  const rainSetters = oppActive.filter(p => p.abilities.includes('Drizzle') || p.hiddenAbility === 'Drizzle');
  const sunSetters = oppActive.filter(p => p.abilities.includes('Drought') || p.hiddenAbility === 'Drought');

  if (rainSetters.length > 0) {
    const reasons = [`Has rain setter: ${rainSetters.map(p => p.name).join(', ')}.`];
    const swiftSwimmers = oppActive.filter(p => p.abilities.includes('Swift Swim') || p.hiddenAbility === 'Swift Swim');
    if (swiftSwimmers.length > 0) reasons.push(`Has Swift Swim speed abusers: ${swiftSwimmers.map(p => p.name).join(', ')}.`);
    matches.push({
      archetype: 'Rain',
      confidence: rainSetters.length > 0 && swiftSwimmers.length > 0 ? 95 : 70,
      reasons,
    });
  }

  if (sunSetters.length > 0) {
    const reasons = [`Has sun setter: ${sunSetters.map(p => p.name).join(', ')}.`];
    const solarPower = oppActive.filter(p => p.abilities.includes('Solar Power') || p.hiddenAbility === 'Solar Power' || p.abilities.includes('Chlorophyll') || p.hiddenAbility === 'Chlorophyll');
    if (solarPower.length > 0) reasons.push(`Has Sun-boosting abusers: ${solarPower.map(p => p.name).join(', ')}.`);
    matches.push({
      archetype: 'Sun',
      confidence: sunSetters.length > 0 && solarPower.length > 0 ? 95 : 70,
      reasons,
    });
  }

  // Setup/strategy check
  const trickRoomUsers = oppActive.filter(p => p.moves.includes('Trick Room'));
  const slowMons = oppActive.filter(p => p.baseStats.speed <= 55).length;
  if (trickRoomUsers.length > 0) {
    matches.push({
      archetype: 'Trick Room',
      confidence: slowMons >= 3 ? 90 : 65,
      reasons: [
        `Has Trick Room setter: ${trickRoomUsers.map(p => p.name).join(', ')}.`,
        `Roster contains ${slowMons} slow-tier Pokémon (<55 Speed).`,
      ],
    });
  }

  const tailwindSetters = oppActive.filter(p => p.moves.includes('Tailwind'));
  if (tailwindSetters.length > 0) {
    matches.push({
      archetype: 'Tailwind',
      confidence: 80,
      reasons: [`Contains Tailwind speed-control setters: ${tailwindSetters.map(p => p.name).join(', ')}.`],
    });
  }

  const screensUsers = oppActive.filter(p => p.moves.includes('Reflect') || p.moves.includes('Light Screen'));
  if (screensUsers.length > 0) {
    matches.push({
      archetype: 'Screens',
      confidence: 75,
      reasons: [`Contains screen support units: ${screensUsers.map(p => p.name).join(', ')}.`],
    });
  }

  // Pivot check
  const pivotMons = oppActive.filter(p => p.moves.some(m => ['U-turn', 'Volt Switch', 'Parting Shot', 'Flip Turn'].includes(m)));
  if (pivotMons.length >= 2) {
    matches.push({
      archetype: 'VoltTurn',
      confidence: 85,
      reasons: [`Contains multiple pivoting scouts: ${pivotMons.map(p => p.name).join(', ')} for momentum-based cycling.`],
    });
  }

  // Bulky Offense / Hyper Offense baseline fallback
  const fastSweepCount = oppActive.filter(p => p.suggestedRoles.some(r => r.includes('Sweeper')) && p.baseStats.speed >= 95).length;
  if (fastSweepCount >= 3) {
    matches.push({
      archetype: 'Hyper Offense',
      confidence: Math.round((fastSweepCount / count) * 100),
      reasons: [`Roster contains ${fastSweepCount} fast sweeper units designed for high early-game pressure.`],
    });
  } else {
    matches.push({
      archetype: 'Balance',
      confidence: 60,
      reasons: ['No extreme weather or setup patterns detected. Team uses standard role distribution.'],
    });
  }

  // Sort confidence descending
  return matches.sort((a, b) => b.confidence - a.confidence).slice(0, 3);
}

/**
 * Predict likely opponent leads.
 */
function predictOpponentLeads(oppActive: Pokemon[]): OpponentLeadPrediction[] {
  if (oppActive.length === 0) return [];
  const list: OpponentLeadPrediction[] = [];

  oppActive.forEach((p) => {
    let likelihood = 20; // base
    const reasons: string[] = [];

    // Leads typically have Fake Out, weather abilities, or screen setups
    if (p.moves.includes('Fake Out')) {
      likelihood += 35;
      reasons.push('Has access to Fake Out for early-game flinch pressure.');
    }
    if (p.abilities.some(a => ['Intimidate', 'Drizzle', 'Drought', 'Sand Stream', 'Snow Warning'].includes(a)) || 
        ['Intimidate', 'Drizzle', 'Drought', 'Sand Stream', 'Snow Warning'].includes(p.hiddenAbility || '')) {
      likelihood += 25;
      reasons.push('Has entry ability (Intimidate or Weather) which triggers on lead.');
    }
    if (p.moves.some(m => ['Tailwind', 'Reflect', 'Light Screen', 'Stealth Rock', 'Spikes'].includes(m))) {
      likelihood += 20;
      reasons.push('Can establish early-game hazards, screens, or speed-control Tailwind.');
    }
    if (p.suggestedRoles.includes('Support')) {
      likelihood += 10;
      reasons.push('Support utility roles are frequently matched in leads.');
    }

    if (likelihood > 25) {
      list.push({
        pokemon: p,
        likelihood: Math.min(95, likelihood),
        reasons,
      });
    }
  });

  // Default to speed if no specific leads
  if (list.length === 0) {
    oppActive.slice(0, 3).forEach((p) => {
      list.push({
        pokemon: p,
        likelihood: 40,
        reasons: ['Fast pivot or attacker suitable for scouting leads.'],
      });
    });
  }

  return list.sort((a, b) => b.likelihood - a.likelihood).slice(0, 3);
}

/**
 * Recommend my leads based on predicted opponent leads.
 */
function recommendMyLeads(
  myActive: (TeamSlot & { pokemon: Pokemon })[],
  opponentLeads: OpponentLeadPrediction[],
  allMoves: Move[]
): LeadRecommendation[] {
  if (myActive.length === 0) return [];
  
  const recs: LeadRecommendation[] = [];
  const predictedOppLeads = opponentLeads.map(l => l.pokemon);

  // 1. Safe Lead: Someone with Fake Out, pivoting, or solid dual type defences
  const safeLeads = myActive.filter(s => 
    s.moves.includes('Fake Out') || 
    s.moves.some(m => ['U-turn', 'Volt Switch', 'Parting Shot'].includes(m)) ||
    s.pokemon.suggestedRoles.includes('Support')
  );
  if (safeLeads.length > 0) {
    recs.push({
      pokemon: safeLeads[0].pokemon,
      type: 'safe',
      reasons: [
        'Excellent scouting options with pivoting moves or Fake Out pressure.',
        'Controls momentum and allows safe switching once threat leads are revealed.',
      ],
    });
  } else {
    recs.push({
      pokemon: myActive[0].pokemon,
      type: 'safe',
      reasons: ['Solid bulk and utility to check most incoming leads.'],
    });
  }

  // 2. Anti-Lead: Someone who can heavily damage (OHKO/2HKO) the predicted opponent leads
  let antiLeadCandidate = myActive[0].pokemon;
  let bestAntiScore = -1;
  let antiReasons: string[] = [];

  myActive.forEach((slot) => {
    let score = 0;
    const itemReasons: string[] = [];
    
    predictedOppLeads.forEach((opp) => {
      let bestDamageText = '';
      let bestDamageScore = 0;

      slot.moves.forEach((moveName) => {
        const moveObj = allMoves.find(m => m.name === moveName);
        if (moveObj && moveObj.power) {
          const dmg = estimateDamage(slot.pokemon, opp, moveObj, slot.isMega, false);
          
          let moveScore = 0;
          if (dmg.isOHKO) moveScore = 3;
          else if (dmg.is2HKO) moveScore = 1;

          // Bonus if we outspeed
          if (slot.pokemon.baseStats.speed > opp.baseStats.speed) {
            moveScore += 1;
          }

          if (moveScore > bestDamageScore) {
            bestDamageScore = moveScore;
            if (dmg.isOHKO) {
              bestDamageText = `Guarantees an OHKO on ${opp.name} with ${moveName}.`;
            } else if (dmg.is2HKO) {
              bestDamageText = `Can 2HKO ${opp.name} with ${moveName}.`;
            }
          }
        }
      });

      if (bestDamageScore > 0) {
        score += bestDamageScore;
        itemReasons.push(bestDamageText);
      }
    });

    if (score > bestAntiScore) {
      bestAntiScore = score;
      antiLeadCandidate = slot.pokemon;
      antiReasons = itemReasons;
    }
  });

  if (bestAntiScore > 0) {
    recs.push({
      pokemon: antiLeadCandidate,
      type: 'anti-lead',
      reasons: [
        `Directly threatens predicted opponent leads with high damage.`,
        ...antiReasons,
      ],
    });
  }

  // 3. Aggressive Lead: Fast sweepers or boost/setup sweepers
  const aggressiveLeads = myActive.filter(s => 
    s.pokemon.suggestedRoles.includes('Setup Sweeper') || 
    s.pokemon.suggestedRoles.includes('Physical Sweeper') ||
    s.pokemon.suggestedRoles.includes('Special Sweeper')
  );
  if (aggressiveLeads.length > 0) {
    recs.push({
      pokemon: aggressiveLeads[0].pokemon,
      type: 'aggressive',
      reasons: [
        'High damage sweep potential. Forces immediate defensive swaps from the opponent.',
        'Exploits speed advantage before screens or hazards can be set up.',
      ],
    });
  }

  return recs;
}

/**
 * Build predictions and calculations for opponent matchup.
 */
function analyzeOpponents(
  myActive: (TeamSlot & { pokemon: Pokemon })[],
  oppActive: Pokemon[],
  _allMoves: Move[]
): OpponentPokemonAnalysis[] {
  return oppActive.map((opp) => {
    // 1. Predict Set
    const predictedSet = predictSet(opp);

    // 2. Calculate threat level
    let threatPoints = 0;
    const threatReasons: string[] = [];

    myActive.forEach((slot) => {
      const myTypes = slot.isMega && slot.pokemon.megaEvolution ? slot.pokemon.megaEvolution.types : slot.pokemon.types;
      
      // Opponent STAB check
      opp.types.forEach((oppType) => {
        if (getCombinedEffectiveness(myTypes, oppType) >= 2) {
          threatPoints += 20;
          threatReasons.push(`Can hit your ${slot.pokemon.name} super-effectively with STAB.`);
        }
      });
    });

    let threatLevel: ThreatLevel = 1;
    if (threatPoints >= 60) threatLevel = 5;
    else if (threatPoints >= 45) threatLevel = 4;
    else if (threatPoints >= 30) threatLevel = 3;
    else if (threatPoints >= 15) threatLevel = 2;

    // 3. Switching Suggestions
    let bestSwitchIn = 'No safe switch-in';
    let altSwitchIn = 'N/A';
    let riskySwitchIn = 'N/A';
    let bestResistCount = 0;

    myActive.forEach((slot) => {
      const myTypes = slot.isMega && slot.pokemon.megaEvolution ? slot.pokemon.megaEvolution.types : slot.pokemon.types;
      let resistsAllStab = true;
      let resistCount = 0;

      opp.types.forEach((oppType) => {
        const eff = getCombinedEffectiveness(myTypes, oppType);
        if (eff >= 1) {
          resistsAllStab = false;
        } else {
          resistCount++;
        }
      });

      if (resistsAllStab && resistCount > bestResistCount) {
        bestResistCount = resistCount;
        riskySwitchIn = altSwitchIn;
        altSwitchIn = bestSwitchIn !== 'No safe switch-in' ? bestSwitchIn : 'N/A';
        bestSwitchIn = slot.pokemon.name;
      }
    });

    if (bestSwitchIn === 'No safe switch-in' && myActive.length > 0) {
      bestSwitchIn = myActive[0].pokemon.name; // fallback default
    }

    return {
      pokemon: opp,
      predictedSet,
      alternativeSets: [],
      threatLevel,
      threatReasons: Array.from(new Set(threatReasons)).slice(0, 2),
      bestSwitchIn,
      altSwitchIn,
      riskySwitchIn,
    };
  });
}

/**
 * Predict item, ability and moveset based on database commonSets.
 */
function predictSet(opp: Pokemon): PredictedSet {
  if (opp.commonSets && opp.commonSets.length > 0) {
    const set = opp.commonSets[0];
    return {
      item: set.item,
      ability: set.ability,
      moves: set.moves,
      confidence: Math.round(set.usage * 100),
    };
  }

  // Fallback default set
  return {
    item: 'Sitrus Berry',
    ability: opp.abilities[0] || 'Unknown',
    moves: opp.moves.slice(0, 4),
    confidence: 50,
  };
}

/**
 * Predict entry hazard setters.
 */
function predictHazards(oppActive: Pokemon[]): HazardPrediction[] {
  const hazards: HazardPrediction[] = [];
  const moves = ['Stealth Rock', 'Spikes', 'Toxic Spikes', 'Sticky Web'];

  oppActive.forEach((p) => {
    moves.forEach((h) => {
      if (p.moves.includes(h)) {
        hazards.push({
          hazard: h,
          likelihood: 'likely',
          setter: p.name,
        });
      }
    });
  });

  return hazards;
}

/**
 * Predict setup moves.
 */
function predictSetups(oppActive: Pokemon[]): SetupPrediction[] {
  const setups: SetupPrediction[] = [];
  const moves = ['Swords Dance', 'Dragon Dance', 'Nasty Plot', 'Calm Mind', 'Bulk Up', 'Quiver Dance', 'Shell Smash'];

  oppActive.forEach((p) => {
    moves.forEach((m) => {
      if (p.moves.includes(m)) {
        setups.push({
          move: m,
          pokemon: p.name,
          dangerLevel: p.baseStats.speed >= 90 ? 4 : 3,
        });
      }
    });
  });

  return setups;
}

/**
 * Determine players sweep conditions.
 */
function determineMyWinCondition(
  myActive: (TeamSlot & { pokemon: Pokemon })[],
  oppActive: Pokemon[]
): WinCondition {
  if (myActive.length === 0) {
    return { pokemon: 'N/A', conditions: [], prerequisites: [] };
  }

  // Select the fastest setup sweeper or heavy attacker
  const sweepers = myActive.filter(s => 
    s.pokemon.suggestedRoles.includes('Setup Sweeper') || 
    s.pokemon.suggestedRoles.includes('Physical Sweeper') || 
    s.pokemon.suggestedRoles.includes('Special Sweeper')
  );

  const mainSweeper = sweepers.length > 0 ? sweepers[0].pokemon : myActive[0].pokemon;
  
  // Find key defensive walls on opponent's team that block it
  const blocks: string[] = [];
  oppActive.forEach((opp) => {
    // If opp has high defence and resists my sweeper STABs
    const oppTypes = opp.megaEvolution ? opp.megaEvolution.types : opp.types;
    let resistsStab = true;
    mainSweeper.types.forEach((t) => {
      if (getCombinedEffectiveness(oppTypes, t) >= 1) resistsStab = false;
    });

    if (resistsStab) {
      blocks.push(opp.name);
    }
  });

  const conditions = [
    `Set up status boosts (e.g. Swords Dance, Tailwind) to prepare ${mainSweeper.name} for late-game sweep.`,
  ];
  if (blocks.length > 0) {
    conditions.push(`Ensure you preserve health on counters before attempting to sweep.`);
  }

  return {
    pokemon: mainSweeper.name,
    conditions,
    prerequisites: blocks.length > 0 
      ? [`Eliminate or wear down: ${blocks.join(', ')} before clearing.`]
      : ['Clear speed controls or priority threats.'],
  };
}

/**
 * Determine opponent win condition.
 */
function determineOpponentWinCondition(
  _myActive: (TeamSlot & { pokemon: Pokemon })[],
  oppActive: Pokemon[]
): WinCondition {
  if (oppActive.length === 0) {
    return { pokemon: 'N/A', conditions: [], prerequisites: [] };
  }

  // Opponent sweeper
  const sweepers = oppActive.filter(p => p.suggestedRoles.some(r => r.includes('Sweeper')));
  const oppSweeper = sweepers.length > 0 ? sweepers[0] : oppActive[0];

  return {
    pokemon: oppSweeper.name,
    conditions: [
      `Opponent wants to clear speed control block and enable ${oppSweeper.name} to setup.`,
    ],
    prerequisites: [
      `Watch out for setup turns or screens setup that shields ${oppSweeper.name}.`,
    ],
  };
}

/**
 * Compiles early/mid/late game battle plan text lists.
 */
function compileBattlePlan(
  myLeads: LeadRecommendation[],
  opponentLeads: OpponentLeadPrediction[],
  oppActive: Pokemon[],
  setups: SetupPrediction[]
): BattlePlan {
  const plan: BattlePlan = {
    earlyGame: ['Lead with your safe options to scout item sets.'],
    midGame: ['Establish Tailwind or screens to buffer damage.'],
    lateGame: ['Preserve late-game cleaner and target low HP sweep candidates.'],
  };

  if (myLeads.length > 0 && opponentLeads.length > 0) {
    const recommended = myLeads.find(l => l.type === 'safe') || myLeads[0];
    const predicted = opponentLeads[0].pokemon;
    plan.earlyGame = [
      `Lead with ${recommended.pokemon.name} to establish momentum against opponent's predicted ${predicted.name}.`,
      'Do not reveal your main sweep condition until their counters are weakened.',
    ];
  }

  if (setups.length > 0) {
    plan.midGame.push(`Prioritize stopping setup sweepers like ${setups.map(s => s.pokemon).join(', ')} with Taunt or status moves.`);
  }
  
  if (oppActive.length > 0) {
    plan.lateGame.push('Ensure priority attackers are dealt with before sending in sweepers.');
  }

  return plan;
}

/**
 * Generates warning list of threat alerts.
 */
function generateAlerts(
  oppActive: Pokemon[],
  hazards: HazardPrediction[],
  setups: SetupPrediction[]
): ThreatAlert[] {
  const alerts: ThreatAlert[] = [];

  hazards.forEach((h) => {
    alerts.push({
      message: `Opponent has potential hazard setter: ${h.setter} (${h.hazard}). Prepare Defog/Rapid Spin.`,
      severity: 'warning',
      relatedPokemon: h.setter,
    });
  });

  setups.forEach((s) => {
    alerts.push({
      message: `Setup danger: ${s.pokemon} runs ${s.move}. Do not give them free setup turns!`,
      severity: s.dangerLevel >= 4 ? 'critical' : 'warning',
      relatedPokemon: s.pokemon,
    });
  });

  // Mega check
  const megas = oppActive.filter(p => p.megaEvolution !== null);
  megas.forEach((m) => {
    alerts.push({
      message: `${m.name} can Mega Evolve. Be ready for stat boosts and ability changes.`,
      severity: 'info',
      relatedPokemon: m.name,
    });
  });

  return alerts;
}

/**
 * Recommend sacrifice candidates.
 */
function recommendSacrifice(
  myActive: (TeamSlot & { pokemon: Pokemon })[],
  _oppActive: Pokemon[]
): SacrificeRecommendation {
  if (myActive.length === 0) {
    return { pokemon: 'N/A', reasons: [] };
  }

  // Select the lowest BST regular Pokemon or support unit whose utility is exhausted
  const sorted = [...myActive].sort((a, b) => {
    const aBST = calculateBST(a.pokemon);
    const bBST = calculateBST(b.pokemon);
    return aBST - bstModifier(a) - (bBST - bstModifier(b));
  });

  const candidate = sorted[0].pokemon;

  return {
    pokemon: candidate.name,
    reasons: [
      'Has the lowest offensive damage potential to sweep the remaining match.',
      'Acts as a defensive shield to bring in your main sweepers with clean momentum.',
    ],
  };
}

function calculateBST(p: Pokemon): number {
  return p.baseStats.hp + p.baseStats.attack + p.baseStats.defense + p.baseStats.spAtk + p.baseStats.spDef + p.baseStats.speed;
}

function bstModifier(slot: TeamSlot & { pokemon: Pokemon }): number {
  // Boost sweepers and mega evolutions so they are not sacrificed first
  let score = 0;
  if (slot.isMega) score += 100;
  if (slot.pokemon.suggestedRoles.some(r => r.includes('Sweeper'))) score += 50;
  return score;
}
