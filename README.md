# ⚔️ Pokémon Champions Companion

> Your personal, offline, local-first competitive battle companion for Pokémon Champions.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06b6d4?logo=tailwindcss)

---

## ✨ Features

### 📖 Pokédex Database
- Browse 100+ competitive Pokémon with full stats, abilities, and move pools
- View suggested competitive sets with EV spreads, natures, and usage rates
- Mega Evolution details with modified stats and abilities
- Favorites system for quick access to your top picks

### 🔨 Interactive Team Builder
- Drag-and-drop 6-slot team assembly with autocomplete search
- Real-time team analysis engine:
  - **Team Score** (0–100) covering type balance, speed tiers, role coverage, and synergy
  - **Weakness/Resistance Analysis** with colored bar charts
  - **Offensive & Defensive Coverage** matrices
  - **Speed Tier Analysis** with benchmarks
  - **Threat Detection** against meta staples
  - **Synergy Scoring** for complementary pairs
- Save, load, rename, and delete teams (stored in localStorage)

### ⚔️ Live Battle Assistant
- Select your team and enter your opponent's roster with fast autocomplete
- Automatic **archetype detection** (Rain, Sun, Trick Room, Tailwind, Hyper Offense, etc.)
- **Lead recommendations** (Safe, Aggressive, Anti-Lead) with confidence scores
- **Predicted opposing leads** based on archetype patterns
- **Switch-in suggestions** (safest, alternative, risky) per threat
- **Win condition analysis** and timeline phases (early/mid/late)
- **Live battle notes** tagged by category (move, item, ability, tera, ev, general)
- **End-of-battle review** modal to log MVP, mistakes, best plays, and score

### 🎯 Interactive Type Chart
- Full 18×18 type effectiveness matrix with color-coded cells
- Dual-type defense calculator (select two types → see combined effectiveness)
- Click any cell to highlight the attacking/defending relationship

### 📊 Statistics Dashboard
- Type distribution bar charts (how many Pokémon per type)
- Speed vs. BST scatter plots for competitive tier analysis
- Team usage rates across your saved teams
- Suggested competitive roles breakdown (pie chart)

### 🔍 Spotlight Search
- Global search with `Ctrl+K` or `/` keyboard shortcut
- Instantly search Pokémon, moves, abilities, items, and types
- Keyboard navigation (↑ ↓ Enter Esc) for mouse-free workflows

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ (LTS recommended)
- npm (comes with Node.js)

### Installation

```bash
# Navigate to the project directory
cd pokemon-champions

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173/**

### Production Build

```bash
# Type-check and build optimized bundle
npm run build

# Preview the production build locally
npm run preview
```

---

## 📁 Project Structure

```
pokemon-champions/
├── src/
│   ├── components/
│   │   ├── layout/        # Header, Sidebar, PageLayout
│   │   └── ui/            # Button, Card, Badge, Modal, StatBar
│   ├── data/              # Static JSON data files
│   │   ├── pokemon.json   # 100+ Pokémon with full competitive data
│   │   ├── moves.json     # 200+ competitive moves
│   │   ├── abilities.json # 80+ abilities with descriptions
│   │   ├── items.json     # 50+ competitive items
│   │   ├── natures.json   # All 25 natures with stat modifiers
│   │   ├── type-chart.json # 18×18 type effectiveness matrix
│   │   └── meta.json      # Game metadata (regulation, format, etc.)
│   ├── lib/               # Core logic engines
│   │   ├── battle-engine.ts   # Archetype detection, lead recs, threat analysis
│   │   ├── damage-calc.ts     # Simplified damage estimation
│   │   ├── search.ts          # Fuzzy search across all data
│   │   ├── storage.ts         # localStorage persistence helpers
│   │   ├── team-analysis.ts   # Team scoring, coverage, synergy analysis
│   │   └── type-calc.ts       # Type effectiveness calculations
│   ├── pages/             # Route-level page components
│   │   ├── DashboardPage.tsx
│   │   ├── PokedexPage.tsx
│   │   ├── TeamBuilderPage.tsx
│   │   ├── BattleTimePage.tsx
│   │   ├── TypeChartPage.tsx
│   │   └── StatsPage.tsx
│   ├── stores/            # Zustand state management
│   │   ├── pokemon-store.ts   # Global Pokémon data access
│   │   ├── team-store.ts      # Team CRUD and persistence
│   │   ├── battle-store.ts    # Battle session state
│   │   ├── favorites-store.ts # Favorite Pokémon tracking
│   │   └── notes-store.ts     # Personal notes storage
│   ├── types/             # TypeScript type definitions
│   │   ├── pokemon.ts     # Pokemon, Move, Ability, Item, Nature types
│   │   ├── team.ts        # Team, TeamSlot, TeamAnalysis types
│   │   └── battle.ts      # Battle session and analysis types
│   ├── App.tsx            # Root component with HashRouter
│   ├── index.css          # Design system (theme tokens, animations, glassmorphism)
│   └── main.tsx           # React entry point
├── index.html             # HTML entry
├── vite.config.ts         # Vite + React + TailwindCSS v4 config
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

---

## 🎮 Game Context

- **Game**: Pokémon Champions (Mobile)
- **Regulation**: M-B (June 17 – September 2, 2026)
- **Format**: Doubles (Bring 6, Pick 4)
- **Features**: Mega Evolutions via Omni Ring

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6.0 | Type safety |
| Vite | 8.1 | Build tool & dev server |
| TailwindCSS | 4.3 | Utility-first CSS |
| Zustand | 5.0 | Lightweight state management |
| Recharts | 3.9 | Statistical charts |
| Lucide React | 1.21 | Icon library |
| React Router DOM | 7.18 | Client-side routing (HashRouter) |

---

## 📝 Updating Data

When Pokémon Champions receives new Pokémon or balance patches:

1. Edit `src/data/pokemon.json` to add/modify Pokémon entries
2. Edit `src/data/moves.json` to add new moves
3. Update `src/data/meta.json` with the new regulation info
4. The app will pick up changes on next dev server reload or rebuild

Each Pokémon entry follows this schema:
```json
{
  "id": 445,
  "name": "Garchomp",
  "types": ["Dragon", "Ground"],
  "baseStats": { "hp": 108, "attack": 130, "defense": 95, "spAtk": 80, "spDef": 85, "speed": 102 },
  "abilities": ["Sand Veil"],
  "hiddenAbility": "Rough Skin",
  "moves": ["Earthquake", "Dragon Claw", ...],
  "megaEvolution": { "name": "Mega Garchomp", ... } | null,
  "commonSets": [{ "name": "Stealth Rock Lead", "item": "Focus Sash", ... }],
  "suggestedRoles": ["Physical Sweeper", "Pivot"]
}
```

---

## 📄 Legal & Attribution

**This is an unofficial, non-commercial fan project.**

It is **not affiliated with, endorsed by, sponsored by, or approved by** Nintendo, Creatures Inc., GAME FREAK inc., The Pokémon Company, or DeNA Co., Ltd.

- **Pokémon** and **Pokémon Champions** are registered trademarks of Nintendo, Creatures Inc., and GAME FREAK inc.
- All Pokémon names, character designs, artwork, and related intellectual property belong to their respective owners.
- This repository contains **no game code, ROM data, or ripped assets**. All application and UI code is original work.
- Pokémon data (stats, moves, abilities, items, natures) is retrieved from the community-run **[PokéAPI](https://pokeapi.co/)**. PokéAPI is not affiliated with Nintendo or The Pokémon Company and serves its data for non-commercial use.
- Sprite images are **hotlinked** from the PokéAPI sprites repository and are **not hosted in this repository**. They remain the property of their respective owners.

**Data credit:** [PokéAPI](https://pokeapi.co/) — thank you to the PokéAPI community for keeping the data open.

**Takedown requests:** If you are a rights holder and would like any content removed, please open an issue and it will be addressed promptly.

**Code license:** original application code in this repository is released under the [MIT License](./LICENSE). The Pokémon intellectual property referenced by this project is **not** covered by that license and remains with its owners. See [NOTICE.md](./NOTICE.md) for details.
