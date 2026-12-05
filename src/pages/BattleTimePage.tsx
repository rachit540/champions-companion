import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useVoiceCoach } from '../hooks/useVoiceCoach';
import { 
  Swords, 
  Trash2, 
  Plus, 
  ShieldAlert, 
  X,
  Search,
  HelpCircle,
  Clock,
  Play,
  Save,
  Undo,
  CheckSquare,
  Volume2,
  VolumeX,
  Mic,
  Maximize2,
  Minimize2,
  MonitorPlay
} from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useTeamStore } from '../stores/team-store';
import { useBattleStore } from '../stores/battle-store';
import { analyzeBattle } from '../lib/battle-engine';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { searchPokemon } from '../lib/search';
import { getTypeColor, getCombinedEffectiveness } from '../lib/type-calc';
import { estimateDamage } from '../lib/damage-calc';
import { ScreenSharePanel } from '../components/livecoach/ScreenSharePanel';
import type { Pokemon } from '../types/pokemon';
import type { BattleNote, BattleReview } from '../types/battle';

export const BattleTimePage: React.FC = () => {
  const { pokemon, moves } = usePokemonStore();
  const { teams, currentTeam } = useTeamStore();
  const { 
    activeSession, 
    history, 
    startBattle, 
    updateOpponentSlot, 
    addNote, 
    deleteNote, 
    setAnalysis, 
    saveReviewAndEnd, 
    cancelBattle, 
    deleteHistoryItem, 
    clearHistory 
  } = useBattleStore();

  // Search & Selector overlay modal state
  const [activeOpponentIndex, setActiveOpponentIndex] = useState<number | null>(null);
  const [pokemonSearch, setPokemonSearch] = useState('');

  // Live Coach layout states
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isCompactMode, setIsCompactMode] = useState(false);

  // Optimized Voice Coach hook – handles debounce, cooldown, cleanup
  const {
    voiceEnabled,
    setVoiceEnabled,
    selectedVoice,
    setSelectedVoice,
    voices,
    speakNow,
    queueCoachUpdate,
    silence,
    isSpeaking,
  } = useVoiceCoach({ debounceMs: 800, cooldownSec: 8, speechRate: 1.15 });

  // Popular Meta Pokémon list for quick entry
  const metaNames = useMemo(() => [
    'Incineroar', 'Flutter Mane', 'Kingambit', 'Rillaboom', 'Urshifu', 
    'Chien-Pao', 'Amoonguss', 'Tornadus', 'Gholdengo', 'Ogerpon', 
    'Dragonite', 'Landorus', 'Iron Hands', 'Pelipper'
  ], []);

  const metaPokemon = useMemo(() => {
    return pokemon.filter(p => metaNames.includes(p.name));
  }, [pokemon, metaNames]);
  
  // Review modal state
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewResult, setReviewResult] = useState<'win' | 'loss'>('win');
  const [reviewMvp, setReviewMvp] = useState('');
  const [biggestMistake, setBiggestMistake] = useState('');
  const [bestPlay, setBestPlay] = useState('');
  const [battleScore, setBattleScore] = useState(70);

  // Live Note states
  const [noteText, setNoteText] = useState('');
  const [noteTag, setNoteTag] = useState<BattleNote['tag']>('general');

  // Live Field State tracking
  type FieldStatus = 'bench' | 'field' | 'fainted';
  const [myFieldState, setMyFieldState] = useState<Record<number, FieldStatus>>({});
  const [oppFieldState, setOppFieldState] = useState<Record<number, FieldStatus>>({});

  const toggleFieldState = (id: number, isMine: boolean) => {
    const setState = isMine ? setMyFieldState : setOppFieldState;
    setState(prev => {
      const current = prev[id] || 'bench';
      // If fainted, clicking it might revive to bench, but let's just cycle bench <-> field
      if (current === 'fainted') return prev; // Cannot toggle if fainted
      
      const newStatus = current === 'bench' ? 'field' : 'bench';
      return { ...prev, [id]: newStatus };
    });
  };

  const markFainted = (id: number, isMine: boolean) => {
    const setState = isMine ? setMyFieldState : setOppFieldState;
    setState(prev => ({ ...prev, [id]: 'fainted' }));
  };

  // Pre-battle checklist state
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    'Reviewed opponent team composition': false,
    'Identified opponent archetype': false,
    'Planned lead selection': false,
    'Identified primary win condition': false,
    'Checked for Trick Room indicators': false,
    'Noted weather/terrain setters': false,
    'Identified priority move threats': false,
    'Planned switch-in rotations': false,
  });
  const [showChecklist, setShowChecklist] = useState(true);

  const toggleChecklistItem = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Load target team for active session
  const activeTeam = useMemo(() => {
    if (!activeSession) return null;
    return teams.find(t => t.id === activeSession.teamId) || currentTeam;
  }, [activeSession, teams, currentTeam]);

  // Build a lookup: Pokemon ID → the 4 moves the user actually selected in the team builder
  const teamSlotMoves = useMemo(() => {
    const map = new Map<number, string[]>();
    if (!activeTeam) return map;
    activeTeam.slots.forEach(slot => {
      if (slot.pokemon && slot.moves && slot.moves.length > 0) {
        map.set(slot.pokemon.id, slot.moves);
      }
    });
    return map;
  }, [activeTeam]);

  // Compute live analysis when active session opponent team changes
  const analysis = useMemo(() => {
    if (!activeSession || !activeTeam) return null;
    return analyzeBattle(activeTeam, activeSession.opponentTeam, moves);
  }, [activeSession?.opponentTeam, activeTeam, moves]);

  // 1. Recommended Bring 4 Squad from my team against opponent
  const recommendedBring4 = useMemo(() => {
    if (!activeTeam || !activeSession) return [];
    const slots = activeTeam.slots.filter(s => s.pokemon !== null);
    const oppActive = activeSession.opponentTeam.filter(p => p !== null);
    if (oppActive.length === 0) return slots.slice(0, 4).map(s => s.pokemon!);
    
    const scoredSlots = slots.map(slot => {
      const p = slot.pokemon!;
      let score = 0;
      
      const selectedMoves = teamSlotMoves.get(p.id) || [];
      
      oppActive.forEach(opp => {
        // Defensive: Do we resist their STAB types?
        opp.types.forEach(oppType => {
          if (getCombinedEffectiveness(p.types, oppType) >= 2) {
            score -= 1.5;
          } else if (getCombinedEffectiveness(p.types, oppType) <= 0.5) {
            score += 1.5;
          }
        });
        
        // Offensive: Do our ACTUAL moves hit them hard?
        selectedMoves.forEach((moveName) => {
          const moveObj = moves.find(m => m.name === moveName);
          if (moveObj && moveObj.power) {
            const dmg = estimateDamage(p, opp, moveObj, slot.isMega, false);
            if (dmg.isOHKO) score += 3;
            else if (dmg.is2HKO) score += 1.5;
            else if (getCombinedEffectiveness(opp.types, moveObj.type) >= 2) score += 1;
          }
        });

        // Speed Advantage
        if (p.baseStats.speed > opp.baseStats.speed) {
          score += 0.5;
        }
      });
      
      if (p.suggestedRoles.includes('Support') || p.suggestedRoles.includes('Pivot')) {
        score += 1;
      }
      
      return { pokemon: p, score };
    });
    
    return scoredSlots.sort((a, b) => b.score - a.score).slice(0, 4).map(item => item.pokemon);
  }, [activeTeam, activeSession]);

  // 2. Recommended Leads (Duo)
  const recommendedLeads = useMemo(() => {
    if (!analysis || !recommendedBring4 || recommendedBring4.length === 0) return [];
    
    const leads: Pokemon[] = [];
    if (analysis.myLeads && analysis.myLeads.length > 0) {
      analysis.myLeads.forEach(l => {
        if (leads.length < 2 && recommendedBring4.some(p => p.id === l.pokemon.id)) {
          leads.push(l.pokemon);
        }
      });
    }
    
    recommendedBring4.forEach(p => {
      if (leads.length < 2 && !leads.some(l => l.id === p.id)) {
        leads.push(p);
      }
    });
    
    return leads;
  }, [analysis, recommendedBring4]);

  // 3. Suggested Current Turn Plays (Replaces turn1Plays)
  const currentTurnPlays = useMemo(() => {
    // Only generate plays when opponent team has at least 1 Pokémon
    const hasOpponents = activeSession?.opponentTeam.some(p => p !== null) ?? false;
    if (!hasOpponents) return [];

    // Determine active field
    const myField = (recommendedBring4 || []).filter(p => myFieldState[p.id] === 'field');
    const oppField = (activeSession?.opponentTeam.filter(p => p !== null) as Pokemon[])
      .filter(p => oppFieldState[p.id] === 'field');

    // Fallback to Team Preview logic if no field state is explicitly set yet
    let myCombatants = myField.length > 0 ? myField : recommendedLeads;
    let oppCombatants = oppField.length > 0 ? oppField : (analysis?.opponentLeads.slice(0, 2).map(l => l.pokemon) || []);

    if (myCombatants.length === 0) return [];
    
    return myCombatants.map(p => {
      // Get the user's SELECTED 4 moves from team builder
      const selectedMoves = teamSlotMoves.get(p.id) || [];
      const slot = activeTeam?.slots.find(s => s.pokemon?.id === p.id);
      let play = '';
      
      if (selectedMoves.length === 0) {
        play = `No moves configured in team builder. Add moves to ${p.name} for precise guidance.`;
      } else {
        // Try to find the best damage move against the predicted leads
        let bestTarget = '';
        let bestMoveName = '';
        let bestDmgText = '';
        let highestDmgScore = 0;
        
        oppCombatants.forEach(opp => {
          selectedMoves.forEach(moveName => {
            const moveObj = moves.find(m => m.name === moveName);
            if (moveObj && moveObj.power) {
              const dmg = estimateDamage(p, opp, moveObj, slot?.isMega || false, false);
              let score = 0;
              if (dmg.isOHKO) score = 3;
              else if (dmg.is2HKO) score = 2;
              else score = 1;
              
              if (score > highestDmgScore) {
                highestDmgScore = score;
                bestTarget = opp.name;
                bestMoveName = moveName;
                if (dmg.isOHKO) bestDmgText = 'for a guaranteed OHKO';
                else if (dmg.is2HKO) bestDmgText = 'for a likely 2HKO';
                else bestDmgText = 'for solid damage';
              }
            }
          });
        });

        if (highestDmgScore >= 2) {
          play = `Use ${bestMoveName} on ${bestTarget} ${bestDmgText}.`;
        } else if (selectedMoves.includes('Fake Out')) {
          play = 'Fake Out an opposing threat to disable them on turn 1 and gain momentum.';
        } else if (selectedMoves.includes('Tailwind')) {
          play = 'Use Tailwind to double your team\'s Speed stats and take speed control.';
        } else if (selectedMoves.includes('Trick Room')) {
          play = 'Set up Trick Room if the opponent\'s leads are faster than yours.';
        } else if (selectedMoves.includes('Spore') || selectedMoves.includes('Sleep Powder')) {
          const sleepMove = selectedMoves.find(m => ['Spore', 'Sleep Powder'].includes(m));
          play = `${sleepMove} a high-threat target to put them to sleep and shut down their turn.`;
        } else if (selectedMoves.includes('Parting Shot') || selectedMoves.includes('U-turn') || selectedMoves.includes('Volt Switch')) {
          const pivotMove = selectedMoves.find(m => ['Parting Shot', 'U-turn', 'Volt Switch'].includes(m));
          play = `Use ${pivotMove} to scout their moves and pivot into a better matchup position.`;
        } else if (selectedMoves.includes('Swords Dance') || selectedMoves.includes('Dragon Dance') || selectedMoves.includes('Nasty Plot') || selectedMoves.includes('Calm Mind') || selectedMoves.includes('Quiver Dance')) {
          const setupMove = selectedMoves.find(m => ['Swords Dance', 'Dragon Dance', 'Nasty Plot', 'Calm Mind', 'Quiver Dance'].includes(m));
          play = `Boost stats using ${setupMove} if the opponent presents passive lead threats.`;
        } else if (selectedMoves.includes('Protect')) {
          play = 'Use Protect on turn 1 to scout the opponent\'s targets and moves.';
        } else {
          // Describe the actual moves the user has
          const moveList = selectedMoves.slice(0, 4).join(', ');
          play = `Apply offensive pressure with your moves (${moveList}). Target the weakest opposing slot.`;
        }
      }
      
      return { pokemon: p, play };
    });
  }, [recommendedBring4, recommendedLeads, myFieldState, oppFieldState, teamSlotMoves, activeSession?.opponentTeam, analysis?.opponentLeads, activeTeam?.slots, moves]);

  // ─── Optimized Voice Coach: Smart Differential Announcements ────
  // Only announces what CHANGED, debounced, with cooldown dedup.
  const prevPlaysRef = useRef<string>('');
  const prevAlertsRef = useRef<string>('');

  // Turn-play announcements (debounced — waits 800ms after last state change)
  useEffect(() => {
    if (!voiceEnabled || currentTurnPlays.length === 0) return;
    const hasOpponents = activeSession?.opponentTeam.some(p => p !== null) ?? false;
    if (!hasOpponents) return;

    // Build concise coaching text (shorter = snappier during live play)
    const summaryText = currentTurnPlays
      .map(p => `${p.pokemon.name}: ${p.play}`)
      .join('. ');

    // Skip if nothing changed
    if (summaryText === prevPlaysRef.current) return;
    prevPlaysRef.current = summaryText;

    // Queue with debounce — rapid board changes won't cause stuttering
    queueCoachUpdate(summaryText);
  }, [currentTurnPlays, voiceEnabled, activeSession?.opponentTeam, queueCoachUpdate]);

  // Urgent alert announcements (bypass debounce for critical threats)
  useEffect(() => {
    if (!voiceEnabled || !analysis?.alerts || analysis.alerts.length === 0) return;

    const criticalAlerts = analysis.alerts.filter(a => a.severity === 'critical');
    if (criticalAlerts.length === 0) return;

    const alertText = criticalAlerts.map(a => a.message).join('. ');
    if (alertText === prevAlertsRef.current) return;
    prevAlertsRef.current = alertText;

    // Urgent priority — speaks immediately, interrupts current speech
    queueCoachUpdate(`Alert! ${alertText}`, 'urgent');
  }, [voiceEnabled, analysis?.alerts, queueCoachUpdate]);

  // 4. Opponent Likely Strategy
  const opponentStrategy = useMemo(() => {
    if (!analysis || !analysis.opponentLeads || analysis.opponentLeads.length === 0) return null;
    
    const leads = analysis.opponentLeads.slice(0, 2);
    const strategyPoints: string[] = [];
    
    const hasFakeOut = leads.some(l => l.pokemon.moves.includes('Fake Out'));
    const hasWeather = leads.some(l => l.pokemon.abilities.some(a => ['Drizzle', 'Drought', 'Sand Stream', 'Snow Warning'].includes(a)));
    const hasTrickRoom = leads.some(l => l.pokemon.moves.includes('Trick Room'));
    const hasTailwind = leads.some(l => l.pokemon.moves.includes('Tailwind'));
    
    if (hasFakeOut) {
      strategyPoints.push('Fake Out Alert: Opponent will likely flinch one of your leads. Use Protect to scout.');
    }
    if (hasWeather) {
      strategyPoints.push('Weather Setter: Opponent will attempt to establish weather control immediately.');
    }
    if (hasTrickRoom) {
      strategyPoints.push('Trick Room Danger: They want to set up Trick Room. Taunt or double-up on the setter.');
    }
    if (hasTailwind) {
      strategyPoints.push('Speed Advantage: They will look to set up Tailwind speed control.');
    }
    
    if (strategyPoints.length === 0) {
      strategyPoints.push('Scouting Strategy: They will likely check your leads with pivoting moves or early raw damage.');
    }
    
    return { leads, strategyPoints };
  }, [analysis]);

  // Sync analysis to store for persistence (if needed, or just keep locally)
  useEffect(() => {
    if (analysis && setAnalysis) {
      setAnalysis(analysis);
    }
  }, [analysis, setAnalysis]);

  // Default MVP to first Pokemon of active team when review modal opens
  useEffect(() => {
    if (activeTeam && activeTeam.slots[0]?.pokemon && !reviewMvp) {
      setReviewMvp(activeTeam.slots[0].pokemon.name);
    }
  }, [activeTeam, reviewMvp]);

  // Autocomplete Pokémon results
  const searchedPokemon = useMemo(() => {
    if (pokemonSearch.trim().length === 0) {
      return pokemon.filter(p => p.isFullyEvolved || p.isLegendary).slice(0, 10);
    }
    return searchPokemon(pokemonSearch, pokemon, 12);
  }, [pokemonSearch, pokemon]);

  const handleSelectOpponent = (index: number, p: Pokemon | null) => {
    updateOpponentSlot(index, p);
    setActiveOpponentIndex(null);
    setPokemonSearch('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addNote(noteText.trim(), noteTag);
    setNoteText('');
  };

  const handleEndBattleSubmit = () => {
    const review: BattleReview = {
      result: reviewResult,
      mvp: reviewMvp,
      biggestMistake,
      bestPlay,
      missedOpportunities: [],
      threatsHandledWell: [],
      threatsHandledPoorly: [],
      suggestedImprovements: [],
      weaknessesExposed: [],
      score: battleScore
    };
    saveReviewAndEnd(review);
    setIsReviewOpen(false);
    // Reset review state values
    setBiggestMistake('');
    setBestPlay('');
    setBattleScore(70);
  };

  const activeOpponentsCount = activeSession 
    ? activeSession.opponentTeam.filter(p => p !== null).length 
    : 0;

  // Render Setup state (Session Selection)
  if (!activeSession) {
    return (
      <div className="page-container space-y-8 animate-fade-in">
        <div>
          <h1 className="page-title flex items-center gap-3">
            <Swords className="text-primary-500" size={32} />
            <span>Battle Time — Assistant</span>
          </h1>
          <p className="page-subtitle">Select a team to load into the live battle analyzer and predict opposing threats.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Team list */}
          <div className="lg:col-span-2 space-y-4">
            <div className="section-header"><h2 className="text-lg font-bold text-white tracking-tight">Choose Your Team</h2><span className="hud-label">Select to load</span></div>
            
            {teams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teams.map((team) => (
                  <Card 
                    key={team.id}
                    variant="default"
                    hoverable
                    className="p-5 flex flex-col justify-between cursor-pointer border-surface-800 hover:border-primary-500/30"
                    onClick={() => startBattle(team.id)}
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-white text-base">{team.name}</h3>
                          <span className="text-[10px] text-surface-500 block mt-0.5">
                            Modified {new Date(team.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <Badge variant="primary" className="text-xs">
                          {team.slots.filter(s => s.pokemon !== null).length}/6
                        </Badge>
                      </div>

                      <div className="flex items-center gap-1.5 h-10">
                        {team.slots.map((slot, index) => (
                          <div 
                            key={index}
                            className="w-10 h-10 rounded-lg bg-night-900/70 border border-surface-800 overflow-hidden flex items-center justify-center"
                          >
                            {slot.pokemon ? (
                              <img 
                                src={slot.pokemon.sprite} 
                                alt={slot.pokemon.name}
                                className="w-8 h-8 object-contain"
                              />
                            ) : (
                              <div className="w-1 h-1 rounded-full bg-surface-700" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button 
                      variant="primary" 
                      size="sm"
                      className="mt-4 w-full"
                      rightIcon={<Play size={14} />}
                    >
                      Load into Battle
                    </Button>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center border-dashed">
                <ShieldAlert className="mx-auto text-surface-500 mb-3 opacity-60" size={32} />
                <h3 className="font-bold text-white text-sm">No saved teams available</h3>
                <p className="text-xs text-surface-500 mt-1 max-w-sm mx-auto">
                  You need to create and save a team in the Interactive Team Builder before starting a Battle Time session.
                </p>
                <a href="#/team-builder" className="inline-block mt-4">
                  <Button variant="accent" size="sm">Go to Team Builder</Button>
                </a>
              </Card>
            )}
          </div>

          {/* Sidebar - History list */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Battle History</h2>
              {history.length > 0 && (
                <button 
                  onClick={clearHistory}
                  className="text-xs font-semibold text-danger-500 hover:text-danger-400 cursor-pointer transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            {history.length > 0 ? (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {history.map((session) => (
                  <Card key={session.id} variant="default" className="p-4 space-y-3 border-surface-800/80">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2">
                        {session.review?.result === 'win' ? (
                          <Badge variant="success" className="text-[10px] font-bold">WIN</Badge>
                        ) : (
                          <Badge variant="danger" className="text-[10px] font-bold">LOSS</Badge>
                        )}
                        <span className="text-[10px] text-surface-500">
                          {new Date(session.startedAt).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => deleteHistoryItem(session.id)}
                        className="text-surface-500 hover:text-danger-500 cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>

                    <div className="space-y-2 text-xs">
                      {session.review && (
                        <div className="grid grid-cols-2 gap-2 bg-night-900/70 p-2 rounded-lg border border-surface-800/60">
                          <div>
                            <span className="text-surface-500 text-[10px] block">MVP</span>
                            <span className="text-white font-bold">{session.review.mvp}</span>
                          </div>
                          <div>
                            <span className="text-surface-500 text-[10px] block">Score</span>
                            <span className="text-accent-400 font-bold">{session.review.score}/100</span>
                          </div>
                        </div>
                      )}

                      {session.review?.biggestMistake && (
                        <p className="text-surface-400 italic line-clamp-1">
                          "Mistake: {session.review.biggestMistake}"
                        </p>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-6 text-center border-surface-800/50 bg-surface-950/20">
                <Clock className="mx-auto text-surface-600 mb-2 opacity-50" size={24} />
                <p className="text-xs text-surface-500">No past battle records saved.</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render Active Battle state
  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Active Battle Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-surface-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-2 py-0.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-500" />
              </span>
              <span className="hud-label text-rose-300">Live battle</span>
            </span>
            <span className="hud-label">
              Started <span className="hud-value text-surface-300">{new Date(activeSession.startedAt).toLocaleTimeString()}</span>
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <Swords className="text-rose-500" size={24} />
            <span>{activeTeam?.name} vs. Opponent</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={cancelBattle}
            leftIcon={<Undo size={14} />}
          >
            Cancel Session
          </Button>
          <Button 
            variant="accent" 
            size="sm"
            onClick={() => setIsReviewOpen(true)}
            leftIcon={<Save size={14} />}
          >
            End & Review Battle
          </Button>
        </div>
      </div>

      {/* Controls for Voice & Screen Share */}
      <div className="flex flex-wrap items-center gap-3 bg-night-900/60 p-4 rounded-2xl border border-surface-800 shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const nextVal = !voiceEnabled;
              setVoiceEnabled(nextVal);
              if (nextVal) {
                // Use speakNow for immediate one-off confirmation
                setTimeout(() => speakNow('Voice coach enabled. I will announce plays as you update the board.'), 100);
              } else {
                silence();
              }
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              voiceEnabled
                ? 'bg-primary-500/10 text-primary-400 border-primary-500/40'
                : 'bg-night-900/70 text-surface-400 border-surface-800 hover:border-surface-700'
            }`}
          >
            {voiceEnabled ? <Volume2 size={14} className="text-primary-400" /> : <VolumeX size={14} />}
            <span>Voice Coach: {voiceEnabled ? 'ON' : 'OFF'}</span>
          </button>
          {/* Speaking indicator */}
          {voiceEnabled && isSpeaking && (
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary-400 animate-pulse">
              <Mic size={12} />
              Speaking…
            </span>
          )}
          {voiceEnabled && voices.length > 0 && (
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="bg-surface-950 border border-surface-800 rounded-xl px-2.5 py-1 text-xs text-surface-300 focus:outline-none focus:border-primary-500/50 cursor-pointer"
            >
              {voices.map(v => (
                <option key={v.name} value={v.name}>{v.name.replace(/Microsoft|Google/g, '').trim()} ({v.lang})</option>
              ))}
            </select>
          )}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            onClick={() => setIsScreenSharing(!isScreenSharing)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isScreenSharing
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : 'bg-night-900/70 text-surface-400 border-surface-800 hover:border-surface-700'
            }`}
          >
            <span>Screen Share: {isScreenSharing ? 'Active' : 'Off'}</span>
          </button>
          {isScreenSharing && (
            <button
              onClick={() => setIsCompactMode(!isCompactMode)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-800 bg-surface-950 text-surface-400 hover:border-surface-800 text-xs font-bold cursor-pointer transition-all"
            >
              {isCompactMode ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
              <span>{isCompactMode ? 'Side-by-Side View' : 'Hide Stream'}</span>
            </button>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${isScreenSharing && !isCompactMode ? 'lg:grid-cols-12' : ''} gap-6`}>
        {isScreenSharing && !isCompactMode && (
          <div className="lg:col-span-5 xl:col-span-6 space-y-4">
            <Card className="p-3 border-surface-800 bg-surface-950/20 sticky top-4">
              <div className="flex justify-between items-center mb-2 px-1">
                <span className="hud-label block">Live BlueStacks Stream</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <ScreenSharePanel />
            </Card>
          </div>
        )}

        <div className={`${isScreenSharing && !isCompactMode ? 'lg:col-span-7 xl:col-span-6' : ''} space-y-6`}>
          {/* Live Field Board */}
          <Card className="p-0 overflow-hidden border-accent-500/25">
            <div className="flex items-center justify-between gap-3 border-b border-surface-800 bg-night-950/60 px-4 py-3">
              <h2 className="text-sm font-extrabold tracking-tight text-white flex items-center gap-2">
                <MonitorPlay className="text-accent-400" size={16} />
                Live Board State
              </h2>
              <span className="hud-label">Tap to toggle · field / bench</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4">
              {/* My Team */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="hud-label text-surface-300">My Squad</h3>
                  <span className="hud-value text-[10px] text-surface-500">
                    {recommendedBring4.filter(p => (myFieldState[p.id] || 'bench') === 'field').length}/4 FIELD
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {recommendedBring4.map(p => {
                    const status = myFieldState[p.id] || 'bench';
                    return (
                      <div 
                        key={p.id}
                        onClick={() => toggleFieldState(p.id, true)}
                        className={`relative cursor-pointer rounded-lg border p-2 flex items-center gap-2 transition-all ${
                          status === 'field' ? 'border-accent-500 bg-accent-500/15 shadow-[0_0_16px_-4px_rgba(45,212,191,0.6)]' :
                          status === 'fainted' ? 'border-danger-500/50 bg-danger-500/10 grayscale opacity-60' :
                          'border-surface-800 bg-night-900/70 hover:border-surface-700 hover:bg-surface-800/60'
                        }`}
                      >
                        <img src={p.sprite} alt={p.name} className="w-8 h-8 object-contain" />
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-bold text-white leading-tight line-clamp-1">{p.name}</span>
                          <span className={`hud-label ${
                            status === 'field' ? 'text-accent-400' :
                            status === 'fainted' ? 'text-danger-400' : 'text-surface-500'
                          }`}>{status}</span>
                        </div>
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); markFainted(p.id, true); }}
                          className="absolute top-1 right-1 p-1 hover:bg-danger-500/20 rounded-full text-surface-500 hover:text-danger-400 transition-colors"
                          title="Mark as Fainted"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Opponent Team */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="hud-label text-surface-300">Opponent</h3>
                  <span className="hud-value text-[10px] text-surface-500">
                    {(activeSession?.opponentTeam.filter(Boolean) || []).filter(p => (oppFieldState[p!.id] || 'bench') === 'field').length} FIELD
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {activeSession?.opponentTeam.filter(p => p !== null).map(p => {
                    const status = oppFieldState[p!.id] || 'bench';
                    return (
                      <div 
                        key={p!.id}
                        onClick={() => toggleFieldState(p!.id, false)}
                        className={`relative cursor-pointer rounded-lg border p-2 flex items-center gap-2 transition-all ${
                          status === 'field' ? 'border-rose-500 bg-rose-500/15 shadow-[0_0_16px_-4px_rgba(244,63,94,0.6)]' :
                          status === 'fainted' ? 'border-surface-800 bg-surface-900 grayscale opacity-40' :
                          'border-surface-800 bg-night-900/70 hover:border-surface-700 hover:bg-surface-800/60'
                        }`}
                      >
                        <img src={p!.sprite} alt={p!.name} className="w-8 h-8 object-contain" />
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-bold text-white leading-tight line-clamp-1">{p!.name}</span>
                          <span className={`hud-label ${
                            status === 'field' ? 'text-rose-400' :
                            status === 'fainted' ? 'text-surface-600' : 'text-surface-500'
                          }`}>{status}</span>
                        </div>
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); markFainted(p!.id, false); }}
                          className="absolute top-1 right-1 p-1 hover:bg-surface-700 rounded-full text-surface-500 hover:text-surface-400 transition-colors"
                          title="Mark as Fainted"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* Pre-Battle Checklist */}
          <Card className="p-0 overflow-hidden">
        <button
          onClick={() => setShowChecklist(!showChecklist)}
          className="w-full flex items-center justify-between px-5 py-3 text-sm font-bold text-white hover:bg-surface-800/30 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <CheckSquare size={16} className="text-primary-400" />
            <span>Pre-Battle Checklist</span>
            <Badge variant="surface" className="text-[10px] ml-1">
              {Object.values(checklist).filter(Boolean).length}/{Object.keys(checklist).length}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block h-1 w-24 overflow-hidden rounded-full bg-surface-800">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-primary-500 to-hud-glow transition-all duration-300"
                style={{ width: `${(Object.values(checklist).filter(Boolean).length / Object.keys(checklist).length) * 100}%` }}
              />
            </span>
            <span className="hud-label">{showChecklist ? 'Hide' : 'Show'}</span>
          </div>
        </button>
        {showChecklist && (
          <div className="px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.entries(checklist).map(([label, checked]) => (
              <label
                key={label}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 text-xs ${
                  checked
                    ? 'bg-success-500/10 text-success-500 border border-success-500/20 line-through'
                    : 'bg-night-900/70 text-surface-300 border border-surface-800/60 hover:border-surface-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChecklistItem(label)}
                  className="accent-success-500 w-3.5 h-3.5"
                />
                {label}
              </label>
            ))}
          </div>
        )}
      </Card>

      {/* Opponent Input Grid */}
      <div className="space-y-3">
        <div className="section-header">
          <h2 className="text-sm font-bold text-white tracking-tight">Opponent&apos;s Roster</h2>
          <span className="hud-label">Bring 6 · click a slot to set</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {activeSession.opponentTeam.map((pkmn, idx) => (
            <Card 
              key={idx}
              variant="default"
              className={`p-4 relative flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 min-h-36 ${
                pkmn 
                  ? 'border-surface-800 hover:border-primary-500/40' 
                  : 'border-dashed border-surface-600/70 hover:border-primary-500/50 bg-night-900/40'
              }`}
              onClick={() => {
                setActiveOpponentIndex(idx);
                setPokemonSearch('');
              }}
            >
              {pkmn ? (
                <>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      updateOpponentSlot(idx, null);
                    }}
                    className="absolute top-2 right-2 p-1 rounded-full text-surface-500 hover:text-white hover:bg-surface-800 transition-colors"
                  >
                    <X size={12} />
                  </button>

                  <img 
                    src={pkmn.sprite} 
                    alt={pkmn.name}
                    className="w-16 h-16 object-contain mb-2 drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
                  />
                  <span className="font-bold text-white text-xs truncate max-w-full block">{pkmn.name}</span>
                  
                  <div className="flex gap-1 mt-2">
                    {pkmn.types.map(t => (
                      <span 
                        key={t}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: getTypeColor(t) }}
                        title={t}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-surface-500">
                  <Plus size={20} className="opacity-80" />
                  <span className="hud-label">Slot {idx + 1}</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {activeOpponentsCount === 0 ? (
        <Card className="p-12 text-center border-dashed">
          <HelpCircle className="mx-auto text-surface-600 mb-3 opacity-60" size={36} />
          <h3 className="font-bold text-white text-sm">Add Opposing Pokémon</h3>
          <p className="text-xs text-surface-500 mt-1 max-w-md mx-auto">
            Click any opponent slot above to search and select the opponent's team members. Real-time lead recommendations and setup alerts will compute automatically.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Analysis Column */}
          <div className="xl:col-span-3 space-y-6">
            
            {/* Live Battle Coach: Action Plan */}
            <Card className="p-0 border-primary-500/25 overflow-hidden relative">
              <div className="absolute inset-0 hud-grid opacity-40 pointer-events-none" aria-hidden="true" />
              <div className="absolute -top-16 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

              <div className="relative flex items-center justify-between gap-3 border-b border-surface-800 bg-night-950/60 px-6 py-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold tracking-tight text-white flex items-center gap-2">
                    <Swords className="text-primary-400" size={16} />
                    <span>Live Battle Coach</span>
                    <span className="hud-label text-primary-400/80">Action Plan</span>
                  </h3>
                  <p className="text-[11px] text-surface-500 mt-0.5">Instant pick guidance and turn 1 strategy.</p>
                </div>
                <span className="flex shrink-0 items-center gap-2 rounded-full border border-hud-glow/30 bg-hud-glow/10 px-2.5 py-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hud-glow opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-hud-glow" />
                  </span>
                  <span className="hud-label text-hud-glow">Live</span>
                </span>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                {/* Left: Pick Recommendations */}
                <div className="space-y-4">
                  {/* Bring 4 Recommendation */}
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2"><span className="hud-value text-[10px] font-bold text-primary-400/70">01</span><span className="hud-label">Bring These 4</span></div>
                    <div className="flex gap-2">
                      {recommendedBring4.map((p, pIdx) => (
                        <div key={pIdx} className="flex-1 p-2 rounded-xl bg-night-900/70 border border-surface-800 flex flex-col items-center justify-center text-center">
                          <img src={p.sprite} alt={p.name} className="w-10 h-10 object-contain" />
                          <span className="text-[9px] font-bold text-white truncate max-w-full block mt-1">{p.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Leads Recommendation */}
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2"><span className="hud-value text-[10px] font-bold text-primary-400/70">02</span><span className="hud-label">Opening Leads</span></div>
                    <div className="flex gap-3">
                      {recommendedLeads.map((p, pIdx) => (
                        <div key={pIdx} className="flex-1 flex items-center gap-3 bg-primary-950/20 border border-primary-500/10 p-3 rounded-xl">
                          <img src={p.sprite} alt={p.name} className="w-10 h-10 object-contain" />
                          <div className="min-w-0">
                            <span className="text-[10px] font-black text-white uppercase block">Lead {pIdx + 1}</span>
                            <span className="text-xs font-extrabold text-primary-300 truncate block">{p.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Turn 1 Strategy */}
                <div className="space-y-4">
                  {/* Suggested Turn 1 Plays */}
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2"><span className="hud-value text-[10px] font-bold text-primary-400/70">03</span><span className="hud-label">Turn 1 Plays</span></div>
                    <div className="space-y-2">
                      {currentTurnPlays.map((item, idx) => (
                        <div key={idx} className="rounded-lg border border-surface-800 border-l-2 border-l-hud-glow/60 bg-night-900/70 p-2.5 text-[11px] leading-relaxed text-surface-300">
                          <span className="font-bold text-white mr-1.5">{item.pokemon.name}:</span>
                          {item.play}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Opponent Strategy Prediction */}
                  {opponentStrategy && (
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-2"><span className="hud-value text-[10px] font-bold text-primary-400/70">04</span><span className="hud-label">Opponent Strategy</span></div>
                      <div className="rounded-lg border border-danger-500/20 border-l-2 border-l-danger-500/70 bg-danger-950/15 p-3 space-y-2.5">
                        <div className="flex items-center gap-2">
                          <span className="hud-label">Likely Leads</span>
                          <div className="flex gap-1.5">
                            {opponentStrategy.leads.map((l, lIdx) => (
                              <span key={lIdx} className="text-[10px] font-bold text-danger-300 uppercase bg-danger-950/30 px-2 py-0.5 rounded border border-danger-900/40">
                                {l.pokemon.name}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ul className="text-[11px] leading-relaxed text-surface-300 space-y-1.5 list-disc list-inside">
                          {opponentStrategy.strategyPoints.map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Quick Summary / Archetypes / Lead Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Archetypes Card */}
              <Card className="p-5 space-y-4">
                <span className="hud-label block">Archetype Detection</span>
                {analysis?.archetypes && analysis.archetypes.length > 0 ? (
                  <div className="space-y-3">
                    {analysis.archetypes.map((arch, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-white">{arch.archetype}</span>
                          <span className="hud-value text-primary-400 font-extrabold">{arch.confidence}%</span>
                        </div>
                        <div className="h-1 w-full bg-surface-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-primary-600 to-hud-glow" 
                            style={{ width: `${arch.confidence}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-surface-500 block leading-relaxed">{arch.reasons[0]}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-surface-500">Add more Pokémon to calibrate archetype confidence.</span>
                )}
              </Card>

              {/* My Recommended Leads Card */}
              <Card className="p-5 space-y-4">
                <span className="hud-label block">Recommended My Leads</span>
                {analysis?.myLeads && analysis.myLeads.length > 0 ? (
                  <div className="space-y-3">
                    {analysis.myLeads.map((lead, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-night-900/70 p-2 rounded-xl border border-surface-800/60">
                        <div className="w-9 h-9 rounded-lg bg-surface-900 border border-surface-800 flex items-center justify-center shrink-0">
                          <img src={lead.pokemon.sprite} alt={lead.pokemon.name} className="w-8 h-8 object-contain" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white text-xs truncate">{lead.pokemon.name}</span>
                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase ${
                              lead.type === 'safe' 
                                ? 'bg-primary-950 text-primary-400 border border-primary-900/50'
                                : lead.type === 'aggressive'
                                ? 'bg-rose-950 text-rose-400 border border-rose-900/50'
                                : 'bg-emerald-950 text-emerald-400 border border-emerald-900/50'
                            }`}>
                              {lead.type}
                            </span>
                          </div>
                          <span className="text-[9px] text-surface-500 block truncate" title={lead.reasons[0]}>{lead.reasons[0]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-surface-500">Awaiting roster analysis.</span>
                )}
              </Card>

              {/* Opponent Predicted Leads Card */}
              <Card className="p-5 space-y-4">
                <span className="hud-label block">Opponent Leads Prediction</span>
                {analysis?.opponentLeads && analysis.opponentLeads.length > 0 ? (
                  <div className="space-y-3">
                    {analysis.opponentLeads.map((lead, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-night-900/70 p-2 rounded-xl border border-surface-800/60">
                        <div className="w-9 h-9 rounded-lg bg-surface-900 border border-surface-800 flex items-center justify-center shrink-0">
                          <img src={lead.pokemon.sprite} alt={lead.pokemon.name} className="w-8 h-8 object-contain" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between items-baseline">
                            <span className="font-bold text-white text-xs truncate">{lead.pokemon.name}</span>
                            <span className="text-[10px] font-black text-accent-400">{lead.likelihood}%</span>
                          </div>
                          <span className="text-[9px] text-surface-500 block truncate" title={lead.reasons[0]}>{lead.reasons[0]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-surface-500">Awaiting opposing inputs.</span>
                )}
              </Card>
            </div>

            {/* Alerts / Threat scanner Banner */}
            {analysis?.alerts && analysis.alerts.length > 0 && (
              <div className="space-y-2">
                <span className="hud-label block">Matchup Alerts</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysis.alerts.map((alert, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-start gap-3 p-3.5 rounded-xl border border-l-2 text-xs leading-relaxed ${
                        alert.severity === 'critical'
                          ? 'bg-danger-500/10 text-danger-300 border-danger-500/20 border-l-danger-500'
                          : alert.severity === 'warning'
                          ? 'bg-warning-500/10 text-warning-300 border-warning-500/20 border-l-warning-500'
                          : 'bg-primary-500/10 text-primary-300 border-primary-500/20 border-l-primary-500'
                      }`}
                    >
                      <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="hud-label block mb-0.5 opacity-80">{alert.severity}</span>
                        <p className="font-medium">{alert.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tactical Plans & Win Conditions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Win Conditions & Sacrifice */}
              <Card className="p-5 space-y-4">
                <span className="hud-label block">Core Win Conditions</span>
                
                <div className="space-y-4 text-xs">
                  {/* My win condition */}
                  {analysis?.myWinCondition && (
                    <div className="bg-night-900/70 p-3 rounded-xl border border-surface-800/50 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-success-400 font-bold uppercase text-[9px] tracking-wider block">My Sweep Condition</span>
                        <span className="font-extrabold text-white">{analysis.myWinCondition.pokemon}</span>
                      </div>
                      <ul className="space-y-1 text-surface-400 text-[11px] list-disc list-inside">
                        {analysis.myWinCondition.conditions.map((c, i) => <li key={i}>{c}</li>)}
                        {analysis.myWinCondition.prerequisites.map((p, i) => <li key={i} className="text-accent-400/80">{p}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Opponent's win condition */}
                  {analysis?.opponentWinCondition && (
                    <div className="bg-night-900/70 p-3 rounded-xl border border-surface-800/50 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-danger-400 font-bold uppercase text-[9px] tracking-wider block">Opponent Sweep Threat</span>
                        <span className="font-extrabold text-white">{analysis.opponentWinCondition.pokemon}</span>
                      </div>
                      <ul className="space-y-1 text-surface-400 text-[11px] list-disc list-inside">
                        {analysis.opponentWinCondition.conditions.map((c, i) => <li key={i}>{c}</li>)}
                        {analysis.opponentWinCondition.prerequisites.map((p, i) => <li key={i} className="text-warning-500/80">{p}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Sacrifice Guide */}
                  {analysis?.sacrifice && (
                    <div className="bg-night-900/70 p-3 rounded-xl border border-surface-800/50 flex justify-between items-start gap-4">
                      <div>
                        <span className="text-surface-500 font-bold uppercase text-[9px] tracking-wider block">Sacrifice Recommendation</span>
                        <span className="font-extrabold text-white mt-1 block">{analysis.sacrifice.pokemon}</span>
                        <p className="text-[10px] text-surface-400 mt-1">{analysis.sacrifice.reasons[0]}</p>
                      </div>
                      <Badge variant="surface" className="text-[9px] font-black tracking-wide shrink-0">EXPENDBL</Badge>
                    </div>
                  )}
                </div>
              </Card>

              {/* Battle Plan timeline */}
              <Card className="p-5 space-y-4">
                <span className="hud-label block">Battle Plan Timeline</span>
                {analysis?.plan ? (
                  <div className="space-y-4 text-xs">
                    {/* Early */}
                    <div className="relative pl-6 border-l border-surface-800">
                      <div className="absolute left-[-4.5px] top-1 w-2.5 h-2.5 rounded-full bg-primary-500 shadow-[0_0_10px_rgba(238,21,21,0.85)]" />
                      <span className="hud-label text-primary-400 block mb-1">Early game · lead phase</span>
                      <ul className="space-y-1 list-disc list-inside text-surface-400 text-[11px]">
                        {analysis.plan.earlyGame.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>

                    {/* Mid */}
                    <div className="relative pl-6 border-l border-surface-800">
                      <div className="absolute left-[-4.5px] top-1 w-2.5 h-2.5 rounded-full bg-accent-500 shadow-[0_0_10px_rgba(45,212,191,0.8)]" />
                      <span className="hud-label text-accent-400 block mb-1">Mid game · scouting &amp; chip</span>
                      <ul className="space-y-1 list-disc list-inside text-surface-400 text-[11px]">
                        {analysis.plan.midGame.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>

                    {/* Late */}
                    <div className="relative pl-6">
                      <div className="absolute left-[-4.5px] top-1 w-2.5 h-2.5 rounded-full bg-success-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                      <span className="hud-label text-success-400 block mb-1">Late game · cleanup sweep</span>
                      <ul className="space-y-1 list-disc list-inside text-surface-400 text-[11px]">
                        {analysis.plan.lateGame.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <span className="text-xs text-surface-500">Plan details generate automatically.</span>
                )}
              </Card>
            </div>

            {/* Roster predictions table / lists */}
            <div className="space-y-3">
              <div className="section-header">
                <h3 className="text-sm font-bold text-white tracking-tight">Opponent Analysis &amp; Switching Steps</h3>
                <span className="hud-label">Threat scan</span>
              </div>
              <div className="space-y-4">
                {analysis?.opponentAnalysis.map((opp) => (
                  <Card key={opp.pokemon.id} variant="default" className="p-5">
                    <div className="flex flex-col lg:flex-row gap-6 justify-between">
                      {/* Name, Set, and Threat badge */}
                      <div className="lg:w-1/3 flex gap-4">
                        <div className="w-16 h-16 rounded-xl bg-night-900/70 border border-surface-800 flex items-center justify-center shrink-0">
                          <img src={opp.pokemon.sprite} alt={opp.pokemon.name} className="w-12 h-12 object-contain" />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-white text-base truncate">{opp.pokemon.name}</span>
                            <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                              opp.threatLevel >= 5
                                ? 'bg-danger-950 text-danger-400 border border-danger-900/50'
                                : opp.threatLevel >= 3
                                ? 'bg-warning-950 text-warning-400 border border-warning-900/50'
                                : 'bg-surface-800 text-surface-400'
                            }`}>
                              Threat Level {opp.threatLevel}/5
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1">
                            {opp.pokemon.types.map(t => <Badge key={t} type={t} />)}
                          </div>
                          <span className="text-[10px] text-surface-400 block line-clamp-1 italic mt-1" title={opp.threatReasons.join(', ')}>
                            {opp.threatReasons[0] || 'No overlapping STAB weaknesses found.'}
                          </span>
                        </div>
                      </div>

                      {/* Set Predictions */}
                      <div className="lg:w-1/3 text-xs space-y-2 bg-surface-950/30 p-3 rounded-xl border border-surface-800/60">
                        <div className="flex justify-between items-center border-b border-surface-800/50 pb-1.5">
                          <span className="hud-label">Competitive Set</span>
                          <span className="text-[9px] font-semibold text-accent-400">Confidence: {opp.predictedSet.confidence}%</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                          <div>
                            <span className="text-surface-500 block uppercase text-[8px] mb-0.5">Item</span>
                            <span className="text-white truncate block">{opp.predictedSet.item}</span>
                          </div>
                          <div>
                            <span className="text-surface-500 block uppercase text-[8px] mb-0.5">Ability</span>
                            <span className="text-white truncate block">{opp.predictedSet.ability}</span>
                          </div>
                        </div>

                        <div>
                          <span className="text-surface-500 uppercase text-[8px] block mb-0.5">Predicted Moves</span>
                          <div className="flex flex-wrap gap-1">
                            {opp.predictedSet.moves.map(m => (
                              <span key={m} className="px-1.5 py-0.5 rounded bg-surface-800 text-surface-300 text-[9px] font-medium border border-surface-700/50">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Switching Directions */}
                      <div className="lg:w-1/3 text-xs space-y-2.5">
                        <span className="hud-label block">Recommended Switch-Ins</span>
                        
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] bg-success-500/10 border border-success-500/20 px-3 py-1.5 rounded-lg">
                            <span className="font-bold text-success-400">Safest Counter</span>
                            <span className="font-extrabold text-white">{opp.bestSwitchIn}</span>
                          </div>
                          
                          {opp.altSwitchIn && opp.altSwitchIn !== 'N/A' && !opp.altSwitchIn.startsWith('No ') && opp.altSwitchIn !== opp.bestSwitchIn && (
                            <div className="flex items-center justify-between text-[11px] bg-primary-500/10 border border-primary-500/20 px-3 py-1.5 rounded-lg">
                              <span className="font-semibold text-primary-400">Alternative Option</span>
                              <span className="font-bold text-white">{opp.altSwitchIn}</span>
                            </div>
                          )}

                          {opp.riskySwitchIn && opp.riskySwitchIn !== 'N/A' && (
                            <div className="flex items-center justify-between text-[11px] bg-surface-950 border border-surface-800 px-3 py-1.5 rounded-lg text-surface-500">
                              <span>Risky Pivot</span>
                              <span className="font-semibold text-surface-400">{opp.riskySwitchIn}</span>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </Card>
                ))}
              </div>
            </div>

          </div>

          {/* Notes Sidebar Column */}
          <div className="xl:col-span-1 space-y-6">
            {/* Live Battle Notes */}
            <Card className="p-5 space-y-4 h-fit">
              <span className="hud-label block">Live Battle Logs & Notes</span>
              
              <form onSubmit={handleAddNote} className="space-y-3">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Record moves, items, or stats revealed during combat..."
                  rows={3}
                  className="w-full bg-surface-950 border border-surface-800 rounded-xl p-3 text-xs text-surface-200 focus:outline-none focus:border-primary-500/50 resize-none"
                />

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-surface-400 uppercase block">Tag Category</label>
                  <div className="flex flex-wrap gap-1">
                    {(['general', 'item', 'move', 'ability', 'tera', 'ev'] as const).map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setNoteTag(tag)}
                        className={`px-2 py-1 rounded text-[9px] font-black uppercase border transition-colors cursor-pointer ${
                          noteTag === tag
                            ? 'bg-primary-950 text-primary-400 border-primary-500/40'
                            : 'bg-surface-950 text-surface-400 border-surface-800 hover:border-surface-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit"
                  variant="primary" 
                  size="sm"
                  className="w-full"
                  leftIcon={<Plus size={12} />}
                >
                  Add Log Note
                </Button>
              </form>

              {/* List of notes */}
              <div className="border-t border-surface-800/80 pt-4 space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {activeSession.notes.length > 0 ? (
                  activeSession.notes.map((note) => (
                    <div 
                      key={note.id} 
                      className="bg-night-900/70 p-2.5 rounded-lg border border-surface-800/60 text-[11px] leading-relaxed relative group"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-[8px] font-black uppercase px-1 rounded ${
                          note.tag === 'move'
                            ? 'bg-primary-950 text-primary-300 border border-primary-900/50'
                            : note.tag === 'item'
                            ? 'bg-amber-950 text-amber-400 border border-amber-900/50'
                            : note.tag === 'ability'
                            ? 'bg-purple-950 text-purple-400 border border-purple-900/50'
                            : note.tag === 'tera'
                            ? 'bg-rose-950 text-rose-400 border border-rose-900/50'
                            : 'bg-surface-800 text-surface-400'
                        }`}>
                          {note.tag || 'general'}
                        </span>
                        
                        <button 
                          onClick={() => deleteNote(note.id)}
                          className="text-surface-600 hover:text-danger-500 opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2 cursor-pointer"
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                      <p className="text-surface-300 pr-4">{note.text}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-surface-500 italic text-center py-4">No notes recorded yet for this fight.</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      )}
        </div>
      </div>

      {/* SEARCH SELECT OVERLAY MODAL FOR OPPONENTS */}
      {activeOpponentIndex !== null && (
        <Modal
          isOpen={true}
          onClose={() => {
            setActiveOpponentIndex(null);
            setPokemonSearch('');
          }}
          title={`Choose Pokémon for Slot ${activeOpponentIndex + 1}`}
        >
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-surface-500" size={16} />
              <input
                type="text"
                value={pokemonSearch}
                onChange={(e) => setPokemonSearch(e.target.value)}
                placeholder="Search by Pokémon name..."
                className="w-full bg-surface-950 border border-surface-800 rounded-xl pl-9 pr-4 py-2 text-sm text-surface-200 outline-none focus:border-primary-500/50"
              />
            </div>

            {pokemonSearch.trim().length === 0 && metaPokemon.length > 0 && (
              <div className="space-y-2 border-b border-surface-800 pb-3">
                <span className="hud-label block">Popular Meta Picks</span>
                <div className="grid grid-cols-3 gap-2 max-h-[160px] overflow-y-auto pr-1">
                  {metaPokemon.map((pkmn) => (
                    <button
                      key={pkmn.id}
                      onClick={() => handleSelectOpponent(activeOpponentIndex, pkmn)}
                      className="flex items-center gap-2 p-1.5 rounded-xl bg-night-900/70 border border-surface-800 hover:bg-surface-900 hover:border-primary-500/30 cursor-pointer transition-all duration-150 text-left"
                    >
                      <img src={pkmn.sprite} alt={pkmn.name} className="w-8 h-8 object-contain shrink-0" />
                      <span className="font-bold text-white text-[10px] truncate">{pkmn.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {searchedPokemon.map((pkmn) => (
                <div
                  key={pkmn.id}
                  onClick={() => handleSelectOpponent(activeOpponentIndex, pkmn)}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-night-900/70 border border-surface-800 hover:bg-surface-900 hover:border-primary-500/30 cursor-pointer transition-all duration-150"
                >
                  <img src={pkmn.sprite} alt={pkmn.name} className="w-10 h-10 object-contain shrink-0" />
                  <div className="min-w-0">
                    <span className="font-bold text-white text-xs block truncate">{pkmn.name}</span>
                    <span className="text-[9px] text-surface-500 uppercase tracking-wide">BST {pkmn.baseStats.hp + pkmn.baseStats.attack + pkmn.baseStats.defense + pkmn.baseStats.spAtk + pkmn.baseStats.spDef + pkmn.baseStats.speed}</span>
                  </div>
                </div>
              ))}
              
              {searchedPokemon.length === 0 && (
                <div className="col-span-2 py-8 text-center text-xs text-surface-500">
                  No competitive Pokémon matches found.
                </div>
              )}
            </div>

            <div className="flex gap-2 pt-2 border-t border-surface-800/80">
              <Button 
                variant="secondary" 
                size="sm"
                className="w-full"
                onClick={() => handleSelectOpponent(activeOpponentIndex, null)}
              >
                Clear Slot
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* END OF BATTLE REVIEW MODAL */}
      {isReviewOpen && activeTeam && (
        <Modal
          isOpen={true}
          onClose={() => setIsReviewOpen(false)}
          title="End Battle Review & Evaluation"
        >
          <div className="space-y-4 text-xs">
            {/* Victory / Defeat Toggle */}
            <div className="space-y-1.5">
              <label className="hud-label block">Battle Outcome</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setReviewResult('win')}
                  className={`py-3 rounded-xl border text-center font-bold tracking-wide transition-all cursor-pointer ${
                    reviewResult === 'win'
                      ? 'bg-success-500/10 text-success-300 border-success-500/50 shadow-[0_0_24px_-6px_rgba(34,197,94,0.6)]'
                      : 'bg-night-900/70 text-surface-500 border-surface-800 hover:border-surface-700'
                  }`}
                >
                  VICTORY
                </button>
                <button
                  onClick={() => setReviewResult('loss')}
                  className={`py-3 rounded-xl border text-center font-bold tracking-wide transition-all cursor-pointer ${
                    reviewResult === 'loss'
                      ? 'bg-danger-500/10 text-danger-300 border-danger-500/50 shadow-[0_0_24px_-6px_rgba(244,63,94,0.6)]'
                      : 'bg-night-900/70 text-surface-500 border-surface-800 hover:border-surface-700'
                  }`}
                >
                  DEFEAT
                </button>
              </div>
            </div>

            {/* MVP Selection */}
            <div className="space-y-1.5">
              <label className="hud-label block">Battle MVP</label>
              <div className="grid grid-cols-3 gap-2">
                {activeTeam.slots.filter(s => s.pokemon !== null).map((slot) => {
                  const name = slot.pokemon!.name;
                  return (
                    <button
                      key={name}
                      onClick={() => setReviewMvp(name)}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        reviewMvp === name
                          ? 'bg-primary-500/10 text-primary-400 border-primary-500/40'
                          : 'bg-night-900/70 text-surface-400 border-surface-800 hover:border-surface-700'
                      }`}
                    >
                      <img src={slot.pokemon!.sprite} alt={name} className="w-8 h-8 object-contain" />
                      <span className="text-[10px] font-bold truncate max-w-full block">{name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Score Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline">
                <label className="hud-label">Performance Evaluation Score</label>
                <span className="hud-value text-sm font-extrabold text-accent-400">{battleScore}/100</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={battleScore}
                onChange={(e) => setBattleScore(Number(e.target.value))}
                className="w-full h-1.5 bg-surface-950 rounded-lg appearance-none cursor-pointer accent-accent-500"
              />
            </div>

            {/* Textarea Mistake & Play */}
            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <label className="hud-label block">Biggest Mistake / Exposure</label>
                <textarea
                  value={biggestMistake}
                  onChange={(e) => setBiggestMistake(e.target.value)}
                  placeholder="e.g. Switched in Garchomp into a predicted Ice Spinner, leading to early loss."
                  rows={2}
                  className="w-full bg-surface-950 border border-surface-800 rounded-xl p-3 text-xs text-surface-200 focus:outline-none focus:border-primary-500/50 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="hud-label block">Best Play / Success Core</label>
                <textarea
                  value={bestPlay}
                  onChange={(e) => setBestPlay(e.target.value)}
                  placeholder="e.g. Trick Room sweep with Farigiraf allowed clean cleanup against Hyper Offense."
                  rows={2}
                  className="w-full bg-surface-950 border border-surface-800 rounded-xl p-3 text-xs text-surface-200 focus:outline-none focus:border-primary-500/50 resize-none"
                />
              </div>
            </div>

            {/* Save Buttons */}
            <div className="flex gap-3 pt-3 border-t border-surface-800/80">
              <Button 
                variant="secondary" 
                size="sm" 
                className="flex-1"
                onClick={() => setIsReviewOpen(false)}
              >
                Back to Battle
              </Button>
              <Button 
                variant="accent" 
                size="sm" 
                className="flex-1"
                onClick={handleEndBattleSubmit}
              >
                Save Log & Exit
              </Button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
