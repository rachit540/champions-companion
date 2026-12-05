import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Hammer, 
  Swords, 
  Grid, 
  Plus, 
  Users, 
  Clock, 
  ArrowRight,
  Download,
  Upload
} from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useTeamStore } from '../stores/team-store';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { exportBackupData, importBackupData } from '../lib/storage';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { pokemon, meta } = usePokemonStore();
  const { teams, createNewTeam } = useTeamStore();

  const totalMons = pokemon.length;
  const megaMons = pokemon.filter((p) => p.megaEvolution !== null).length;
  const legendaryMons = pokemon.filter((p) => p.isLegendary).length;

  const quickLinks = [
    { name: 'Pokédex Database', desc: 'Browse Pokémon stats, competitive sets, and notes.', path: '/pokedex', icon: BookOpen, color: 'from-primary-600/30 to-primary-500/10 hover:border-primary-500/50' },
    { name: 'Interactive Team Builder', desc: 'Assemble teams and get instant synergy and weakness scores.', path: '/team-builder', icon: Hammer, color: 'from-amber-600/30 to-amber-500/10 hover:border-amber-500/50' },
    { name: 'Live Battle Assistant', desc: 'Predict opponent leads, archetypes, and view switching steps.', path: '/battle-time', icon: Swords, color: 'from-rose-600/30 to-rose-500/10 hover:border-rose-500/50' },
    { name: 'Matchups Type Chart', desc: 'Interactive dual-type vulnerability and strength calculator.', path: '/type-chart', icon: Grid, color: 'from-emerald-600/30 to-emerald-500/10 hover:border-emerald-500/50' },
  ];

  const handleCreateTeamClick = () => {
    createNewTeam('New Competitive Team');
    navigate('/team-builder');
  };

  // Backup: download all user data as JSON
  const handleBackup = () => {
    const data = exportBackupData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pkmn-champions-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Restore: import user data from a JSON backup file
  const restoreInputRef = useRef<HTMLInputElement>(null);
  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const success = importBackupData(event.target?.result as string);
      if (success) {
        alert('Backup restored! Reloading app...');
        window.location.reload();
      } else {
        alert('Failed to restore backup. Invalid file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="page-container space-y-8 animate-fade-in">
      {/* Welcome Banner Card */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-900/50 via-night-900 to-night-950 border border-primary-500/15 p-8 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
        {/* HUD backdrop */}
        <div className="absolute inset-0 hud-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative space-y-3 max-w-xl">
          <Badge variant="accent" className="font-extrabold">
            {meta.gameName} — Season 1
          </Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
            Welcome to the ultimate Pokemon Champions Companion
          </h1>
          <p className="text-sm text-surface-400 leading-relaxed">
            Build competitive teams, perform type-effectiveness analysis, and access live battle assistance directly from your local dashboard.
          </p>
        </div>
        <Button 
          variant="accent" 
          size="lg" 
          leftIcon={<Plus size={18} />}
          onClick={handleCreateTeamClick}
          className="relative shrink-0"
        >
          Create A Team
        </Button>
      </div>

      {/* Roster stats strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: 'Total Pokemon', val: totalMons, label: 'Dex entries loaded' },
          { name: 'Mega Evolutions', val: megaMons, label: 'Omni Ring ready' },
          { name: 'Legendary roster', val: legendaryMons, label: 'Restricted entries' },
          { name: 'Active Teams', val: teams.length, label: 'Stored locally' },
        ].map((stat, idx) => (
          <Card key={idx} className="p-5 flex flex-col justify-between">
            <span className="hud-label">{stat.name}</span>
            <div className="my-2 flex items-baseline gap-2">
              <span className="hud-value text-3xl font-extrabold text-white">{stat.val}</span>
              {idx === 0 && <span className="text-xs font-bold text-primary-400">/{meta.totalPokemon} total</span>}
              {idx === 1 && <span className="text-xs font-bold text-primary-400">/{meta.totalMegas} total</span>}
            </div>
            <span className="text-[10px] text-surface-500">{stat.label}</span>
          </Card>
        ))}
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="space-y-4">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-tight">Quick Access Panels</h2>
          <span className="hud-label">{quickLinks.length} modules</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickLinks.map((link) => (
            <div
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`p-6 rounded-2xl bg-gradient-to-br ${link.color} border border-surface-800 cursor-pointer group hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-300 flex items-start gap-5`}
            >
              <div className="p-3.5 rounded-xl bg-night-950/80 border border-surface-800 text-white group-hover:text-primary-400 group-hover:scale-105 transition-all duration-300">
                <link.icon size={22} />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-1.5 text-white font-bold text-base">
                  <span>{link.name}</span>
                  <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary-400" />
                </div>
                <p className="text-xs text-surface-400 leading-relaxed">{link.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved teams preview */}
      <div className="space-y-4">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-tight">Your Saved Teams</h2>
          {teams.length > 0 && (
            <button 
              onClick={() => navigate('/team-builder')}
              className="text-xs font-bold text-primary-400 hover:text-primary-300 flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Teams</span>
              <ArrowRight size={12} />
            </button>
          )}
        </div>

        {teams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teams.slice(0, 3).map((team) => (
              <Card 
                key={team.id} 
                variant="glass" 
                hoverable
                onClick={() => {
                  createNewTeam(); // dummy triggers reset in store
                  // Set active team and redirect
                  const storeTeam = useTeamStore.getState().teams.find(t => t.id === team.id);
                  if (storeTeam) useTeamStore.getState().setCurrentTeam(storeTeam);
                  navigate('/team-builder');
                }}
                className="p-5 flex flex-col justify-between cursor-pointer border-surface-800/80 hover:border-primary-500/20"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-bold text-white truncate text-sm">{team.name}</h3>
                    <Badge variant="surface" className="text-[10px]">
                      {team.slots.filter((s) => s.pokemon !== null).length}/6
                    </Badge>
                  </div>
                  {/* Pokemon sprites row */}
                  <div className="flex items-center gap-1.5 my-3 h-10">
                    {team.slots.map((slot, index) => (
                      <div 
                        key={index}
                        className="w-10 h-10 rounded-lg bg-surface-950/50 border border-surface-800/60 overflow-hidden flex items-center justify-center relative"
                      >
                        {slot.pokemon ? (
                          <img 
                            src={slot.pokemon.sprite} 
                            alt={slot.pokemon.name}
                            className="w-8 h-8 object-contain"
                          />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-surface-800" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-surface-500 mt-2">
                  <Clock size={12} />
                  <span>Modified {new Date(team.updatedAt).toLocaleDateString()}</span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center border-dashed">
            <Users className="mx-auto text-surface-600 mb-3 opacity-60" size={32} />
            <h3 className="font-bold text-white text-sm">No teams created yet</h3>
            <p className="text-xs text-surface-500 mt-1 max-w-sm mx-auto">
              Launch the Interactive Team Builder to start assembling and scoring your first team.
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              className="mt-4"
              onClick={handleCreateTeamClick}
            >
              Assemble First Team
            </Button>
          </Card>
        )}
      </div>

      {/* Backup & Restore */}
      <div className="space-y-4">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-tight">Backup &amp; Restore</h2>
          <span className="hud-label">Local JSON</span>
        </div>
        <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">Your Data</p>
            <p className="text-xs text-surface-400 leading-relaxed max-w-md">
              Export all your teams, favorites, notes, and settings as a JSON backup file.
              Restore from a previous backup to recover your data.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" leftIcon={<Download size={14} />} onClick={handleBackup}>
              Download Backup
            </Button>
            <Button variant="glass" size="sm" leftIcon={<Upload size={14} />} onClick={() => restoreInputRef.current?.click()}>
              Restore Backup
            </Button>
            <input
              ref={restoreInputRef}
              type="file"
              accept=".json"
              onChange={handleRestore}
              className="hidden"
            />
          </div>
        </Card>
      </div>
    </div>
  );
};
