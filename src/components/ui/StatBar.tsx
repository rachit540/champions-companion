import React from 'react';
import type { StatName } from '../../types/pokemon';
import { motion } from 'framer-motion';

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
      <span className="w-8 text-xs font-bold text-surface-400 text-right uppercase">
        {statLabelMap[statName] || label}
      </span>

      {/* Stat value */}
      <span className="w-10 text-sm font-bold text-white text-right">
        {value}
      </span>

      {/* Progress Bar Container */}
      <div className="flex-1 stat-bar">
        <motion.div
          className={`stat-bar-fill ${statColorClass[statName]}`}
          style={{ width: `${percentage}%` }}
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        >
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white" style={{ left: `-${percentage}%` }}>
            {value}
          </span>
        </motion.div>
      </div>
    </div>
  );
};
