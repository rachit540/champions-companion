import React, { useState, useMemo, useRef } from 'react';
import { 
  Hammer, 
  Trash2, 
  Save, 
  Copy, 
  Plus, 
  Sliders, 
  Sparkles,
  Search,
  Download,
  Upload
} from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useTeamStore } from '../stores/team-store';
import { analyzeTeam } from '../lib/team-analysis';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { searchPokemon } from '../lib/search';
import { getTypeColor } from '../lib/type-calc';
import type { Pokemon } from '../types/pokemon';

export const TeamBuilderPage: React.FC = () => {
  const { pokemon, moves, items } = usePokemonStore();
  const { 
    teams, 
    currentTeam, 
    setCurrentTeam, 
    createNewTeam, 
    updateCurrentTeamSlot, 
    updateCurrentTeamMeta, 
    saveTeam, 
    deleteTeam,
    duplicateTeam
  } = useTeamStore();

  // Search & Selector overlay modal state
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [pokemonSearch, setPokemonSearch] = useState('');
  
  // Custom stats panel drawer state
  const [statsSlotId, setStatsSlotId] = useState<string | null>(null);

  // Active analysis category tab
  const [analysisTab, setAnalysisTab] = useState<'overview' | 'weakness' | 'coverage' | 'synergy' | 'threats'>('overview');

  // Compute live analysis
  const analysis = useMemo(() => {
    return analyzeTeam(currentTeam, pokemon, moves);
  }, [currentTeam, pokemon, moves]);

  // Expanded list of all selectable Pokémon including alternate forms
  const expandedPokemon = useMemo(() => {
    const list: Pokemon[] = [];
    pokemon.forEach(p => {
      // Add base form
      list.push(p);
      
      // Add alternate forms
      if (p.alternateForms) {
        p.alternateForms.forEach(form => {
          list.push({
            id: p.id,
            name: form.name,
            types: form.types,
            baseStats: form.baseStats,
            abilities: form.abilities,
            hiddenAbility: form.hiddenAbility,
            moves: form.moves || p.moves,
            sprite: form.sprite || p.sprite,
            evolutionLine: p.evolutionLine,
            isLegendary: p.isLegendary,
            isMythical: p.isMythical,
            isFullyEvolved: p.isFullyEvolved,
            suggestedRoles: p.suggestedRoles,
            generation: p.generation,
            megaEvolution: p.megaEvolution,
            megaEvolutions: p.megaEvolutions,
            commonSets: p.commonSets
          });
        });
      }
    });
    return list;
  }, [pokemon]);

  // Autocomplete Pokémon results
  const searchedPokemon = useMemo(() => {
    if (pokemonSearch.trim().length === 0) {
      // Show top fully evolved/competitive as recommendation
      return expandedPokemon.filter(p => p.isFullyEvolved || p.isLegendary).slice(0, 12);
    }
    return searchPokemon(pokemonSearch, expandedPokemon, 12);
  }, [pokemonSearch, expandedPokemon]);

  const handleSelectPokemon = (slotId: string, p: Pokemon | null) => {
    updateCurrentTeamSlot(slotId, { pokemon: p });
    setActiveSlotId(null);
    setPokemonSearch('');
  };

  const handleSaveTeam = () => {
    saveTeam();
    alert('Team saved successfully!');
  };

  // Export current team as a JSON file download
  const handleExportTeam = () => {
    const teamData = JSON.stringify(currentTeam, null, 2);
    const blob = new Blob([teamData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentTeam.name.replace(/[^a-zA-Z0-9]/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import team from a JSON file
  const importInputRef = useRef<HTMLInputElement>(null);
  const handleImportTeam = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data && data.slots && Array.isArray(data.slots)) {
          // Generate new ID so it doesn't clash with existing teams
          const newId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9);
          const importedTeam = {
            ...data,
            id: newId,
            name: data.name || 'Imported Team',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setCurrentTeam(importedTeam);
          saveTeam(importedTeam);
          alert('Team imported successfully!');
        } else {
          alert('Invalid team file format.');
        }
      } catch {
        alert('Failed to parse team file.');
      }
    };
    reader.readAsText(file);
    // Reset input so same file can be re-imported
    e.target.value = '';
  };

  // EV stat helper
  const handleEvChange = (slotId: string, stat: string, val: number) => {
    const slot = currentTeam.slots.find(s => s.slotId === slotId);
    if (!slot) return;
    const newEvs = { ...slot.evs, [stat]: val };
    
    // Check total max (510)
    const total = Object.values(newEvs).reduce((a, b) => a + b, 0);
    if (total <= 510) {
      updateCurrentTeamSlot(slotId, { evs: newEvs as any });
    }
  };

  // Quick stats loader
  const loadQuickStats = (slotId: string, spread: 'offensive' | 'defensive' | 'speed') => {
    const slot = currentTeam.slots.find(s => s.slotId === slotId);
    if (!slot || !slot.pokemon) return;
    
    let evs = { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
    if (spread === 'offensive') {
      const isSpecial = slot.pokemon.baseStats.spAtk > slot.pokemon.baseStats.attack;
      evs = { hp: 4, attack: isSpecial ? 0 : 252, defense: 0, spAtk: isSpecial ? 252 : 0, spDef: 0, speed: 252 };
    } else if (spread === 'defensive') {
      evs = { hp: 252, attack: 0, defense: 128, spAtk: 0, spDef: 128, speed: 0 };
    } else if (spread === 'speed') {
      evs = { hp: 4, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 252 };
    }
    updateCurrentTeamSlot(slotId, { evs });
  };

  return (
    <div className="page-container space-y-6 animate-fade-in pb-12">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-surface-850/60 pb-5">
        <div className="space-y-1">
          <h1 className="page-title flex items-center gap-2">
            <Hammer className="text-primary-500" size={28} />
            <span>Interactive Team Builder</span>
          </h1>
          <input
            type="text"
            value={currentTeam.name}
            onChange={(e) => updateCurrentTeamMeta({ name: e.target.value })}
            className="bg-transparent text-sm text-surface-200 border-b border-transparent hover:border-surface-700 focus:border-primary-500 focus:outline-none py-0.5 font-semibold w-64"
            placeholder="Edit Team Name..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Saved teams select drop */}
          <select
            value={currentTeam.id}
            onChange={(e) => {
              if (e.target.value === 'new') {
                createNewTeam('New Team Workspace');
              } else {
                const team = teams.find(t => t.id === e.target.value);
                if (team) setCurrentTeam(team);
              }
            }}
            className="bg-surface-900 border border-surface-800 rounded-xl px-3 py-2 text-xs text-surface-200 focus:outline-none mr-2"
          >
            <option value={currentTeam.id}>Workspace: {currentTeam.name}</option>
            {teams.filter(t => t.id !== currentTeam.id).map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
            <option value="new">+ Create New Team</option>
          </select>

          <Button variant="glass" size="sm" leftIcon={<Plus size={14} />} onClick={() => createNewTeam('New Team Workspace')}>
            New Workspace
          </Button>
          <Button variant="secondary" size="sm" leftIcon={<Copy size={14} />} onClick={() => duplicateTeam(currentTeam.id)}>
            Duplicate
          </Button>
          <Button variant="danger" size="sm" leftIcon={<Trash2 size={14} />} onClick={() => deleteTeam(currentTeam.id)}>
            Delete
          </Button>
          <Button variant="glass" size="sm" leftIcon={<Download size={14} />} onClick={handleExportTeam}>
            Export
          </Button>
          <Button variant="glass" size="sm" leftIcon={<Upload size={14} />} onClick={() => importInputRef.current?.click()}>
            Import
          </Button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json"
            onChange={handleImportTeam}
            className="hidden"
          />
          <Button variant="primary" size="sm" leftIcon={<Save size={14} />} onClick={handleSaveTeam}>
            Save Team
          </Button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left column: 6 Team Slots */}
        <div className="xl:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentTeam.slots.map((slot, index) => {
              const isSlotPopulated = slot.pokemon !== null;
              const p = slot.pokemon;

              return (
                <Card 
                  key={slot.slotId}
                  className="p-5 border-surface-850 bg-surface-900/60 backdrop-blur flex flex-col justify-between min-h-[300px]"
                >
                  {isSlotPopulated && p ? (
                    <div className="space-y-4">
                      {/* Slot Header Row */}
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.sprite}
                            alt={p.name}
                            className="w-12 h-12 object-contain"
                          />
                          <div>
                            <h3 className="font-extrabold text-white text-sm">{p.name}</h3>
                            <div className="flex gap-1 mt-1">
                              {p.types.map(t => (
                                <span 
                                  key={t} 
                                  className="px-1.5 py-0.2 rounded text-[8px] font-bold text-white uppercase"
                                  style={{ backgroundColor: getTypeColor(t) }}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => setStatsSlotId(slot.slotId)}
                            className="p-1 rounded bg-surface-950/40 hover:bg-surface-800 text-surface-400 hover:text-white transition-colors duration-150 cursor-pointer"
                            title="Edit EVs/Stats"
                          >
                            <Sliders size={14} />
                          </button>
                          <button
                            onClick={() => handleSelectPokemon(slot.slotId, null)}
                            className="p-1 rounded bg-surface-950/40 hover:bg-danger-950/30 text-surface-400 hover:text-danger-400 transition-colors duration-150 cursor-pointer"
                            title="Remove Pokemon"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Dropdown controls */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {/* Ability Select */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-surface-500 uppercase">Ability</label>
                          <select
                            value={slot.ability}
                            onChange={(e) => updateCurrentTeamSlot(slot.slotId, { ability: e.target.value })}
                            className="w-full bg-surface-950 border border-surface-850 rounded-lg px-2 py-1 text-surface-300 focus:outline-none"
                          >
                            {p.abilities.map(a => <option key={a} value={a}>{a}</option>)}
                            {p.hiddenAbility && <option value={p.hiddenAbility}>{p.hiddenAbility} (HA)</option>}
                          </select>
                        </div>

                        {/* Item Select */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-surface-500 uppercase">Held Item</label>
                          <select
                            value={slot.item}
                            onChange={(e) => updateCurrentTeamSlot(slot.slotId, { item: e.target.value })}
                            className="w-full bg-surface-950 border border-surface-850 rounded-lg px-2 py-1 text-surface-300 focus:outline-none"
                          >
                            <option value="">No Item</option>
                            {/* If Mega Evolution exists, include mega stone */}
                            {p.megaEvolution && (
                              <option value={`${p.name}ite`}>{p.name}ite (Mega Stone)</option>
                            )}
                            {items.map(i => <option key={i.name} value={i.name}>{i.name}</option>)}
                          </select>
                        </div>
                      </div>

                      {/* Moves select list */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-surface-500 uppercase">Moveset (Pick 4)</label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {[0, 1, 2, 3].map((moveIndex) => (
                            <select
                              key={moveIndex}
                              value={slot.moves[moveIndex] || ''}
                              onChange={(e) => {
                                const nextMoves = [...slot.moves];
                                nextMoves[moveIndex] = e.target.value;
                                updateCurrentTeamSlot(slot.slotId, { moves: nextMoves.filter(Boolean) });
                              }}
                              className="bg-surface-950 border border-surface-850 rounded-lg px-2 py-1 text-[11px] text-surface-300 focus:outline-none truncate"
                            >
                              <option value="">-- Select Move --</option>
                              {p.moves.map(m => <option key={m} value={m}>{m}</option>)}
                            </select>
                          ))}
                        </div>
                      </div>

                      {/* Mega evolution Toggle */}
                      {p.megaEvolution && (
                        <div className="flex items-center justify-between py-1 bg-primary-950/20 border border-primary-500/10 p-3 rounded-xl">
                          <div className="flex items-center gap-2">
                            <Sparkles size={14} className="text-primary-400" />
                            <span className="text-xs font-bold text-surface-200">Mega Evolve in battle</span>
                          </div>
                          <input
                            type="checkbox"
                            checked={slot.isMega}
                            onChange={(e) => updateCurrentTeamSlot(slot.slotId, { isMega: e.target.checked })}
                            className="rounded text-primary-500 focus:ring-primary-500"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div 
                      onClick={() => setActiveSlotId(slot.slotId)}
                      className="flex-grow border-2 border-dashed border-surface-800 hover:border-primary-500/30 rounded-xl flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-colors duration-150 bg-surface-950/20 hover:bg-surface-950/40"
                    >
                      <Plus className="text-surface-600 mb-2" size={28} />
                      <span className="text-xs font-bold text-surface-400">Add Pokémon</span>
                      <span className="text-[10px] text-surface-600 mt-0.5">Slot {index + 1}</span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right column: Synergy, Weakness & Scores analysis dashboard */}
        <div className="space-y-6">
          {/* Team Score Display Card */}
          <Card variant="glass" className="p-6 space-y-4 glow-primary">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-white text-base">Overall Team Score</h3>
                <p className="text-[10px] text-surface-400">Based on competitive role synergy & stats.</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-primary-950 border-2 border-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <span className="text-xl font-black text-primary-300">{analysis.score.overall}/100</span>
              </div>
            </div>

            {/* Score category bars */}
            <div className="space-y-2 text-xs">
              {[
                { name: 'Offensive power', val: analysis.score.offense },
                { name: 'Defensive resistances', val: analysis.score.defense },
                { name: 'Speed Control utility', val: analysis.score.speedControl },
                { name: 'Type coverage scope', val: analysis.score.coverage },
              ].map((c, cIdx) => (
                <div key={cIdx} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-surface-400">{c.name}</span>
                    <span className="text-white font-bold">{c.val}/100</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-800 overflow-hidden">
                    <div 
                      className="h-full bg-primary-500 rounded-full" 
                      style={{ width: `${c.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Analysis Categories Tab panel */}
          <Card className="flex flex-col">
            <div className="flex border-b border-surface-850 text-[10px] font-bold">
              {[
                { id: 'overview', label: 'Cores' },
                { id: 'weakness', label: 'Def Weakness' },
                { id: 'coverage', label: 'Off Coverage' },
                { id: 'threats', label: 'Threats' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setAnalysisTab(t.id as any)}
                  className={`flex-1 py-2.5 text-center cursor-pointer transition-colors duration-150 ${
                    analysisTab === t.id 
                      ? 'border-b-2 border-primary-500 text-primary-400 bg-surface-950/20' 
                      : 'text-surface-400 hover:text-surface-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 min-h-[300px] max-h-[400px] overflow-y-auto">
              {analysisTab === 'overview' && (
                <div className="space-y-4 text-xs">
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-2">Team Synergies & Cores</h4>
                  {analysis.synergies.map((syn, synIdx) => (
                    <div key={synIdx} className="p-3 rounded-lg bg-surface-950/30 border border-surface-850/60 flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-1 ${
                        syn.status === 'complete' ? 'bg-success-500/10 text-success-500' :
                        syn.status === 'partial' ? 'bg-warning-500/10 text-warning-500' : 'bg-surface-800 text-surface-500'
                      }`}>
                        <Plus size={10} />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-white leading-tight">{syn.name}</p>
                        <p className="text-[10px] text-surface-400 leading-normal">{syn.description}</p>
                        {syn.status === 'partial' && (
                          <p className="text-[10px] text-warning-400 font-semibold mt-1">Missing: {syn.missing}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {analysisTab === 'weakness' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-2">Defensive Vulnerability</h4>
                  <div className="space-y-2 text-xs">
                    {analysis.weaknesses.map((w) => {
                      if (w.weakCount === 0) return null;
                      
                      let barColor = 'bg-success-500';
                      if (w.weakCount >= 3) barColor = 'bg-danger-500';
                      else if (w.weakCount === 2) barColor = 'bg-warning-500';

                      return (
                        <div key={w.type} className="flex items-center gap-2">
                          <span 
                            className="w-16 px-1.5 py-0.5 rounded text-[9px] font-bold text-white uppercase text-center"
                            style={{ backgroundColor: getTypeColor(w.type) }}
                          >
                            {w.type}
                          </span>
                          <div className="flex-1 h-3 rounded-full bg-surface-800 overflow-hidden relative">
                            <div 
                              className={`h-full ${barColor}`} 
                              style={{ width: `${(w.weakCount / 4) * 100}%` }}
                            />
                            <span className="absolute right-2 top-0 text-[9px] font-bold text-white">
                              {w.weakCount} weak
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    {analysis.weaknesses.every(w => w.weakCount === 0) && (
                      <p className="text-center text-surface-500 py-8">Add Pokemon to calculate defensive weaknesses.</p>
                    )}
                  </div>
                </div>
              )}

              {analysisTab === 'coverage' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-2">Offensive Coverage Gaps</h4>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {analysis.offensiveCoverage.map((o) => (
                      <div 
                        key={o.type}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                          o.isCovered 
                            ? 'bg-success-500/5 border-success-500/10 text-success-400' 
                            : 'bg-danger-500/5 border-danger-500/15 text-danger-400'
                        }`}
                      >
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: getTypeColor(o.type) }}
                        />
                        <span className="font-semibold">{o.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analysisTab === 'threats' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-2">Top Predicted Meta Threats</h4>
                  {analysis.threats.length > 0 ? (
                    analysis.threats.map((threat, tIdx) => (
                      <div key={tIdx} className="p-3 rounded-lg bg-surface-950/40 border border-surface-800/80 space-y-2">
                        <div className="flex justify-between items-center gap-2">
                          <span className="font-extrabold text-white text-xs">{threat.pokemon.name}</span>
                          <div className="flex text-danger-500">
                            {Array.from({ length: threat.level }).map((_, i) => (
                              <span key={i}>★</span>
                            ))}
                          </div>
                        </div>
                        <ul className="text-[10px] text-surface-400 list-disc list-inside space-y-0.5">
                          {threat.reasons.map((r, rIdx) => <li key={rIdx}>{r}</li>)}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-surface-500 py-8">Add Pokemon to scan meta threats.</p>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* Coach Suggestions Strip */}
          {analysis.suggestions.length > 0 && (
            <Card className="p-5 border-primary-500/10 bg-primary-950/10 space-y-3">
              <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={14} />
                <span>Coach Suggestions</span>
              </h4>
              
              {analysis.suggestions.map((sug, sugIdx) => (
                <div key={sugIdx} className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg bg-surface-950/40 border border-surface-850/60 leading-relaxed text-surface-200">
                    <p className="font-semibold text-white">
                      Swap <span className="text-danger-400">{sug.replaceName}</span> with{' '}
                      <span className="text-success-400 font-bold">{sug.replacement.name}</span>
                    </p>
                    <ul className="text-[10px] text-surface-400 list-disc list-inside mt-1.5 space-y-0.5">
                      {sug.reasons.map((r, rIdx) => <li key={rIdx}>{r}</li>)}
                    </ul>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[9px] text-surface-500">Est. Score boost:</span>
                      <span className="text-[10px] font-bold text-primary-300">+{sug.scoreImprovement} points</span>
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>

      {/* MODAL A: Pokemon Selector */}
      <Modal
        isOpen={activeSlotId !== null}
        onClose={() => {
          setActiveSlotId(null);
          setPokemonSearch('');
        }}
        title="Add Pokémon to Roster"
        size="lg"
      >
        <div className="space-y-4">
          <div className="flex items-center bg-surface-950 border border-surface-800 rounded-xl px-3 py-2">
            <Search size={16} className="text-surface-500 mr-2" />
            <input
              type="text"
              placeholder="Search by name, typing, or role..."
              value={pokemonSearch}
              onChange={(e) => setPokemonSearch(e.target.value)}
              className="bg-transparent text-sm text-white placeholder-surface-650 outline-none w-full"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto p-1">
            {searchedPokemon.map((p) => (
              <div
                key={p.id}
                onClick={() => handleSelectPokemon(activeSlotId!, p)}
                className="p-3 rounded-xl border border-surface-800 bg-surface-950/20 hover:bg-surface-800/40 hover:border-primary-500/20 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-150"
              >
                <img
                  src={p.sprite}
                  alt={p.name}
                  className="w-16 h-16 object-contain mb-1"
                />
                <span className="font-bold text-white text-xs truncate w-full">{p.name}</span>
                <div className="flex gap-0.5 justify-center mt-1">
                  {p.types.map(t => (
                    <div 
                      key={t}
                      className="px-1 py-0.2 rounded text-[7px] text-white font-bold uppercase"
                      style={{ backgroundColor: getTypeColor(t) }}
                    >
                      {t.slice(0, 3)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL B: Custom Stats drawer */}
      <Modal
        isOpen={statsSlotId !== null}
        onClose={() => setStatsSlotId(null)}
        title="Customize Effort Values (EVs)"
        size="md"
      >
        {(() => {
          const slot = currentTeam.slots.find(s => s.slotId === statsSlotId);
          if (!slot || !slot.pokemon) return null;
          const p = slot.pokemon;
          
          const statsList: { stat: string; label: string; max: number }[] = [
            { stat: 'hp', label: 'HP', max: 252 },
            { stat: 'attack', label: 'Attack', max: 252 },
            { stat: 'defense', label: 'Defense', max: 252 },
            { stat: 'spAtk', label: 'Sp. Atk', max: 252 },
            { stat: 'spDef', label: 'Sp. Def', max: 252 },
            { stat: 'speed', label: 'Speed', max: 252 },
          ];
          
          const totalEvsUsed = Object.values(slot.evs).reduce((a, b) => a + b, 0);

          return (
            <div className="space-y-5">
              <div className="flex justify-between items-center bg-surface-950/40 p-4 rounded-xl border border-surface-800/80">
                <div>
                  <h4 className="font-extrabold text-white text-sm">{p.name} EVs</h4>
                  <p className="text-[10px] text-surface-400">Total remaining points: {510 - totalEvsUsed}/510</p>
                </div>
                <div className="h-2 w-32 bg-surface-850 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500" 
                    style={{ width: `${(totalEvsUsed / 510) * 100}%` }}
                  />
                </div>
              </div>

              {/* Quick Loaders */}
              <div className="flex justify-center gap-2">
                <Button variant="glass" size="sm" onClick={() => loadQuickStats(slot.slotId, 'offensive')}>
                  Max Offense Spread
                </Button>
                <Button variant="glass" size="sm" onClick={() => loadQuickStats(slot.slotId, 'defensive')}>
                  Bulky Pivot Spread
                </Button>
                <Button variant="glass" size="sm" onClick={() => loadQuickStats(slot.slotId, 'speed')}>
                  Max Speed Spread
                </Button>
              </div>

              {/* Sliders */}
              <div className="space-y-4 pt-2">
                {statsList.map((item) => (
                  <div key={item.stat} className="grid grid-cols-5 items-center gap-3 text-xs">
                    <span className="col-span-1 font-bold text-surface-400">{item.label}</span>
                    <input
                      type="range"
                      min={0}
                      max={252}
                      step={4}
                      value={(slot.evs as any)[item.stat] || 0}
                      onChange={(e) => handleEvChange(slot.slotId, item.stat, parseInt(e.target.value, 10))}
                      className="col-span-3 h-1 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                    <span className="col-span-1 text-right font-mono font-bold text-white bg-surface-950 px-2 py-0.5 rounded border border-surface-850">
                      {(slot.evs as any)[item.stat] || 0}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-3 border-t border-surface-850">
                <Button variant="primary" onClick={() => setStatsSlotId(null)}>
                  Close & Apply
                </Button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
};
