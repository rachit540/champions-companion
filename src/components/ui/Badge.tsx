import React from 'react';
import type { PokemonType } from '../../types/pokemon';
import { getTypeBadgeClass } from '../../lib/type-calc';
import { motion } from 'framer-motion';

interface BadgeProps {
  children?: React.ReactNode;
  className?: string;
  type?: PokemonType;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'warning' | 'surface';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = '',
  type,
  variant = 'primary',
}) => {
  if (type) {
    // Use Pokémon type colors from the new palette
    const typeColorMap: Record<PokemonType, string> = {
      normal: 'bg-pokemon-normal/20 text-pokemon-normal',
      fire: 'bg-pokemon-fire/20 text-pokemon-fire',
      water: 'bg-pokemon-water/20 text-pokemon-water',
      electric: 'bg-pokemon-electric/20 text-pokemon-electric',
      grass: 'bg-pokemon-grass/20 text-pokemon-grass',
      ice: 'bg-pokemon-ice/20 text-pokemon-ice',
      fighting: 'bg-pokemon-fighting/20 text-pokemon-fighting',
      poison: 'bg-pokemon-poison/20 text-pokemon-poison',
      ground: 'bg-pokemon-ground/20 text-pokemon-ground',
      flying: 'bg-pokemon-flying/20 text-pokemon-flying',
      psychic: 'bg-pokemon-psychic/20 text-pokemon-psychic',
      bug: 'bg-pokemon-bug/20 text-pokemon-bug',
      rock: 'bg-pokemon-rock/20 text-pokemon-rock',
      ghost: 'bg-pokemon-ghost/20 text-pokemon-ghost',
      dragon: 'bg-pokemon-dragon/20 text-pokemon-dragon',
      dark: 'bg-pokemon-dark/20 text-pokemon-dark',
      steel: 'bg-pokemon-steel/20 text-pokemon-steel',
      fairy: 'bg-pokemon-fairy/20 text-pokemon-fairy',
    };

    const colorClass = typeColorMap[type as PokemonType] || 'bg-pokemon-normal/20 text-pokemon-normal';
    const [bgClass, textClass] = colorClass.split(' ');

    return (
      <motion.span
        className={`${bgClass} ${textClass} border border-pokemon-normal/30 rounded-full text-[10px] font-bold text-white uppercase`}
        whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.95 }}
      >
        {type}
      </motion.span>
    );
  }

  const variantClasses = {
    primary: 'bg-sunburst/20 text-sunburst border border-sunburst/30',
    secondary: 'bg-midnight/50 text-midnight border border-midnight/30',
    accent: 'bg-electric/20 text-electric border border-electric/30',
    danger: 'bg-vermilion/20 text-vermilion border border-vermilion/30',
    success: 'bg-lush/20 text-lush border border-lush/30',
    warning: 'bg-gold/20 text-gold border border-gold/30',
    surface: 'bg-charcoal/80 text-ivory border border-ivory/30',
  };

  return (
    <motion.span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
      whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );
};