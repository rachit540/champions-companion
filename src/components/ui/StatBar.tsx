import React from 'react';
import type { StatName } from '../../types/pokemon';

interface StatBarProps {
  label: string;
  value: number;
  statName: StatName;
  maxVal?: number;
}

export const StatBar: React.FC<StatBarProps> = ({
  label,
  value,
  statName,
  maxVal = 255, // 255 is the maximum base stat value in mainline Pokemon games
}) => {
  const percentage = Math.min(100, Math.max(0, (value / maxVal) * 100));

  // Determine label/code shorthand for statName
  const statLabelMap: Record<StatName, string> = {
    hp: 'HP',
    attack: 'Atk',
    defense: 'Def',
    spAtk: 'SpA',
    spDef: 'SpD',
    speed: 'Spe',
  };

  const statColorClass: Record<StatName, string> = {
    hp: 'stat-hp',
    attack: 'stat-attack',
    defense: 'stat-defense',
    spAtk: 'stat-spatk',
    spDef: 'stat-spdef',
    speed: 'stat-speed',
  };

  return (
    <div className="flex items-center gap-3 py-1">
      {/* Stat short label */}
      <span className="w-8 hud-label text-right">{statLabelMap[statName] || label}</span>

      {/* Stat value */}
      <span className="w-9 hud-value text-right text-sm font-bold text-white">{value}</span>

      {/* Progress Bar Container */}
      <div
        className="flex-1 stat-bar"
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={maxVal}
      >
        <div
          className={`stat-bar-fill ${statColorClass[statName]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
