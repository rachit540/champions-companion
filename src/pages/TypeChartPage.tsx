import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid, Shield, Swords } from 'lucide-react';
import { ALL_TYPES } from '../types/pokemon';
import type { PokemonType } from '../types/pokemon';
import { 
  getTypeEffectiveness, 
  getDefensiveProfile, 
  getOffensiveProfile,
  getTypeColor 
} from '../lib/type-calc';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const TypeChartPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType = (searchParams.get('type') || 'Normal') as PokemonType;

  // Calculator States
  const [defType1, setDefType1] = useState<PokemonType>(initialType);
  const [defType2, setDefType2] = useState<PokemonType | 'None'>('None');
  
  // Highlight cell row/col on hover
  const [hoveredAtk, setHoveredAtk] = useState<PokemonType | null>(null);
  const [hoveredDef, setHoveredDef] = useState<PokemonType | null>(null);

  // Math for defensive profile
  const combinedTypes = defType2 === 'None' ? [defType1] : [defType1, defType2];
  const defProfile = getDefensiveProfile(combinedTypes);
  
  // Math for offensive profile (Single Type 1)
  const offProfile = getOffensiveProfile(defType1);

  // Helper to style matrix cell value
  const getCellClasses = (atk: PokemonType, def: PokemonType) => {
    const val = getTypeEffectiveness(atk, def);
    const isHovered = hoveredAtk === atk || hoveredDef === def;
    
    let base = 'w-9 h-9 text-[10px] font-bold text-center border transition-all duration-150 ';
    
    if (val === 2) {
      base += 'bg-success-500/20 text-success-400 border-success-500/10 ';
    } else if (val === 0.5) {
      base += 'bg-danger-500/20 text-danger-400 border-danger-500/10 ';
    } else if (val === 0) {
      base += 'bg-surface-950 text-surface-600 border-surface-950 ';
    } else {
      base += 'bg-surface-900/40 text-surface-400 border-surface-850/40 ';
    }

    if (isHovered) {
      base += 'brightness-125 ';
    }
    
    return base;
  };

  return (
    <div className="page-container space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title">Type Matchups Chart</h1>
        <p className="page-subtitle">Interactive 18x18 effectiveness matrix and dual-type calculator.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Dual Type Matchup Calculator */}
        <Card variant="glass" className="p-6 space-y-6 xl:col-span-1 h-fit glow-primary">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Shield size={18} className="text-primary-500" />
              <span>Matchup Calculator</span>
            </h2>
            <p className="text-[11px] text-surface-400">Select one or two types to compute defensive weaknesses.</p>
          </div>

          {/* Selection Dropdowns */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-surface-400 uppercase">Primary Type</label>
              <select
                value={defType1}
                onChange={(e) => setDefType1(e.target.value as PokemonType)}
                className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-2 text-xs text-surface-200 focus:outline-none"
              >
                {ALL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-surface-400 uppercase">Secondary Type</label>
              <select
                value={defType2}
                onChange={(e) => setDefType2(e.target.value as any)}
                className="w-full bg-surface-950 border border-surface-800 rounded-xl px-3 py-2 text-xs text-surface-200 focus:outline-none"
              >
                <option value="None">None</option>
                {ALL_TYPES.filter(t => t !== defType1).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Calculator Output Displays */}
          <div className="border-t border-surface-850/80 pt-4 space-y-4">
            <div className="flex gap-2 justify-center py-2 bg-surface-950/40 rounded-xl border border-surface-850/50">
              <Badge type={defType1} />
              {defType2 !== 'None' && <Badge type={defType2} />}
            </div>

            <div className="space-y-3 text-xs">
              {/* Weaknesses */}
              {defProfile.quad.length > 0 && (
                <div>
                  <span className="text-danger-400 font-bold block mb-1">4× Weakness (Take Quad Damage):</span>
                  <div className="flex flex-wrap gap-1">
                    {defProfile.quad.map(t => <Badge key={t} type={t} />)}
                  </div>
                </div>
              )}
              {defProfile.double.length > 0 && (
                <div>
                  <span className="text-warning-500 font-semibold block mb-1">2× Weakness (Take Double Damage):</span>
                  <div className="flex flex-wrap gap-1">
                    {defProfile.double.map(t => <Badge key={t} type={t} />)}
                  </div>
                </div>
              )}

              {/* Resistances */}
              {defProfile.half.length > 0 && (
                <div>
                  <span className="text-success-500 font-semibold block mb-1">0.5× Resistance (Take Half Damage):</span>
                  <div className="flex flex-wrap gap-1">
                    {defProfile.half.map(t => <Badge key={t} type={t} />)}
                  </div>
                </div>
              )}
              {defProfile.quarter.length > 0 && (
                <div>
                  <span className="text-success-400 font-bold block mb-1">0.25× Resistance (Take Quarter Damage):</span>
                  <div className="flex flex-wrap gap-1">
                    {defProfile.quarter.map(t => <Badge key={t} type={t} />)}
                  </div>
                </div>
              )}
              
              {/* Immunities */}
              {defProfile.immune.length > 0 && (
                <div>
                  <span className="text-surface-400 font-semibold block mb-1">Immune (Take Zero Damage):</span>
                  <div className="flex flex-wrap gap-1">
                    {defProfile.immune.map(t => <Badge key={t} type={t} />)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* 18x18 Type Matrix table grid */}
        <Card className="p-6 xl:col-span-2 overflow-x-auto flex flex-col justify-between">
          <div className="space-y-1 mb-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Grid size={18} className="text-primary-500" />
              <span>Interactive Roster Matrix</span>
            </h2>
            <p className="text-[11px] text-surface-400">Rows are attackers, columns are defenders. Hover a cell to trace paths.</p>
          </div>

          <div className="min-w-[700px] select-none">
            {/* Headers row */}
            <div className="flex items-center">
              {/* Corner spacer */}
              <div className="w-12 text-[10px] font-bold text-center text-surface-500 select-none">
                ATK\DEF
              </div>
              {ALL_TYPES.map((type) => (
                <div
                  key={type}
                  onMouseEnter={() => setHoveredDef(type)}
                  onMouseLeave={() => setHoveredDef(null)}
                  className={`w-9 text-[8px] font-bold text-center py-2 truncate uppercase rounded-t-md ${
                    hoveredDef === type ? 'bg-surface-800 text-white' : 'text-surface-400'
                  }`}
                  style={{ borderBottom: `2px solid ${getTypeColor(type)}` }}
                >
                  {type.slice(0, 3)}
                </div>
              ))}
            </div>

            {/* Matrix rows */}
            <div className="space-y-[1px] mt-[1px]">
              {ALL_TYPES.map((atkType) => (
                <div key={atkType} className="flex items-center">
                  {/* Row header label */}
                  <div
                    onMouseEnter={() => setHoveredAtk(atkType)}
                    onMouseLeave={() => setHoveredAtk(null)}
                    className={`w-12 text-[8px] font-bold py-1.5 px-1 truncate uppercase rounded-l-md text-right mr-1 ${
                      hoveredAtk === atkType ? 'bg-surface-800 text-white' : 'text-surface-400'
                    }`}
                    style={{ borderRight: `2px solid ${getTypeColor(atkType)}` }}
                  >
                    {atkType.slice(0, 4)}
                  </div>

                  {/* Cells */}
                  {ALL_TYPES.map((defType) => (
                    <div
                      key={defType}
                      onMouseEnter={() => {
                        setHoveredAtk(atkType);
                        setHoveredDef(defType);
                      }}
                      onMouseLeave={() => {
                        setHoveredAtk(null);
                        setHoveredDef(null);
                      }}
                      className={getCellClasses(atkType, defType)}
                      title={`${atkType} attacking ${defType}: ${getTypeEffectiveness(atkType, defType)}x`}
                    >
                      <span className="leading-9">
                        {getTypeEffectiveness(atkType, defType) === 2 ? '2×' : ''}
                        {getTypeEffectiveness(atkType, defType) === 0.5 ? '½×' : ''}
                        {getTypeEffectiveness(atkType, defType) === 0 ? '0×' : ''}
                        {getTypeEffectiveness(atkType, defType) === 1 ? '' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Offensive Effectiveness Info panel */}
      <Card className="p-6">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <Swords size={16} className="text-primary-500" />
          <span>Offensive Matchups: {defType1} Attacks</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs mt-2">
          <div className="p-4 rounded-xl bg-success-500/5 border border-success-500/10 space-y-2">
            <span className="text-success-400 font-bold block">Super Effective (2×) against:</span>
            {offProfile.superEffective.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {offProfile.superEffective.map(t => <Badge key={t} type={t} />)}
              </div>
            ) : (
              <span className="text-surface-500">None</span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-danger-500/5 border border-danger-500/10 space-y-2">
            <span className="text-danger-400 font-semibold block">Not Very Effective (0.5×) against:</span>
            {offProfile.notVeryEffective.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {offProfile.notVeryEffective.map(t => <Badge key={t} type={t} />)}
              </div>
            ) : (
              <span className="text-surface-500">None</span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-surface-950/20 border border-surface-800 space-y-2">
            <span className="text-surface-400 font-semibold block">No Effect (0x) against:</span>
            {offProfile.noEffect.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {offProfile.noEffect.map(t => <Badge key={t} type={t} />)}
              </div>
            ) : (
              <span className="text-surface-500">None</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};
