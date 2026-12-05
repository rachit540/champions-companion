import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Hammer,
  Swords,
  TrendingUp,
  Grid,
} from 'lucide-react';

interface TopNavProps {
  className?: string;
}

export const TopNav: React.FC<TopNavProps> = ({ className }) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Pokédex', path: '/pokedex', icon: BookOpen },
    { name: 'Team Builder', path: '/team-builder', icon: Hammer },
    { name: 'Battle Time', path: '/battle-time', icon: Swords },
    { name: 'Type Chart', path: '/type-chart', icon: Grid },
    { name: 'Statistics', path: '/stats', icon: TrendingUp },
  ];

  return (
    <nav
      className={`border-b border-surface-800 bg-night-900/95 backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-1 h-14 sticky top-0 z-20 ${className || ''}`}
      aria-label="Primary navigation"
    >
      {/* Brand */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-danger-500 to-danger-700 flex items-center justify-center text-white font-bold shadow-[0_0_16px_-4px_rgba(244,63,94,0.6)]">
          PC
        </div>
        <div className="hidden sm:flex flex-col items-start leading-tight">
          <h2 className="text-xs font-black tracking-wide text-white uppercase">
            PKMN Champions
          </h2>
          <span className="text-[9px] text-danger-300">Companion App</span>
        </div>
      </div>

      {/* Horizontal nav links */}
      <div className="hidden md:flex items-center gap-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-danger-500/20 text-danger-300 border border-danger-500/30'
                  : 'text-surface-400 hover:text-white hover:bg-surface-800/50'
              }`
            }
          >
            <item.icon size={14} />
            <span className="hidden sm:inline">{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* Right: empty spacer for balance */}
      <div className="hidden lg:flex items-center gap-2 w-20" />
    </nav>
  );
};
