import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Hammer,
  Swords,
  TrendingUp,
  Grid,
  FileCheck,
  X,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Pokédex', path: '/pokedex', icon: BookOpen },
    { name: 'Team Builder', path: '/team-builder', icon: Hammer },
    { name: 'Battle Time', path: '/battle-time', icon: Swords },
    { name: 'Type Chart', path: '/type-chart', icon: Grid },
    { name: 'Statistics', path: '/stats', icon: TrendingUp },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 bg-surface-900/95 backdrop-blur-xl border-r border-surface-800 flex flex-col h-screen overflow-y-auto transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:z-auto lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Primary navigation"
    >
      {/* Brand logo banner */}
      <div className="p-5 lg:p-6 border-b border-surface-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold shadow-glow-primary">
          PC
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-black tracking-wide text-white uppercase truncate">
            PKMN Champions
          </h2>
          <span className="hud-label text-primary-400 block -mt-0.5">
            Companion App
          </span>
        </div>
        <button
          onClick={onToggle}
          className="ml-auto p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors cursor-pointer lg:hidden"
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-3 py-5 space-y-1">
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
      <div className="p-4 m-4 border border-surface-800 bg-surface-950/50 rounded-xl">
        <div className="flex items-center gap-2 mb-1.5">
          <FileCheck size={13} className="text-primary-400 shrink-0" />
          <span className="hud-label text-primary-400">Current Metadata</span>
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
