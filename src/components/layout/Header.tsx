import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Command, X, ShieldAlert, Menu } from 'lucide-react';
import { usePokemonStore } from '../../stores/pokemon-store';
import { searchAll } from '../../lib/search';
import type { SearchResult } from '../../lib/search';
import { Badge } from '../ui/Badge';
import { getTypeColor, getOffensiveProfile, getDefensiveProfile } from '../../lib/type-calc';
import type { Pokemon, PokemonType, Move, Item } from '../../types/pokemon';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

export const Header: React.FC<{ onMenuClick?: () => void }> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const { pokemon, moves, abilities, items, meta } = usePokemonStore();
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [metaDetail, setMetaDetail] = useState<{ category: string; data: any } | null>(null);
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchModalRef = useRef<HTMLDivElement>(null);

  // Trigger search on Cmd+K or "/"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === '/' && !isSearchOpen && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // Focus search input when open
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  // Handle query changes
  useEffect(() => {
    if (query.trim().length > 0) {
      const searchRes = searchAll(query, pokemon, moves, abilities, items, 8);
      setResults(searchRes);
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [query, pokemon, moves, abilities, items]);

  // Keyboard navigation inside search results
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      selectResult(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsSearchOpen(false);
    }
  };

  const selectResult = (result: SearchResult) => {
    setIsSearchOpen(false);
    setMetaDetail({ category: result.category, data: result.data });
  };

  return (
    <>
      <header className="h-16 border-b border-surface-800/70 bg-night-900/70 backdrop-blur-xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-30">
        {/* Mobile nav trigger + Regulation Details */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="p-2 -ml-1 rounded-lg text-surface-300 hover:text-white hover:bg-surface-800 transition-colors cursor-pointer lg:hidden"
            aria-label="Open navigation"
          >
            <Menu size={18} />
          </button>

          <Badge variant="accent" className="font-extrabold text-[10px] shrink-0">
            {meta.regulation}
          </Badge>
          <div className="hidden md:flex items-baseline gap-2 min-w-0">
            <span className="hud-label shrink-0">Regulation Dates</span>
            <span className="text-xs text-surface-200 font-semibold truncate">{meta.regulationDates}</span>
          </div>
        </div>

        {/* Global Search Bar Trigger button */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="flex items-center justify-between gap-2 w-10 sm:w-56 lg:w-64 shrink-0 px-0 sm:px-4 py-2 text-xs font-medium text-surface-400 bg-surface-950/50 hover:bg-surface-900 border border-surface-800 hover:border-primary-500/35 rounded-lg transition-all duration-150 cursor-pointer justify-center sm:justify-between"
          aria-label="Search meta"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Search size={14} className="text-surface-500 shrink-0" />
            <span className="hidden sm:block truncate">Search meta...</span>
          </div>
          <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-surface-800 text-[10px] text-surface-400 font-mono shadow-sm shrink-0">
            <Command size={9} />
            <span>K</span>
          </kbd>
        </button>
      </header>

      {/* Spotlight Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[15vh]">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-surface-950/80 backdrop-blur-sm"
            onClick={() => setIsSearchOpen(false)}
          />

          {/* Spotlight box */}
          <div 
            ref={searchModalRef}
            className="w-full max-w-xl bg-surface-900 border border-surface-800 rounded-2xl shadow-2xl overflow-hidden relative z-10 flex flex-col"
            onKeyDown={handleSearchKeyDown}
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-3 border-b border-surface-800/60">
              <Search size={18} className="text-surface-400 mr-3" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search Pokemon, types, abilities, items or moves..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white placeholder-surface-500 outline-none border-none py-1"
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-1 rounded-full text-surface-500 hover:text-white transition-colors duration-150 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results Roster */}
            <div className="max-h-[350px] overflow-y-auto p-2">
              {results.length > 0 ? (
                <div className="space-y-1">
                  {results.map((result, idx) => (
                    <div
                      key={result.id}
                      onClick={() => selectResult(result)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors duration-150 ${
                        idx === selectedIndex 
                          ? 'bg-primary-600 text-white' 
                          : 'hover:bg-surface-800/50 text-surface-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          idx === selectedIndex 
                            ? 'bg-white/20 text-white' 
                            : 'bg-surface-800 text-surface-400'
                        }`}>
                          {result.category}
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${idx === selectedIndex ? 'text-white' : 'text-white'}`}>
                            {result.name}
                          </p>
                          <p className={`text-xs ${idx === selectedIndex ? 'text-primary-100' : 'text-surface-500'}`}>
                            {result.subtitle}
                          </p>
                        </div>
                      </div>
                      
                      {/* Sub-icons or markers */}
                      {result.category === 'pokemon' && (
                        <div className="flex gap-1">
                          {(result.data as Pokemon).types.map((t: PokemonType) => (
                            <div 
                              key={t}
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: getTypeColor(t) }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : query.trim().length > 0 ? (
                <div className="py-8 text-center text-surface-500">
                  <ShieldAlert className="mx-auto mb-2 opacity-50" size={28} />
                  <p className="text-sm font-semibold">No results match "{query}"</p>
                  <p className="text-xs mt-1">Check spelling or search terms.</p>
                </div>
              ) : (
                <div className="py-6 px-4 text-xs text-surface-500 text-center space-y-1 leading-relaxed">
                  <p className="font-semibold text-surface-400">Search Keyboard Guide</p>
                  <p>Use <kbd className="px-1.5 py-0.5 rounded bg-surface-800">↑</kbd> <kbd className="px-1.5 py-0.5 rounded bg-surface-800">↓</kbd> to select and <kbd className="px-1.5 py-0.5 rounded bg-surface-800">Enter</kbd> to jump.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Meta Detail Explanation Modal */}
      {metaDetail !== null && (
        <Modal
          isOpen={true}
          onClose={() => setMetaDetail(null)}
          title={
            metaDetail.category === 'pokemon' ? `Pokémon: ${metaDetail.data.name}` :
            metaDetail.category === 'move' ? `Move: ${metaDetail.data.name}` :
            metaDetail.category === 'ability' ? `Ability: ${metaDetail.data.name}` :
            metaDetail.category === 'item' ? `Item: ${metaDetail.data.name}` :
            `Type: ${metaDetail.data}`
          }
          size="lg"
        >
          {(() => {
            const { category, data } = metaDetail;
            
            if (category === 'ability') {
              const name = data.name;
              const desc = data.description;
              const matchingPkmn = pokemon.filter(p => 
                p.abilities.some(a => a.toLowerCase() === name.toLowerCase()) || 
                p.hiddenAbility?.toLowerCase() === name.toLowerCase() ||
                p.megaEvolutions?.some(m => m.ability.toLowerCase() === name.toLowerCase())
              );
              
              return (
                <div className="space-y-6 text-xs text-surface-200">
                  <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 leading-relaxed text-sm">
                    <p className="font-bold text-white mb-1 uppercase tracking-wide text-[10px] text-primary-400">Ability Description</p>
                    <p className="text-white text-xs leading-relaxed">{desc}</p>
                  </div>
                  
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-bold text-surface-400 uppercase tracking-wider">Pokémon with this Ability ({matchingPkmn.length})</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {matchingPkmn.map(p => (
                        <div 
                          key={p.id}
                          onClick={() => { setMetaDetail(null); navigate(`/pokedex?id=${p.id}`); }}
                          className="flex items-center gap-2 p-2 rounded-lg bg-surface-950/30 border border-surface-850 hover:bg-surface-800/50 hover:border-primary-500/20 cursor-pointer transition-colors duration-150"
                        >
                          <img src={p.sprite} alt={p.name} className="w-8 h-8 object-contain shrink-0" />
                          <span className="font-semibold text-white truncate">{p.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            
            if (category === 'move') {
              const m = data as Move;
              const name = m.name;
              const matchingPkmn = pokemon.filter(p => 
                p.moves.some(mov => mov.toLowerCase() === name.toLowerCase())
              );
              
              return (
                <div className="space-y-6 text-xs text-surface-200">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-surface-950/40 p-4 rounded-xl border border-surface-850/80 text-center">
                    <div>
                      <span className="text-[9px] font-bold text-surface-500 uppercase block mb-1">Type</span>
                      <div className="flex justify-center">
                        <Badge type={m.type as any} />
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-surface-500 uppercase block mb-1">Category</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase ${
                        m.category === 'Physical' ? 'bg-orange-650' : m.category === 'Special' ? 'bg-blue-600' : 'bg-surface-800'
                      }`}>
                        {m.category}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-surface-500 uppercase block mb-1">Power / Accuracy</span>
                      <span className="text-white font-bold text-xs">
                        {m.power || '—'} / {m.accuracy ? `${m.accuracy}%` : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-surface-500 uppercase block mb-1">PP / Priority</span>
                      <span className="text-white font-bold text-xs">{m.pp} PP / {m.priority > 0 ? `+${m.priority}` : m.priority < 0 ? m.priority : '0'}</span>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 leading-relaxed text-xs">
                    <p className="font-bold text-white mb-1 uppercase tracking-wide text-[10px] text-primary-400">Move Description</p>
                    <p className="text-white text-xs leading-relaxed">{m.description}</p>
                  </div>
                  
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-bold text-surface-400 uppercase tracking-wider">Pokémon that learn this Move ({matchingPkmn.length})</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[200px] overflow-y-auto pr-1">
                      {matchingPkmn.map(p => (
                        <div 
                          key={p.id}
                          onClick={() => { setMetaDetail(null); navigate(`/pokedex?id=${p.id}`); }}
                          className="flex items-center gap-2 p-2 rounded-lg bg-surface-950/30 border border-surface-850 hover:bg-surface-800/50 hover:border-primary-500/20 cursor-pointer transition-colors duration-150"
                        >
                          <img src={p.sprite} alt={p.name} className="w-8 h-8 object-contain shrink-0" />
                          <span className="font-semibold text-white truncate">{p.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            
            if (category === 'item') {
              const i = data as Item;
              return (
                <div className="space-y-4 text-xs text-surface-200">
                  <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 space-y-3">
                    <div className="flex justify-between items-center border-b border-surface-850 pb-2">
                      <span className="text-[10px] font-bold text-surface-500 uppercase">Item Category</span>
                      <span className="text-white font-bold uppercase text-[10px] bg-surface-800 px-2 py-0.5 rounded">{i.category}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-surface-500 uppercase block">Description</span>
                      <p className="text-white text-xs leading-relaxed">{i.description}</p>
                    </div>
                  </div>
                </div>
              );
            }
            
            if (category === 'type') {
              const type = data as PokemonType;
              const matchingPkmn = pokemon.filter(p => p.types.includes(type));
              const offensive = getOffensiveProfile(type);
              const defensive = getDefensiveProfile([type]);
              
              return (
                <div className="space-y-6 text-xs text-surface-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 space-y-3">
                      <h4 className="font-bold text-white text-[10px] uppercase tracking-wide border-b border-surface-850 pb-1.5 text-primary-400">Offensive Matchups</h4>
                      <div className="space-y-2">
                        {offensive.superEffective.length > 0 && (
                          <div>
                            <span className="text-success-400 font-bold block mb-1 text-[10px]">Super Effective (2×):</span>
                            <div className="flex flex-wrap gap-1">{offensive.superEffective.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                        {offensive.notVeryEffective.length > 0 && (
                          <div>
                            <span className="text-warning-500 font-semibold block mb-1 text-[10px]">Not Very Effective (0.5×):</span>
                            <div className="flex flex-wrap gap-1">{offensive.notVeryEffective.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                        {offensive.noEffect.length > 0 && (
                          <div>
                            <span className="text-surface-400 font-semibold block mb-1 text-[10px]">No Effect (0×):</span>
                            <div className="flex flex-wrap gap-1">{offensive.noEffect.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 space-y-3">
                      <h4 className="font-bold text-white text-[10px] uppercase tracking-wide border-b border-surface-850 pb-1.5 text-primary-400">Defensive Weaknesses</h4>
                      <div className="space-y-2">
                        {defensive.double.length > 0 && (
                          <div>
                            <span className="text-danger-400 font-bold block mb-1 text-[10px]">Weaknesses (2×):</span>
                            <div className="flex flex-wrap gap-1">{defensive.double.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                        {defensive.half.length > 0 && (
                          <div>
                            <span className="text-success-500 font-semibold block mb-1 text-[10px]">Resistances (0.5×):</span>
                            <div className="flex flex-wrap gap-1">{defensive.half.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                        {defensive.immune.length > 0 && (
                          <div>
                            <span className="text-surface-400 font-semibold block mb-1 text-[10px]">Immunities (0×):</span>
                            <div className="flex flex-wrap gap-1">{defensive.immune.map(t => <Badge key={t} type={t} />)}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-bold text-surface-400 uppercase tracking-wider">Pokémon of this Type ({matchingPkmn.length})</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[160px] overflow-y-auto pr-1">
                      {matchingPkmn.map(p => (
                        <div 
                          key={p.id}
                          onClick={() => { setMetaDetail(null); navigate(`/pokedex?id=${p.id}`); }}
                          className="flex items-center gap-2 p-2 rounded-lg bg-surface-950/30 border border-surface-850 hover:bg-surface-800/50 hover:border-primary-500/20 cursor-pointer transition-colors duration-150"
                        >
                          <img src={p.sprite} alt={p.name} className="w-8 h-8 object-contain shrink-0" />
                          <span className="font-semibold text-white truncate">{p.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            
            if (category === 'pokemon') {
              const p = data as Pokemon;
              const bst = p.baseStats.hp + p.baseStats.attack + p.baseStats.defense + p.baseStats.spAtk + p.baseStats.spDef + p.baseStats.speed;
              
              // Generate dynamic competitive summary text
              const rolesStr = p.suggestedRoles.slice(0, 2).join(' and ');
              const megaStr = p.megaEvolutions && p.megaEvolutions.length > 0 
                ? ` It can Mega Evolve into ${p.megaEvolutions.map(m => m.name).join(' or ')}.`
                : '';
              const summaryText = `${p.name} is a Gen ${p.generation} ${p.types.join('/')}-type Pokémon with a Base Stat Total (BST) of ${bst} and a notable Speed stat of ${p.baseStats.speed}. In the competitive meta, it operates best as a ${rolesStr}.${megaStr}`;
              
              return (
                <div className="space-y-6 text-xs text-surface-200">
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-surface-950/40 p-5 rounded-xl border border-surface-850/80">
                    <img src={p.sprite} alt={p.name} className="w-28 h-28 object-contain shrink-0" />
                    <div className="space-y-3 flex-grow text-center sm:text-left">
                      <div>
                        <h4 className="text-xl font-extrabold text-white">{p.name}</h4>
                        <div className="flex gap-2.5 mt-1 justify-center sm:justify-start">
                          {p.types.map(t => <Badge key={t} type={t} />)}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-left">
                        <div>
                          <span className="text-[9px] font-bold text-surface-500 uppercase block">Abilities</span>
                          <span className="text-white font-semibold text-xs leading-tight block">{p.abilities.join(', ')}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-bold text-surface-500 uppercase block">Hidden Ability</span>
                          <span className="text-accent-400 font-semibold text-xs leading-tight block">{p.hiddenAbility || 'None'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-surface-950/40 border border-surface-850/80 space-y-2">
                    <p className="font-bold text-white uppercase tracking-wide text-[10px] text-primary-400">Competitive Core Features</p>
                    <p className="text-white text-xs leading-relaxed">{summaryText}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {p.suggestedRoles.map(r => (
                        <span key={r} className="px-2 py-0.5 rounded bg-surface-850 text-[9px] font-semibold text-surface-300 uppercase">{r}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="primary" 
                      className="w-full"
                      onClick={() => { setMetaDetail(null); navigate(`/pokedex?id=${p.id}`); }}
                    >
                      Open Full Pokédex Page
                    </Button>
                  </div>
                </div>
              );
            }
            
            return null;
          })()}
        </Modal>
      )}
    </>
  );
};
