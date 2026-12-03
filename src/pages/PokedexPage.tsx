import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  SlidersHorizontal, 
  Grid2X2, 
  List, 
  Heart, 
  ArrowLeft, 
  FileText,
  Shield, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useFavoritesStore } from '../stores/favorites-store';
import { useNotesStore } from '../stores/notes-store';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StatBar } from '../components/ui/StatBar';
import { getDefensiveProfile, getTypeColor, calculateBST } from '../lib/type-calc';
import type { PokemonType, PokemonRole, Move } from '../types/pokemon';

export const PokedexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pokemon, moves } = usePokemonStore();
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const { getNote, setNote } = useNotesStore();

  const activeId = searchParams.get('id');
  const initialSearch = searchParams.get('search') || '';

  // Pokédex Browser States
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [selectedGen, setSelectedGen] = useState<string>('All');
  const [selectedClass, setSelectedClass] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('id');
  const [isGridView, setIsGridView] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Sync searchQuery when search param changes (e.g. from header search)
  useEffect(() => {
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  // Detail View States
  const [noteText, setNoteText] = useState('');
  const [activeTab, setActiveTab] = useState<'stats' | 'moves' | 'sets' | 'notes'>('stats');
  const [activeOptionIndex, setActiveOptionIndex] = useState<number>(0);

  // Reset form selection when active Pokemon changes
  useEffect(() => {
    setActiveOptionIndex(0);
  }, [activeId]);

  // Load notes when opening Detail View
  const selectedPokemon = useMemo(() => {
    if (!activeId) return null;
    return pokemon.find(p => p.id === parseInt(activeId, 10));
  }, [activeId, pokemon]);

  useEffect(() => {
    if (selectedPokemon) {
      setNoteText(getNote(selectedPokemon.id));
      setActiveTab('stats');
    }
  }, [selectedPokemon, getNote]);

  const handleNoteSave = () => {
    if (selectedPokemon) {
      setNote(selectedPokemon.id, noteText);
    }
  };

  // Filter & Sort Logic
  const filteredPokemon = useMemo(() => {
    return pokemon
      .filter((p) => {
        // Search filter
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.abilities.some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
          p.hiddenAbility?.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Type filter
        const matchesType = selectedType === 'All' || p.types.includes(selectedType as PokemonType);

        // Role filter
        const matchesRole = selectedRole === 'All' || p.suggestedRoles.includes(selectedRole as PokemonRole);

        // Gen filter
        const matchesGen = selectedGen === 'All' || p.generation === parseInt(selectedGen, 10);

        // Class filter
        let matchesClass = true;
        if (selectedClass === 'Legendary') matchesClass = p.isLegendary;
        else if (selectedClass === 'Mega Available') matchesClass = p.megaEvolution !== null;
        else if (selectedClass === 'Favorites') matchesClass = isFavorite(p.id);

        return matchesSearch && matchesType && matchesRole && matchesGen && matchesClass;
      })
      .sort((a, b) => {
        // Sort Logic
        if (sortBy === 'id') return a.id - b.id;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'bst') return calculateBST(b.baseStats) - calculateBST(a.baseStats);
        if (sortBy === 'speed') return b.baseStats.speed - a.baseStats.speed;
        if (sortBy === 'attack') return Math.max(b.baseStats.attack, b.baseStats.spAtk) - Math.max(a.baseStats.attack, a.baseStats.spAtk);
        return 0;
      });
  }, [pokemon, searchQuery, selectedType, selectedRole, selectedGen, selectedClass, sortBy, isFavorite]);

  const typesList = ['All', 'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice', 'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'];
  const rolesList = ['All', 'Physical Sweeper', 'Special Sweeper', 'Setup Sweeper', 'Bulky Attacker', 'Tank', 'Wall', 'Pivot', 'Support', 'Trick Room', 'Speed Control', 'Weather Setter', 'Hazard Setter', 'Hazard Remover'];
  const gensList = ['All', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  // Build options for all available forms
  const formOptions = useMemo(() => {
    if (!selectedPokemon) return [{ label: 'Base', type: 'base', index: -1 }];
    const p = selectedPokemon;
    const options = [{ label: 'Base', type: 'base', index: -1 }];
    if (p.alternateForms) {
      p.alternateForms.forEach((form, idx) => {
        let label = form.name.replace(p.name + '-', '');
        options.push({ label, type: 'alt', index: idx });
      });
    }
    if (p.megaEvolutions) {
      p.megaEvolutions.forEach((mega, idx) => {
        let label = 'Mega';
        if (p.megaEvolutions && p.megaEvolutions.length > 1) {
          label = mega.name.includes(' X') ? 'Mega X' : mega.name.includes(' Y') ? 'Mega Y' : `Mega ${idx + 1}`;
        }
        options.push({ label, type: 'mega', index: idx });
      });
    }
    return options;
  }, [selectedPokemon]);

  // Resolve active form stats and type dynamically
  const activeForm = useMemo(() => {
    if (!selectedPokemon) {
      return {
        name: '',
        types: ['Normal'] as [PokemonType],
        baseStats: { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 },
        abilities: [] as string[],
        hiddenAbility: null as string | null,
        sprite: '',
        moves: [] as string[],
        isMega: false
      };
    }
    const p = selectedPokemon;
    const opt = formOptions[activeOptionIndex] || { type: 'base', index: -1 };
    if (opt.type === 'mega' && p.megaEvolutions && p.megaEvolutions[opt.index]) {
      const mega = p.megaEvolutions[opt.index];
      return {
        name: mega.name,
        types: mega.types,
        baseStats: mega.baseStats,
        abilities: [mega.ability],
        hiddenAbility: null,
        sprite: mega.sprite || p.sprite,
        moves: p.moves,
        isMega: true
      };
    }
    if (opt.type === 'alt' && p.alternateForms && p.alternateForms[opt.index]) {
      const alt = p.alternateForms[opt.index];
      return {
        name: alt.name,
        types: alt.types,
        baseStats: alt.baseStats,
        abilities: alt.abilities || p.abilities,
        hiddenAbility: alt.hiddenAbility || null,
        sprite: alt.sprite || p.sprite,
        moves: alt.moves || p.moves,
        isMega: false
      };
    }
    return {
      name: p.name,
      types: p.types,
      baseStats: p.baseStats,
      abilities: p.abilities,
      hiddenAbility: p.hiddenAbility,
      sprite: p.sprite,
      moves: p.moves,
      isMega: false
    };
  }, [selectedPokemon, formOptions, activeOptionIndex]);

  const defProfile = useMemo(() => {
    return getDefensiveProfile(activeForm.types);
  }, [activeForm]);

  const bst = useMemo(() => {
    return calculateBST(activeForm.baseStats);
  }, [activeForm]);

  // Get move details for table
  const pokemonMovesDetails = useMemo(() => {
    return activeForm.moves.map(mName => {
      return moves.find(m => m.name.toLowerCase() === mName.toLowerCase());
    }).filter(Boolean) as Move[];
  }, [activeForm, moves]);

  // Detail View Layout
  if (selectedPokemon) {
    const p = selectedPokemon;
    const isFav = isFavorite(p.id);

    return (
      <div className="page-container space-y-6 animate-fade-in">
        {/* Detail Header navigation banner */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            onClick={() => {
              // Retain searches if returning
              searchParams.delete('id');
              setSearchParams(searchParams);
            }}
            className="flex items-center gap-2 text-sm font-bold text-surface-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Back to Pokédex</span>
          </button>

          <div className="flex items-center gap-2">
            <Button
              variant="glass"
              size="sm"
              leftIcon={<Heart size={16} className={isFav ? 'fill-red-500 text-red-500' : ''} />}
              onClick={() => toggleFavorite(p.id)}
            >
              {isFav ? 'Favorited' : 'Favorite'}
            </Button>
          </div>
        </div>

        {/* Pokemon Main Info Split Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Artwork & Types info */}
          <Card variant="glass" className="p-8 flex flex-col items-center justify-center relative glow-primary">
            {p.isLegendary && (
              <div className="absolute top-4 left-4">
                <Badge variant="accent">Legendary</Badge>
              </div>
            )}
            <div className="absolute top-4 right-4 text-xs font-mono font-bold text-surface-500">
              #{String(p.id).padStart(3, '0')}
            </div>

            <img
              src={activeForm.sprite}
              alt={activeForm.name}
              className={`w-52 h-52 object-contain hover:scale-105 transition-all duration-300 drop-shadow-md my-4 ${activeForm.isMega ? 'animate-pulse drop-shadow-[0_0_20px_rgba(168,85,247,0.65)]' : ''}`}
            />

            <h1 className="text-3xl font-extrabold text-white mb-2 text-center">{activeForm.name}</h1>
            
            <div className="flex gap-2 my-2 justify-center">
              {activeForm.types.map((t) => (
                <Badge key={t} type={t} />
              ))}
            </div>

            {/* Form Switcher Pill Group */}
            {formOptions.length > 1 && (
              <div className="flex flex-wrap gap-1.5 mt-4 p-1 rounded-xl bg-surface-950/60 border border-surface-800/60 w-full justify-center">
                {formOptions.map((opt, idx) => (
                  <button
                    key={opt.label}
                    onClick={() => setActiveOptionIndex(idx)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeOptionIndex === idx
                        ? (opt.type === 'mega' ? 'bg-primary-650 text-white shadow' : 'bg-surface-800 text-white shadow')
                        : 'text-surface-400 hover:text-surface-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div className="w-full border-t border-surface-800/80 mt-6 pt-4 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-surface-400">{activeForm.isMega ? 'Ability:' : 'Abilities:'}</span>
                <span className="text-white font-bold">{activeForm.abilities.join(', ')}</span>
              </div>
              {activeForm.hiddenAbility && (
                <div className="flex justify-between text-xs">
                  <span className="text-surface-400">Hidden Ability:</span>
                  <span className="text-accent-400 font-bold">{activeForm.hiddenAbility}</span>
                </div>
              )}
              <div className="flex justify-between text-xs">
                <span className="text-surface-400">Generation:</span>
                <span className="text-surface-200 font-bold">{p.generation}</span>
              </div>
            </div>
          </Card>

          {/* Card 2: Stats & Matchups tabs */}
          <Card className="lg:col-span-2 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-surface-800/85">
              {[
                { id: 'stats', label: 'Stats & Defensive profile' },
                { id: 'moves', label: 'Moves Database' },
                { id: 'sets', label: 'Competitive Sets' },
                { id: 'notes', label: 'Personal Coaching Notes' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 py-3 text-xs font-bold transition-all duration-150 cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-b-2 border-primary-500 text-primary-400 bg-surface-950/20'
                      : 'text-surface-400 hover:text-surface-200 hover:bg-surface-950/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-6 flex-grow">
              {activeTab === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Base Stats */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Sparkles size={16} className="text-primary-500" />
                      <span>Base stats</span>
                    </h3>
                    <div className="space-y-1">
                      <StatBar label="HP" value={activeForm.baseStats.hp} statName="hp" />
                      <StatBar label="Attack" value={activeForm.baseStats.attack} statName="attack" />
                      <StatBar label="Defense" value={activeForm.baseStats.defense} statName="defense" />
                      <StatBar label="Sp. Atk" value={activeForm.baseStats.spAtk} statName="spAtk" />
                      <StatBar label="Sp. Def" value={activeForm.baseStats.spDef} statName="spDef" />
                      <StatBar label="Speed" value={activeForm.baseStats.speed} statName="speed" />
                    </div>
                    <div className="flex justify-between items-center bg-surface-950/40 p-3 rounded-xl border border-surface-800/80">
                      <span className="text-xs font-bold text-surface-400 uppercase">Base Stat Total (BST)</span>
                      <span className="text-base font-extrabold text-primary-400">{bst}</span>
                    </div>
                  </div>

                  {/* Defensive matchups */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Shield size={16} className="text-primary-500" />
                      <span>Defensive Matchups</span>
                    </h3>
                    <div className="space-y-3 text-xs">
                      {defProfile.quad.length > 0 && (
                        <div>
                          <span className="text-danger-400 font-bold block mb-1">4× Weakness:</span>
                          <div className="flex flex-wrap gap-1">
                            {defProfile.quad.map(t => <Badge key={t} type={t} />)}
                          </div>
                        </div>
                      )}
                      {defProfile.double.length > 0 && (
                        <div>
                          <span className="text-warning-500 font-semibold block mb-1">2× Weakness:</span>
                          <div className="flex flex-wrap gap-1">
                            {defProfile.double.map(t => <Badge key={t} type={t} />)}
                          </div>
                        </div>
                      )}
                      {defProfile.half.length > 0 && (
                        <div>
                          <span className="text-success-500 font-semibold block mb-1">0.5× Resistance:</span>
                          <div className="flex flex-wrap gap-1">
                            {defProfile.half.map(t => <Badge key={t} type={t} />)}
                          </div>
                        </div>
                      )}
                      {defProfile.quarter.length > 0 && (
                        <div>
                          <span className="text-success-400 font-bold block mb-1">0.25× Resistance:</span>
                          <div className="flex flex-wrap gap-1">
                            {defProfile.quarter.map(t => <Badge key={t} type={t} />)}
                          </div>
                        </div>
                      )}
                      {defProfile.immune.length > 0 && (
                        <div>
                          <span className="text-surface-400 font-semibold block mb-1">Immune:</span>
                          <div className="flex flex-wrap gap-1">
                            {defProfile.immune.map(t => <Badge key={t} type={t} />)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'moves' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-surface-800 text-surface-400 font-bold uppercase tracking-wider">
                        <th className="py-2 px-3">Move Name</th>
                        <th className="py-2 px-3">Type</th>
                        <th className="py-2 px-3">Cat</th>
                        <th className="py-2 px-3 text-right">Power</th>
                        <th className="py-2 px-3 text-right">Acc</th>
                        <th className="py-2 px-3 text-right">PP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-850">
                      {pokemonMovesDetails.map((move) => (
                        <tr key={move.name} className="hover:bg-surface-850/30 text-surface-200">
                          <td className="py-2.5 px-3 font-semibold text-white">{move.name}</td>
                          <td className="py-2.5 px-3">
                            <span 
                              className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase"
                              style={{ backgroundColor: getTypeColor(move.type) }}
                            >
                              {move.type}
                            </span>
                          </td>
                          <td className="py-2.5 px-3">{move.category}</td>
                          <td className="py-2.5 px-3 text-right">{move.power || '—'}</td>
                          <td className="py-2.5 px-3 text-right">{move.accuracy ? `${move.accuracy}%` : '—'}</td>
                          <td className="py-2.5 px-3 text-right">{move.pp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'sets' && (
                <div className="space-y-6">
                  {p.commonSets && p.commonSets.length > 0 ? (
                    p.commonSets.map((set, sIdx) => (
                      <div key={sIdx} className="p-4 rounded-xl bg-surface-950/30 border border-surface-800/80 space-y-4">
                        <div className="flex justify-between items-center gap-2">
                          <h4 className="font-bold text-white text-sm">{set.name}</h4>
                          <Badge variant="accent" className="text-[10px]">
                            Usage: {Math.round(set.usage * 100)}%
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div className="space-y-1">
                            <p><span className="text-surface-500">Item:</span> <span className="font-semibold text-white">{set.item}</span></p>
                            <p><span className="text-surface-500">Ability:</span> <span className="font-semibold text-white">{set.ability}</span></p>
                            <p><span className="text-surface-500">Nature:</span> <span className="font-semibold text-white">{set.nature}</span></p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-surface-500 block mb-1">Moveset:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {set.moves.map(m => (
                                <div key={m} className="px-2 py-1 rounded bg-surface-950 border border-surface-850/60 font-semibold text-white truncate">
                                  {m}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-12 text-center text-surface-500">
                      <BookOpen className="mx-auto mb-2 opacity-50" size={32} />
                      <p className="text-sm font-semibold">No competitive sets recorded</p>
                      <p className="text-xs mt-1">This Pokemon currently lacks pre-built sets.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-surface-400">
                    <FileText size={16} className="text-primary-500" />
                    <span>WRITE DOWN BATTLE LOGS OR STRATEGIES</span>
                  </div>
                  <textarea
                    rows={6}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Write custom notes for this Pokemon (e.g. checks/counters, speed-tier details, item recommendations)..."
                    className="w-full p-4 rounded-xl bg-surface-950 border border-surface-800 text-sm text-surface-200 placeholder-surface-650 focus:outline-none focus:border-primary-500 resize-y"
                  />
                  <Button variant="primary" onClick={handleNoteSave}>
                    Save Notes
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // DEFAULT VIEW: Pokédex Browser Grid
  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Top action row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Pokédex Database</h1>
          <p className="page-subtitle">Search stats, suggested roles, and competitive sets.</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Grid/List toggles */}
          <div className="flex rounded-xl bg-surface-900 border border-surface-800 p-1">
            <button
              onClick={() => setIsGridView(true)}
              className={`p-1.5 rounded-lg cursor-pointer ${isGridView ? 'bg-surface-800 text-white' : 'text-surface-500'}`}
            >
              <Grid2X2 size={16} />
            </button>
            <button
              onClick={() => setIsGridView(false)}
              className={`p-1.5 rounded-lg cursor-pointer ${!isGridView ? 'bg-surface-800 text-white' : 'text-surface-500'}`}
            >
              <List size={16} />
            </button>
          </div>

          <Button
            variant="glass"
            leftIcon={<SlidersHorizontal size={16} />}
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'border-primary-500/40 text-primary-400 bg-primary-500/5' : ''}
          >
            Filters
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <Card className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
          {/* Search query */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Search</label>
            <div className="flex items-center bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5">
              <Search size={14} className="text-surface-500 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pokemon, abilities..."
                className="bg-transparent text-xs text-white placeholder-surface-600 outline-none w-full"
              />
            </div>
          </div>

          {/* Type filter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5 text-xs text-surface-200 focus:outline-none"
            >
              {typesList.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Role filter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5 text-xs text-surface-200 focus:outline-none"
            >
              {rolesList.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          {/* Gen filter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Gen</label>
            <select
              value={selectedGen}
              onChange={(e) => setSelectedGen(e.target.value)}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5 text-xs text-surface-200 focus:outline-none"
            >
              {gensList.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          {/* Class filter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5 text-xs text-surface-200 focus:outline-none"
            >
              <option value="All">All Pokemon</option>
              <option value="Legendary">Restricted / Legendary</option>
              <option value="Mega Available">Mega Evolution Available</option>
              <option value="Favorites">Favorited Only</option>
            </select>
          </div>

          {/* Sort selection */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-surface-400 uppercase">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-1.5 text-xs text-surface-200 focus:outline-none"
            >
              <option value="id">National ID</option>
              <option value="name">Name (A-Z)</option>
              <option value="bst">Base Stat Total (BST)</option>
              <option value="speed">Speed Stat</option>
              <option value="attack">Highest Attack</option>
            </select>
          </div>
        </Card>
      )}

      {/* Roster list representation */}
      {filteredPokemon.length > 0 ? (
        isGridView ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredPokemon.map((p) => {
              const bst = calculateBST(p.baseStats);
              const isFav = isFavorite(p.id);

              return (
                <Card
                  key={p.id}
                  hoverable
                  onClick={() => setSearchParams({ id: String(p.id) })}
                  className="p-4 flex flex-col justify-between items-center text-center cursor-pointer border-surface-800/80 hover:border-primary-500/20"
                >
                  <div className="w-full flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold font-mono text-surface-500">#{String(p.id).padStart(3, '0')}</span>
                    {isFav && <Heart size={12} className="fill-red-500 text-red-500" />}
                  </div>
                  
                  <img
                    src={p.sprite}
                    alt={p.name}
                    className="w-24 h-24 object-contain my-3 hover:scale-105 transition-transform duration-300 drop-shadow"
                  />
                  
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-xs truncate max-w-[120px]">{p.name}</h3>
                    <div className="flex gap-1 justify-center">
                      {p.types.map((t) => (
                        <div 
                          key={t}
                          className="px-1.5 py-0.2 rounded text-[8px] font-bold text-white uppercase"
                          style={{ backgroundColor: getTypeColor(t) }}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>

                  <span className="text-[9px] text-surface-500 mt-2">BST: {bst} | Spe: {p.baseStats.speed}</span>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-surface-800 bg-surface-900 shadow">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-surface-800 text-surface-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4 w-16">ID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Types</th>
                  <th className="py-3 px-4 text-center">BST</th>
                  <th className="py-3 px-4 text-center">HP</th>
                  <th className="py-3 px-4 text-center">Atk</th>
                  <th className="py-3 px-4 text-center">Def</th>
                  <th className="py-3 px-4 text-center">SpA</th>
                  <th className="py-3 px-4 text-center">SpD</th>
                  <th className="py-3 px-4 text-center">Spe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-850">
                {filteredPokemon.map((p) => {
                  const bst = calculateBST(p.baseStats);
                  const isFav = isFavorite(p.id);

                  return (
                    <tr 
                      key={p.id}
                      onClick={() => setSearchParams({ id: String(p.id) })}
                      className="hover:bg-surface-850/30 text-surface-200 cursor-pointer"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-surface-500">#{String(p.id).padStart(3, '0')}</td>
                      <td className="py-3 px-4 font-semibold text-white flex items-center gap-2">
                        {isFav && <Heart size={10} className="fill-red-500 text-red-500" />}
                        <span>{p.name}</span>
                        {p.isLegendary && <span className="text-[8px] bg-accent-500/10 text-accent-400 font-extrabold px-1 rounded uppercase">Legendary</span>}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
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
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-primary-400">{bst}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.hp}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.attack}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.defense}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.spAtk}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.spDef}</td>
                      <td className="py-3 px-4 text-center">{p.baseStats.speed}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      ) : (
        <Card className="p-12 text-center border-surface-850/60 bg-surface-950/20">
          <BookOpen className="mx-auto text-surface-600 mb-3 opacity-60" size={36} />
          <h3 className="font-bold text-white">No results found</h3>
          <p className="text-xs text-surface-500 mt-1">
            Try relaxing your filters or typing another search term.
          </p>
        </Card>
      )}
    </div>
  );
};
