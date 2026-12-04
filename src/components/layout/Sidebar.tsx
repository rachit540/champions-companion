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
    <aside className="w-64 bg-surface-900/80 backdrop-blur-xl border-r border-surface-800/70 flex flex-col h-screen sticky top-0">
      {/* Brand logo banner */}
      <div className="p-6 border-b border-surface-800/70 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold shadow-glow-primary">
          PC
        </div>
        <div>
          <h2 className="text-sm font-black tracking-wide text-white uppercase">
            PKMN Champions
          </h2>
          <span className="hud-label text-primary-400 block -mt-0.5">
            Companion App
          </span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : 'nav-item-idle'}`
            }
          >
            <item.icon size={18} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Roster/Reg info status */}
      <div className="p-4 m-4 hud-panel">
        <div className="flex items-center gap-2 mb-1.5">
          <FileCheck size={13} className="text-hud-glow" />
          <span className="hud-label">Current Metadata</span>
        </div>
        <p className="text-[11px] text-surface-200 leading-relaxed">
          Reg M-B (Bring 6, Pick 4)
        </p>
        <p className="text-[10px] text-surface-500 mt-1">
          Offline Mode — Local Setup
        </p>
      </div>
    </aside>
  );
};
