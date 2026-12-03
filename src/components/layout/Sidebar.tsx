import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Hammer, 
  Swords, 
  TrendingUp, 
  Grid,
  FileCheck 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Pokédex', path: '/pokedex', icon: BookOpen },
    { name: 'Team Builder', path: '/team-builder', icon: Hammer },
    { name: 'Battle Time', path: '/battle-time', icon: Swords },
    { name: 'Type Chart', path: '/type-chart', icon: Grid },
    { name: 'Statistics', path: '/stats', icon: TrendingUp },
  ];

  return (
    <aside className="w-64 bg-surface-900 border-r border-surface-850/60 flex flex-col h-screen sticky top-0">
      {/* Brand logo banner */}
      <div className="p-6 border-b border-surface-800/80 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold shadow-md shadow-primary-900/40">
          PC
        </div>
        <div>
          <h2 className="text-sm font-black tracking-wide text-white uppercase">
            PKMN Champions
          </h2>
          <span className="text-[10px] font-semibold text-primary-400 tracking-wider uppercase block -mt-0.5">
            Companion App
          </span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-primary-600/15 text-primary-300 border border-primary-500/20'
                  : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/40 border border-transparent'
              }`
            }
          >
            <item.icon size={18} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Roster/Reg info status */}
      <div className="p-4 m-4 rounded-xl bg-surface-950/40 border border-surface-800/50">
        <div className="flex items-center gap-2 text-xs font-bold text-surface-400 mb-1">
          <FileCheck size={14} className="text-primary-500" />
          <span>CURRENT METADATA</span>
        </div>
        <p className="text-[11px] text-surface-300 leading-relaxed">
          Reg M-B (Bring 6, Pick 4)
        </p>
        <p className="text-[10px] text-surface-500 mt-1">
          Offline Mode — Local Setup
        </p>
      </div>
    </aside>
  );
};
