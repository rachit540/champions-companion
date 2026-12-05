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

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Pokédex', path: '/pokedex', icon: BookOpen },
  { name: 'Team Builder', path: '/team-builder', icon: Hammer },
  { name: 'Battle Time', path: '/battle-time', icon: Swords },
  { name: 'Type Chart', path: '/type-chart', icon: Grid },
  { name: 'Statistics', path: '/stats', icon: TrendingUp },
];

const linkClass = (isActive: boolean) =>
  `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
    isActive
      ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
      : 'text-surface-400 hover:text-white hover:bg-surface-800/50 border border-transparent'
  }`;

export const TopNav: React.FC<TopNavProps> = ({ className }) => {
  return (
    <nav
      className={`border-b border-surface-800 bg-night-900/95 backdrop-blur-xl sticky top-0 z-20 ${className || ''}`}
      aria-label="Primary navigation"
    >
      {/* Row 1 — brand */}
      <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-[#fff] font-bold shadow-glow-primary">
            PC
          </div>
          <div className="flex flex-col items-start leading-tight">
            <h2 className="text-xs font-black tracking-wide text-white uppercase">
              PKMN Champions
            </h2>
            <span className="text-[9px] text-accent-400">Companion App</span>
          </div>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => linkClass(isActive)}>
              <item.icon size={14} />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Row 2 — scrollable links on small screens */}
      <div
        className="md:hidden flex items-center gap-1 overflow-x-auto px-3 pb-2.5"
        style={{ scrollbarWidth: 'none' }}
      >
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => linkClass(isActive)}>
            <item.icon size={13} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
