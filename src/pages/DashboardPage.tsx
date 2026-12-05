import React, { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Download, Upload, Users } from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useTeamStore } from '../stores/team-store';
import { exportBackupData, importBackupData } from '../lib/storage';
import type { Pokemon } from '../types/pokemon';

/** Base stat total — used for the dex snapshot ranking. */
const bst = (p: Pokemon) =>
  Object.values(p.baseStats).reduce((sum, v) => sum + (v ?? 0), 0);

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { pokemon, meta } = usePokemonStore();
  const { teams, createNewTeam } = useTeamStore();

  const totalMons = pokemon.length;
  const megaMons = pokemon.filter((p) => p.megaEvolution !== null).length;
  const legendaryMons = pokemon.filter((p) => p.isLegendary).length;

  /** Highest base stat totals — a useful "what's in the dex" snapshot. */
  const featured = useMemo(
    () => [...pokemon].sort((a, b) => bst(b) - bst(a)).slice(0, 8),
    [pokemon],
  );

  const handleCreateTeamClick = () => {
    createNewTeam('New Competitive Team');
    navigate('/team-builder');
  };

  const openTeam = (teamId: string) => {
    const storeTeam = useTeamStore.getState().teams.find((t) => t.id === teamId);
    if (storeTeam) useTeamStore.getState().setCurrentTeam(storeTeam);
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

  const metrics = [
    { value: totalMons, suffix: `/${meta.totalPokemon}`, label: 'Pokémon' },
    { value: megaMons, suffix: `/${meta.totalMegas}`, label: 'Mega evolutions' },
    { value: legendaryMons, suffix: '', label: 'Restricted' },
    { value: teams.length, suffix: '', label: teams.length === 1 ? 'Team' : 'Teams' },
  ];

  return (
    <div className="bg-paper text-ink min-h-[calc(100vh-4rem)] animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">

        {/* ── Meta bar ─────────────────────────────────────────── */}
        <div className="flex items-center justify-between gap-4 py-3.5 border-b border-ink/80">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
            <span className="truncate">{meta.gameName}</span>
            <span className="text-paper-line">/</span>
            <span className="hidden sm:inline">Season 1</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-4">
            <span>Local · offline</span>
            <span className="text-paper-line">/</span>
            <span>{teams.length.toString().padStart(2, '0')} team{teams.length === 1 ? '' : 's'}</span>
          </div>
        </div>

        {/* ── Hero ─────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 pt-9 pb-9">
          <div className="min-w-0">
            <h1 className="font-serif text-[38px] sm:text-[48px] leading-[1.02] tracking-[-0.02em] text-ink max-w-[15ch]">
              Know the <em className="italic text-brand-red">matchup</em> before you pick.
            </h1>
            <p className="mt-4 text-[13px] leading-[1.65] text-ink-3 max-w-[46ch]">
              Regulation-true stats, type maths and live battle guidance for every game.
              Your teams stay on this device.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <button
                onClick={handleCreateTeamClick}
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-[#fff] text-[12.5px] font-bold tracking-[0.01em] px-5 py-3 rounded-[3px] transition-colors cursor-pointer"
              >
                <Plus size={15} />
                Create a team
              </button>
              <button
                onClick={() => navigate('/pokedex')}
                className="text-[12.5px] font-medium text-ink-3 hover:text-ink border-b border-ink-4/40 hover:border-brand-red pb-0.5 transition-colors cursor-pointer"
              >
                Browse the Pokédex
              </button>
            </div>
          </div>

          <dl className="grid grid-cols-2 border-t border-ink shrink-0 w-full md:w-[320px]">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={[
                  'py-3.5',
                  i % 2 === 0 ? 'pr-4 border-r border-paper-line' : 'pl-4',
                  i >= 2 ? 'border-t border-paper-line' : '',
                ].join(' ')}
              >
                <dd className="font-serif text-[30px] leading-none tracking-[-0.02em] text-ink">
                  {m.value}
                  {m.suffix && (
                    <span className="ml-1 font-sans text-[11px] font-medium text-ink-4 tracking-normal">
                      {m.suffix}
                    </span>
                  )}
                </dd>
                <dt className="mt-2 pb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-4">
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Dex snapshot ─────────────────────────────────────── */}
        <section className="mt-2">
          <div className="flex items-baseline justify-between gap-3 border-b border-ink pb-2.5">
            <h2 className="text-[13px] font-bold tracking-[-0.01em] text-ink">
              Highest base stat totals
            </h2>
            <button
              onClick={() => navigate('/pokedex')}
              className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-4 hover:text-brand-red transition-colors cursor-pointer"
            >
              Full dex →
            </button>
          </div>

          <div className="hidden sm:grid grid-cols-[52px_34px_1fr_150px_60px_74px] gap-3 py-2 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-ink-4">
            <span>No.</span>
            <span />
            <span>Pokémon</span>
            <span>Typing</span>
            <span className="text-right">BST</span>
            <span className="text-right">Role</span>
          </div>

          <div>
            {featured.map((p) => (
              <button
                key={p.id}
                onClick={() => navigate('/pokedex')}
                className="w-full text-left grid grid-cols-[46px_30px_1fr_auto] sm:grid-cols-[52px_34px_1fr_140px_56px_94px] items-center gap-3 py-2 border-b border-paper-line hover:bg-paper-2 transition-colors cursor-pointer group"
              >
                <span className="font-mono text-[10.5px] text-ink-4">
                  {String(p.id).padStart(4, '0')}
                </span>
                <img
                  src={p.sprite}
                  alt={p.name}
                  loading="lazy"
                  className="w-[30px] h-[30px] object-contain"
                />
                <span className="text-[12.5px] font-semibold text-ink truncate group-hover:text-brand-red transition-colors">
                  {p.name}
                </span>
                <span className="hidden sm:flex items-center gap-1">
                  {p.types.map((t) => (
                    <span
                      key={t}
                      className="px-1.5 py-[3px] rounded-[2px] bg-paper-2 text-[8.5px] font-semibold uppercase tracking-[0.06em] text-ink-3"
                    >
                      {t}
                    </span>
                  ))}
                </span>
                <span className="hidden sm:block font-mono text-[11.5px] text-ink-2 text-right">
                  {bst(p)}
                </span>
                <span className="hidden sm:block text-[8px] uppercase tracking-[0.04em] text-ink-4 text-right">
                  {p.suggestedRoles[0] ?? '—'}
                </span>
                <ArrowRight size={13} className="sm:hidden text-ink-4" />
              </button>
            ))}
          </div>
        </section>

        {/* ── Teams ────────────────────────────────────────────── */}
        <section className="mt-9">
          <div className="flex items-baseline justify-between gap-3 border-b border-ink pb-2.5">
            <h2 className="text-[13px] font-bold tracking-[-0.01em] text-ink">Your teams</h2>
            <button
              onClick={() => navigate('/team-builder')}
              className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-4 hover:text-brand-red transition-colors cursor-pointer"
            >
              Manage →
            </button>
          </div>

          {teams.length > 0 ? (
            <div>
              {teams.slice(0, 4).map((team) => {
                const filled = team.slots.filter((s) => s.pokemon !== null).length;
                return (
                  <div
                    key={team.id}
                    onClick={() => openTeam(team.id)}
                    className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_120px] items-center gap-4 py-3 border-b border-paper-line hover:bg-paper-2 transition-colors cursor-pointer px-1 -mx-1"
                  >
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-semibold text-ink truncate">
                        {team.name}
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {team.slots.map((slot, i) =>
                          slot.pokemon ? (
                            <img
                              key={i}
                              src={slot.pokemon.sprite}
                              alt={slot.pokemon.name}
                              className="w-[22px] h-[22px] object-contain"
                            />
                          ) : (
                            <span
                              key={i}
                              className="w-[22px] h-[22px] rounded-full border border-paper-line"
                            />
                          ),
                        )}
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-ink-4">
                      {filled}/6
                    </span>
                    <span className="hidden sm:block text-[10px] text-ink-4 text-right">
                      {new Date(team.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-4 py-5 border-b border-paper-line">
              <Users size={20} className="text-ink-4 shrink-0" />
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-ink">No teams yet</p>
                <p className="text-[11.5px] text-ink-3 mt-0.5">
                  Six slots, instant synergy scoring. Start with your first pick.
                </p>
              </div>
              <button
                onClick={handleCreateTeamClick}
                className="ml-auto shrink-0 text-[11.5px] font-semibold text-brand-red border-b border-brand-red/40 hover:border-brand-red pb-0.5 cursor-pointer"
              >
                Assemble →
              </button>
            </div>
          )}
        </section>

        {/* ── Backup ───────────────────────────────────────────── */}
        <section className="mt-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-ink pt-4">
            <p className="text-[11px] text-ink-4 max-w-md leading-relaxed">
              Everything is stored on this device. Export a JSON backup, or restore an
              earlier one.
            </p>
            <div className="flex items-center gap-5">
              <button
                onClick={handleBackup}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-2 hover:text-brand-red transition-colors cursor-pointer"
              >
                <Download size={13} />
                Download backup
              </button>
              <button
                onClick={() => restoreInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-2 hover:text-brand-red transition-colors cursor-pointer"
              >
                <Upload size={13} />
                Restore
              </button>
              <input
                ref={restoreInputRef}
                type="file"
                accept=".json"
                onChange={handleRestore}
                className="hidden"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
