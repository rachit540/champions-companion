import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  ScatterChart as ScatterIcon, 
  PieChart as PieIcon, 
  Users, 
  Layers 
} from 'lucide-react';
import { usePokemonStore } from '../stores/pokemon-store';
import { useTeamStore } from '../stores/team-store';
import { Card } from '../components/ui/Card';
import { getTypeColor } from '../lib/type-calc';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ScatterChart, 
  Scatter, 
  ZAxis,
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import type { PokemonType } from '../types/pokemon';

export const StatsPage: React.FC = () => {
  const { pokemon } = usePokemonStore();
  const { teams } = useTeamStore();

  // 1. Primary Type Distribution Data
  const typeDistData = useMemo(() => {
    const counts: Record<string, number> = {};
    pokemon.forEach(p => {
      const primaryType = p.types[0];
      if (primaryType) {
        counts[primaryType] = (counts[primaryType] || 0) + 1;
      }
    });

    return Object.entries(counts)
      .map(([type, count]) => ({
        name: type,
        count,
        fill: getTypeColor(type as PokemonType)
      }))
      .sort((a, b) => b.count - a.count);
  }, [pokemon]);

  // 2. Base Stat Correlation Data (Speed vs BST Scatter Plot)
  const scatterData = useMemo(() => {
    return pokemon.map(p => {
      const bst = p.baseStats.hp + p.baseStats.attack + p.baseStats.defense + p.baseStats.spAtk + p.baseStats.spDef + p.baseStats.speed;
      return {
        name: p.name,
        speed: p.baseStats.speed,
        bst,
        primaryType: p.types[0]
      };
    });
  }, [pokemon]);

  // 3. Team Usage Rates Data
  const teamUsageData = useMemo(() => {
    const counts: Record<string, number> = {};
    
    // Seed counts with 0 for all loaded pokemon
    pokemon.forEach(p => {
      counts[p.name] = 0;
    });

    // Count appearances in saved teams
    teams.forEach(team => {
      team.slots.forEach(slot => {
        if (slot.pokemon) {
          counts[slot.pokemon.name] = (counts[slot.pokemon.name] || 0) + 1;
        }
      });
    });

    return Object.entries(counts)
      .map(([name, count]) => {
        const pkmn = pokemon.find(p => p.name === name);
        return {
          name,
          count,
          percentage: teams.length > 0 ? Math.round((count / teams.length) * 100) : 0,
          sprite: pkmn?.sprite || ''
        };
      })
      .filter(item => item.count > 0) // only show used pokemon
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // top 10 used
  }, [teams, pokemon]);

  // 4. Role Breakdown Data
  const roleBreakdownData = useMemo(() => {
    const counts: Record<string, number> = {};
    pokemon.forEach(p => {
      p.suggestedRoles.forEach(role => {
        counts[role] = (counts[role] || 0) + 1;
      });
    });

    const colors = [
      '#EE1515', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', 
      '#EC4899', '#06B6D4', '#14B8A6', '#F43F5E', '#10B981'
    ];

    return Object.entries(counts)
      .map(([role, value], index) => ({
        name: role,
        value,
        fill: colors[index % colors.length]
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8); // top 8 roles
  }, [pokemon]);

  // Custom tooltips with glassmorphism styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-night-900/95 border border-surface-700 p-3 rounded-lg shadow-card-hover backdrop-blur-md">
          <p className="text-xs font-bold text-white mb-1">{data.name}</p>
          <p className="text-xs font-extrabold text-primary-400">
            Count: {data.count || data.value}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-night-900/95 border border-surface-700 p-3 rounded-lg shadow-card-hover backdrop-blur-md space-y-1">
          <p className="text-xs font-bold text-white">{data.name}</p>
          <div className="flex gap-1.5 items-center">
            <span className="text-[10px] text-surface-400">Primary Type:</span>
            <span 
              className="text-[9px] font-black uppercase px-1.5 rounded"
              style={{ backgroundColor: getTypeColor(data.primaryType), color: '#1a1a2e' }}
            >
              {data.primaryType}
            </span>
          </div>
          <p className="text-[10px] text-surface-300">
            Speed Tier: <span className="text-white font-bold">{data.speed}</span>
          </p>
          <p className="text-[10px] text-surface-300">
            Base Stat Total: <span className="text-primary-400 font-bold">{data.bst}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomUsageTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-night-900/95 border border-surface-700 p-3 rounded-lg shadow-card-hover backdrop-blur-md flex items-center gap-3">
          {data.sprite && <img src={data.sprite} alt={data.name} className="w-8 h-8 object-contain shrink-0" />}
          <div>
            <p className="text-xs font-bold text-white mb-0.5">{data.name}</p>
            <p className="text-[10px] text-surface-400">
              Appearances: <span className="text-white font-bold">{data.count} teams</span>
            </p>
            <p className="text-[10px] text-primary-400 font-bold">
              Usage Rate: {data.percentage}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-container space-y-8 animate-fade-in">
      <div>
        <h1 className="page-title flex items-center gap-3">
          <TrendingUp className="text-primary-500" size={32} />
          <span>Meta Statistics & Charts</span>
        </h1>
        <p className="page-subtitle">Aggregate breakdown of species types, base speed tiers, and team usage rates.</p>
      </div>

      {/* Overview Counts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Species Loaded', val: pokemon.length, desc: 'Unique database entries' },
          { label: 'Saved Teams Count', val: teams.length, desc: 'Configured active rosters' },
          { label: 'Fast Species (>100 Spe)', val: pokemon.filter(p => p.baseStats.speed >= 100).length, desc: 'High sweep potential' },
          { label: 'Bulk Species (>100 HP)', val: pokemon.filter(p => p.baseStats.hp >= 100).length, desc: 'High tank/wall potential' },
        ].map((c, idx) => (
          <Card key={idx} className="p-4 flex flex-col justify-between">
            <span className="hud-label">{c.label}</span>
            <span className="hud-value text-2xl font-extrabold text-white my-1">{c.val}</span>
            <span className="text-[9px] text-surface-400">{c.desc}</span>
          </Card>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Type Distribution Bar Chart */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-surface-800 pb-3">
            <Layers size={18} className="text-primary-400" />
            <h2 className="text-sm font-extrabold text-white tracking-tight">Primary Type Distribution</h2>
          </div>
          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeDistData} margin={{ top: 10, right: 14, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-surface-800)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-ink-4)" 
                  tickLine={false}
                  angle={-45}
                  textAnchor="end"
                  height={50}
                />
                <YAxis stroke="var(--color-ink-4)" tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(21,18,16,0.05)' }} />
                <Bar dataKey="count">
                  {typeDistData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Speed Tier Scatter Plot */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-surface-800 pb-3">
            <ScatterIcon size={18} className="text-accent-400" />
            <h2 className="text-sm font-extrabold text-white tracking-tight">Speed Tier vs BST Scatter Plot</h2>
          </div>
          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 14, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-surface-800)" />
                <XAxis 
                  type="number" 
                  dataKey="speed" 
                  name="Speed" 
                  unit=" Spe" 
                  stroke="var(--color-ink-4)"
                  domain={['auto', 'auto']}
                  tickLine={false}
                />
                <YAxis 
                  type="number" 
                  dataKey="bst" 
                  name="BST" width={46} 

                  stroke="var(--color-ink-4)"
                  domain={['auto', 'auto']}
                  tickLine={false}
                />
                <ZAxis type="category" dataKey="name" name="Name" />
                <Tooltip content={<CustomScatterTooltip />} />
                <Scatter name="Species" data={scatterData} fill="#ee1515" shape="circle" fillOpacity={0.55} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Team Usage rates Bar Chart */}
        <Card className="p-6 space-y-4 lg:col-span-1">
          <div className="flex items-center gap-2 border-b border-surface-800 pb-3">
            <Users size={18} className="text-emerald-400" />
            <h2 className="text-sm font-extrabold text-white tracking-tight">Top Team Usage Rates</h2>
          </div>
          
          {teams.length === 0 ? (
            <div className="h-80 flex flex-col items-center justify-center text-center text-surface-500">
              <p className="text-sm font-semibold">No teams created yet</p>
              <p className="text-[11px] mt-1">Create teams in the Team Builder to see usage rates computed here.</p>
            </div>
          ) : (
            <div className="h-80 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamUsageData} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-surface-800)" horizontal={false} />
                  <XAxis type="number" stroke="var(--color-ink-4)" tickLine={false} />
                  <YAxis type="category" dataKey="name" stroke="var(--color-ink-4)" width={80} tickLine={false} />
                  <Tooltip content={<CustomUsageTooltip />} cursor={{ fill: 'rgba(21,18,16,0.03)' }} />
                  <Bar dataKey="percentage" fill="#10b981" radius={[0, 4, 4, 0]}>
                    {teamUsageData.map((entry, index) => {
                      const pkmn = pokemon.find(p => p.name === entry.name);
                      const type = pkmn?.types[0] || 'Normal';
                      return <Cell key={`cell-${index}`} fill={getTypeColor(type as PokemonType)} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Roles Distribution Pie Chart */}
        <Card className="p-6 space-y-4 lg:col-span-1">
          <div className="flex items-center gap-2 border-b border-surface-800 pb-3">
            <PieIcon size={18} className="text-rose-400" />
            <h2 className="text-sm font-extrabold text-white tracking-tight">Suggested Role breakdown</h2>
          </div>
          <div className="h-80 w-full text-xs flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {roleBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  iconSize={8}
                  iconType="circle"
                  wrapperStyle={{ color: 'var(--color-ink-3)', fontSize: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>
    </div>
  );
};
