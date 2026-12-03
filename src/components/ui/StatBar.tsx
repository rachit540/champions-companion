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
  maxVal = 255,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / maxVal) * 100));

  const statLabelMap: Record<StatName, string> = {
    hp: 'HP',
    attack: 'Atk',
    defense: 'Def',
    spAtk: 'SpA',
    spDef: 'SpD',
    speed: 'Spe',
  };

  // Pokémon type colors for stats - assign based on stat name
  const statColorMap: Record<StatName, string> = {
    hp: 'pokemon-fire',     // Red like HP
    attack: 'pokemon-fighting', // Fighting type color
    defense: 'pokemon-steel', // Steel type color
    spAtk: 'pokemon-psychic', // Psychic type color
    spDef: 'pokemon-steel', // Steel type color
    speed: 'pokemon-electric', // Electric type color
  };

  return (
    <div className="flex items-center gap-3 py-1">
      {/* Stat short label */}
      <span className="w-8 text-xs font-bold text-faded text-right uppercase">
        {statLabelMap[statName] || label}
      </span>

      {/* Stat value */}
      <span className="w-10 text-sm font-bold text-ivory text-right">
        {value}
      </span>

      {/* Progress Bar Container */}
      <div className="flex-1 stat-bar">
        <motion.div
          className={`stat-bar-fill ${statColorMap[statName]}}
          style={{ width: `${percentage}%` }}
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        >
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ivory" style={{ left: `-${percentage}%` }}>
            {value}
          </span>
        </motion.div>
      </div>
    </div>
  );
};