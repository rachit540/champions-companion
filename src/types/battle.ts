/**
 * Battle Time type definitions.
 * Defines the shape of battle session data, predictions,
 * and the live battle assistant state.
 */

import type { Pokemon } from './pokemon';
import type { ThreatLevel } from './team';

// ─── Battle Session ─────────────────────────────────────────────

/**
 * A live battle session.
 * Created when the user enters Battle Time mode.
 */
export interface BattleSession {
  id: string;
  /** ID of the saved team being used */
  teamId: string;
  /** The 6 opponent Pokémon (filled as user enters them) */
  opponentTeam: (Pokemon | null)[];
  /** Free-text battle notes */
  notes: BattleNote[];
  /** When the session started */
  startedAt: string;
  /** When the session ended (null if still active) */
  endedAt: string | null;
  /** The analysis result (generated after all 6 opponents entered) */
  analysis: BattleAnalysis | null;
  /** End-of-battle review (filled after battle) */
  review: BattleReview | null;
}

// ─── Battle Note ────────────────────────────────────────────────

export interface BattleNote {
  id: string;
  text: string;
  timestamp: string;
  /** Optional tag for categorizing notes */
  tag?: 'item' | 'move' | 'ability' | 'tera' | 'ev' | 'general';
}

// ─── Archetype Detection ────────────────────────────────────────

export type TeamArchetype =
  | 'Rain'
  | 'Sun'
  | 'Sand'
  | 'Snow'
  | 'Hyper Offense'
  | 'Bulky Offense'
  | 'Balance'
  | 'Stall'
  | 'Trick Room'
  | 'Tailwind'
  | 'Screens'
  | 'Hazard Stack'
  | 'VoltTurn';

export interface ArchetypeMatch {
  archetype: TeamArchetype;
  /** Confidence percentage (0-100) */
  confidence: number;
  /** Why this archetype was detected */
  reasons: string[];
}

// ─── Lead Prediction ────────────────────────────────────────────

export type LeadType = 'safe' | 'aggressive' | 'anti-lead';

export interface LeadRecommendation {
  /** The recommended Pokémon to lead with */
  pokemon: Pokemon;
  type: LeadType;
  /** Explanation of why this lead is recommended */
  reasons: string[];
}

export interface OpponentLeadPrediction {
  pokemon: Pokemon;
  /** Likelihood percentage (0-100) */
  likelihood: number;
  reasons: string[];
}

// ─── Set Prediction ─────────────────────────────────────────────

export interface PredictedSet {
  /** Predicted item */
  item: string;
  /** Predicted ability */
  ability: string;
  /** Predicted moves */
  moves: string[];
  /** Overall confidence (0-100) */
  confidence: number;
}

export interface OpponentPokemonAnalysis {
  pokemon: Pokemon;
  /** Predicted competitive set */
  predictedSet: PredictedSet;
  /** Alternative sets if multiple exist */
  alternativeSets: PredictedSet[];
  /** Danger level against my team */
  threatLevel: ThreatLevel;
  /** Why it's dangerous */
  threatReasons: string[];
  /** My best switch-in against this Pokémon */
  bestSwitchIn: string;
  /** Alternative switch-in */
  altSwitchIn: string;
  /** Risky but possible switch-in */
  riskySwitchIn: string;
}

// ─── Hazard Prediction ──────────────────────────────────────────

export type HazardLikelihood = 'likely' | 'possible' | 'unlikely';

export interface HazardPrediction {
  hazard: string;
  likelihood: HazardLikelihood;
  /** Which opposing Pokémon would set it */
  setter: string;
}

// ─── Setup Prediction ───────────────────────────────────────────

export interface SetupPrediction {
  /** The setup move (e.g., "Dragon Dance") */
  move: string;
  /** The Pokémon that uses it */
  pokemon: string;
  /** How dangerous the setup is */
  dangerLevel: ThreatLevel;
}

// ─── Win Condition ──────────────────────────────────────────────

export interface WinCondition {
  /** The Pokémon that is the win condition */
  pokemon: string;
  /** How to achieve the win condition */
  conditions: string[];
  /** What needs to happen first */
  prerequisites: string[];
}

// ─── Battle Plan ────────────────────────────────────────────────

export interface BattlePlan {
  earlyGame: string[];
  midGame: string[];
  lateGame: string[];
}

// ─── Threat Alert ───────────────────────────────────────────────

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface ThreatAlert {
  message: string;
  severity: AlertSeverity;
  /** Which opposing Pokémon this alert relates to */
  relatedPokemon?: string;
}

// ─── Sacrifice Recommendation ───────────────────────────────────

export interface SacrificeRecommendation {
  /** Which team member to sacrifice */
  pokemon: string;
  /** Why they're the best sacrifice */
  reasons: string[];
}

// ─── Complete Battle Analysis ───────────────────────────────────

/**
 * Full analysis generated when Battle Time processes
 * both my team and the opponent's team.
 */
export interface BattleAnalysis {
  /** Detected opponent archetypes with confidence */
  archetypes: ArchetypeMatch[];
  /** My recommended leads */
  myLeads: LeadRecommendation[];
  /** Predicted opponent leads */
  opponentLeads: OpponentLeadPrediction[];
  /** Analysis of each opponent Pokémon */
  opponentAnalysis: OpponentPokemonAnalysis[];
  /** Hazard predictions */
  hazards: HazardPrediction[];
  /** Setup sweeper warnings */
  setups: SetupPrediction[];
  /** My win condition */
  myWinCondition: WinCondition;
  /** Opponent's likely win condition */
  opponentWinCondition: WinCondition;
  /** Battle plan (early/mid/late) */
  plan: BattlePlan;
  /** Dynamic threat alerts */
  alerts: ThreatAlert[];
  /** Sacrifice recommendation */
  sacrifice: SacrificeRecommendation;
}

// ─── End-of-Battle Review ───────────────────────────────────────

export interface BattleReview {
  /** Did the user win? (null if not recorded) */
  result: 'win' | 'loss' | null;
  /** MVP of my team */
  mvp: string;
  /** Biggest mistake */
  biggestMistake: string;
  /** Best play */
  bestPlay: string;
  /** Missed opportunities */
  missedOpportunities: string[];
  /** Threats handled well */
  threatsHandledWell: string[];
  /** Threats handled poorly */
  threatsHandledPoorly: string[];
  /** Suggested improvements */
  suggestedImprovements: string[];
  /** Weaknesses exposed */
  weaknessesExposed: string[];
  /** Battle score (0-100) */
  score: number;
}
