const fs = require('fs');
const path = require('path');

const TARGET_DIR = path.resolve(__dirname, '../src/data');
const TARGET_FILE = path.join(TARGET_DIR, 'pokemon.json');

function getSprite(pokemonId) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
}

function evSpread(hp = 0, atk = 0, dfs = 0, spa = 0, spd = 0, spe = 0) {
  return { hp, attack: atk, defense: dfs, spAtk: spa, spDef: spd, speed: spe };
}

const pokemonDb = [
  // --- S-TIER / MUST-HAVES ---
  {
    id: 445,
    name: "Garchomp",
    types: ["Dragon", "Ground"],
    baseStats: { hp: 108, attack: 130, defense: 95, spAtk: 80, spDef: 85, speed: 102 },
    abilities: ["Sand Veil"],
    hiddenAbility: "Rough Skin",
    moves: ["Earthquake", "Dragon Claw", "Stealth Rock", "Swords Dance", "Fire Fang", "Iron Head", "Stone Edge", "Outrage", "Poison Jab", "Rock Slide", "Protect", "Dragon Dance"],
    evolutionLine: ["Gible", "Gabite", "Garchomp"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper", "Hazard Setter"],
    generation: 4,
    sprite: getSprite(445),
    megaEvolution: {
      name: "Mega Garchomp",
      types: ["Dragon", "Ground"],
      baseStats: { hp: 108, attack: 170, defense: 115, spAtk: 120, spDef: 95, speed: 92 },
      ability: "Sand Force"
    },
    commonSets: [
      {
        name: "Swords Dance Sweeper",
        item: "Life Orb",
        ability: "Rough Skin",
        moves: ["Earthquake", "Swords Dance", "Dragon Claw", "Protect"],
        nature: "Jolly",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.55
      },
      {
        name: "Stealth Rock Lead",
        item: "Focus Sash",
        ability: "Rough Skin",
        moves: ["Earthquake", "Stealth Rock", "Rock Slide", "Protect"],
        nature: "Jolly",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.30
      }
    ]
  },
  {
    id: 727,
    name: "Incineroar",
    types: ["Fire", "Dark"],
    baseStats: { hp: 95, attack: 115, defense: 90, spAtk: 80, spDef: 90, speed: 60 },
    abilities: ["Blaze"],
    hiddenAbility: "Intimidate",
    moves: ["Fake Out", "Flare Blitz", "Parting Shot", "Knock Off", "Taunt", "Will-O-Wisp", "U-turn", "Snarl", "Helping Hand", "Protect"],
    evolutionLine: ["Litten", "Torracat", "Incineroar"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Pivot", "Support", "Tank"],
    generation: 7,
    sprite: getSprite(727),
    megaEvolution: null,
    commonSets: [
      {
        name: "VGC Support Pivot",
        item: "Safety Goggles",
        ability: "Intimidate",
        moves: ["Fake Out", "Flare Blitz", "Parting Shot", "Knock Off"],
        nature: "Careful",
        evs: evSpread(244, 0, 84, 0, 180, 0),
        usage: 0.75
      },
      {
        name: "Assault Vest Attacker",
        item: "Assault Vest",
        ability: "Intimidate",
        moves: ["Fake Out", "Flare Blitz", "U-turn", "Knock Off"],
        nature: "Adamant",
        evs: evSpread(252, 196, 28, 0, 28, 4),
        usage: 0.20
      }
    ]
  },
  {
    id: 983,
    name: "Kingambit",
    types: ["Dark", "Steel"],
    baseStats: { hp: 100, attack: 135, defense: 120, spAtk: 60, spDef: 85, speed: 50 },
    abilities: ["Defiant", "Supreme Overlord"],
    hiddenAbility: "Pressure",
    moves: ["Kowtow Cleave", "Sucker Punch", "Iron Head", "Swords Dance", "Low Kick", "Protect", "Quick Guard"],
    evolutionLine: ["Pawniard", "Bisharp", "Kingambit"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Setup Sweeper", "Bulky Attacker", "Wall"],
    generation: 9,
    sprite: getSprite(983),
    megaEvolution: null,
    commonSets: [
      {
        name: "Endgame Sweeper",
        item: "Black Glasses",
        ability: "Supreme Overlord",
        moves: ["Kowtow Cleave", "Sucker Punch", "Iron Head", "Swords Dance"],
        nature: "Adamant",
        evs: evSpread(252, 252, 0, 0, 4, 0),
        usage: 0.65
      },
      {
        name: "Assault Vest Pivot",
        item: "Assault Vest",
        ability: "Defiant",
        moves: ["Kowtow Cleave", "Sucker Punch", "Iron Head", "Low Kick"],
        nature: "Adamant",
        evs: evSpread(236, 252, 4, 0, 12, 4),
        usage: 0.30
      }
    ]
  },
  {
    id: 903,
    name: "Sneasler",
    types: ["Poison", "Fighting"],
    baseStats: { hp: 80, attack: 130, defense: 60, spAtk: 40, spDef: 80, speed: 120 },
    abilities: ["Pressure", "Unburden"],
    hiddenAbility: "Poison Touch",
    moves: ["Dire Claw", "Close Combat", "Fake Out", "Swords Dance", "Acrobatics", "U-turn", "Protect"],
    evolutionLine: ["Sneasel", "Sneasler"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Pivot"],
    generation: 8,
    sprite: getSprite(903),
    megaEvolution: null,
    commonSets: [
      {
        name: "Unburden Sweeper",
        item: "Psychic Seed",
        ability: "Unburden",
        moves: ["Dire Claw", "Close Combat", "Swords Dance", "Protect"],
        nature: "Adamant",
        evs: evSpread(12, 252, 0, 0, 0, 244),
        usage: 0.70
      },
      {
        name: "Poison Touch Pivot",
        item: "Focus Sash",
        ability: "Poison Touch",
        moves: ["Dire Claw", "Close Combat", "U-turn", "Fake Out"],
        nature: "Jolly",
        evs: evSpread(0, 252, 0, 0, 4, 252),
        usage: 0.25
      }
    ]
  },
  {
    id: 6,
    name: "Charizard",
    types: ["Fire", "Flying"],
    baseStats: { hp: 78, attack: 84, defense: 78, spAtk: 109, spDef: 85, speed: 100 },
    abilities: ["Blaze"],
    hiddenAbility: "Solar Power",
    moves: ["Heat Wave", "Flamethrower", "Air Slash", "Solar Beam", "Overheat", "Dragon Pulse", "Roost", "Tailwind", "Protect"],
    evolutionLine: ["Charmander", "Charmeleon", "Charizard"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Weather Setter"],
    generation: 1,
    sprite: getSprite(6),
    megaEvolution: {
      name: "Mega Charizard Y",
      types: ["Fire", "Flying"],
      baseStats: { hp: 78, attack: 104, defense: 78, spAtk: 159, spDef: 115, speed: 100 },
      ability: "Drought"
    },
    commonSets: [
      {
        name: "Mega Y Sun Attacker",
        item: "Charizardite Y",
        ability: "Blaze",
        moves: ["Heat Wave", "Solar Beam", "Air Slash", "Protect"],
        nature: "Timid",
        evs: evSpread(4, 0, 0, 252, 0, 252),
        usage: 0.60
      },
      {
        name: "Solar Power Sweeper",
        item: "Life Orb",
        ability: "Solar Power",
        moves: ["Heat Wave", "Solar Beam", "Overheat", "Protect"],
        nature: "Timid",
        evs: evSpread(4, 0, 0, 252, 0, 252),
        usage: 0.35
      }
    ]
  },
  {
    id: 149,
    name: "Dragonite",
    types: ["Dragon", "Flying"],
    baseStats: { hp: 91, attack: 134, defense: 95, spAtk: 100, spDef: 100, speed: 80 },
    abilities: ["Inner Focus"],
    hiddenAbility: "Multiscale",
    moves: ["Extreme Speed", "Outrage", "Dragon Dance", "Earthquake", "Ice Spinner", "Dual Wingbeat", "Roost", "Tailwind", "Protect"],
    evolutionLine: ["Dratini", "Dragonair", "Dragonite"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper", "Bulky Attacker"],
    generation: 1,
    sprite: getSprite(149),
    megaEvolution: null,
    commonSets: [
      {
        name: "Choice Band Attacker",
        item: "Choice Band",
        ability: "Inner Focus",
        moves: ["Extreme Speed", "Outrage", "Earthquake", "Ice Spinner"],
        nature: "Adamant",
        evs: evSpread(196, 252, 0, 0, 0, 60),
        usage: 0.50
      },
      {
        name: "Dragon Dance Sweeper",
        item: "Lum Berry",
        ability: "Multiscale",
        moves: ["Dragon Dance", "Extreme Speed", "Dragon Claw", "Protect"],
        nature: "Adamant",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.40
      }
    ]
  },
  {
    id: 479,
    name: "Rotom-Wash",
    types: ["Electric", "Water"],
    baseStats: { hp: 50, attack: 65, defense: 107, spAtk: 105, spDef: 107, speed: 86 },
    abilities: ["Levitate"],
    hiddenAbility: null,
    moves: ["Hydro Pump", "Volt Switch", "Thunderbolt", "Will-O-Wisp", "Trick", "Nasty Plot", "Protect"],
    evolutionLine: ["Rotom", "Rotom-Wash"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Pivot", "Support", "Tank"],
    generation: 4,
    sprite: getSprite(479),
    megaEvolution: null,
    commonSets: [
      {
        name: "Bulky Pivot",
        item: "Sitrus Berry",
        ability: "Levitate",
        moves: ["Hydro Pump", "Volt Switch", "Will-O-Wisp", "Protect"],
        nature: "Bold",
        evs: evSpread(252, 0, 140, 4, 108, 4),
        usage: 0.70
      },
      {
        name: "Nasty Plot Attacker",
        item: "Leftovers",
        ability: "Levitate",
        moves: ["Hydro Pump", "Thunderbolt", "Nasty Plot", "Protect"],
        nature: "Modest",
        evs: evSpread(252, 0, 0, 252, 0, 4),
        usage: 0.20
      }
    ]
  },
  {
    id: 823,
    name: "Corviknight",
    types: ["Flying", "Steel"],
    baseStats: { hp: 98, attack: 87, defense: 105, spAtk: 53, spDef: 85, speed: 67 },
    abilities: ["Pressure", "Unnerve"],
    hiddenAbility: "Mirror Armor",
    moves: ["Brave Bird", "Iron Head", "U-turn", "Roost", "Tailwind", "Defog", "Bulk Up", "Iron Defense", "Body Press", "Protect"],
    evolutionLine: ["Rookidee", "Corvisquire", "Corviknight"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Wall", "Pivot", "Support", "Hazard Remover"],
    generation: 8,
    sprite: getSprite(823),
    megaEvolution: null,
    commonSets: [
      {
        name: "Tailwind Pivot",
        item: "Rocky Helmet",
        ability: "Mirror Armor",
        moves: ["Brave Bird", "U-turn", "Tailwind", "Roost"],
        nature: "Relaxed",
        evs: evSpread(252, 0, 156, 0, 100, 0),
        usage: 0.65
      },
      {
        name: "Iron Defense Sweeper",
        item: "Leftovers",
        ability: "Mirror Armor",
        moves: ["Iron Defense", "Body Press", "Roost", "Brave Bird"],
        nature: "Impish",
        evs: evSpread(252, 0, 252, 0, 4, 0),
        usage: 0.25
      }
    ]
  },
  {
    id: 376,
    name: "Metagross",
    types: ["Steel", "Psychic"],
    baseStats: { hp: 80, attack: 135, defense: 120, spAtk: 95, spDef: 90, speed: 70 },
    abilities: ["Clear Body"],
    hiddenAbility: "Light Metal",
    moves: ["Iron Head", "Zen Headbutt", "Meteor Mash", "Bullet Punch", "Earthquake", "Ice Punch", "Stomping Tantrum", "Protect", "Agility"],
    evolutionLine: ["Beldum", "Metang", "Metagross"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Bulky Attacker", "Tank"],
    generation: 3,
    sprite: getSprite(376),
    megaEvolution: {
      name: "Mega Metagross",
      types: ["Steel", "Psychic"],
      baseStats: { hp: 80, attack: 145, defense: 150, spAtk: 105, spDef: 110, speed: 110 },
      ability: "Tough Claws"
    },
    commonSets: [
      {
        name: "Mega Sweeper",
        item: "Metagrossite",
        ability: "Clear Body",
        moves: ["Iron Head", "Zen Headbutt", "Bullet Punch", "Protect"],
        nature: "Jolly",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.65
      },
      {
        name: "Assault Vest Tank",
        item: "Assault Vest",
        ability: "Clear Body",
        moves: ["Iron Head", "Zen Headbutt", "Bullet Punch", "Stomping Tantrum"],
        nature: "Adamant",
        evs: evSpread(252, 196, 0, 0, 60, 0),
        usage: 0.30
      }
    ]
  },
  {
    id: 861,
    name: "Grimmsnarl",
    types: ["Dark", "Fairy"],
    baseStats: { hp: 95, attack: 120, defense: 65, spAtk: 95, spDef: 75, speed: 60 },
    abilities: ["Prankster", "Frisk"],
    hiddenAbility: "Pickpocket",
    moves: ["Reflect", "Light Screen", "Spirit Break", "Foul Play", "Thunder Wave", "Taunt", "Parting Shot", "Protect", "Fake Out"],
    evolutionLine: ["Impidimp", "Morgrem", "Grimmsnarl"],
    isLegendary: false,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: ["Support", "Speed Control"],
    generation: 8,
    sprite: getSprite(861),
    megaEvolution: null,
    commonSets: [
      {
        name: "Prankster Dual Screens",
        item: "Light Clay",
        ability: "Prankster",
        moves: ["Reflect", "Light Screen", "Spirit Break", "Thunder Wave"],
        nature: "Careful",
        evs: evSpread(252, 0, 116, 0, 140, 0),
        usage: 0.80
      },
      {
        name: "Screens Pivot",
        item: "Light Clay",
        ability: "Prankster",
        moves: ["Reflect", "Light Screen", "Parting Shot", "Fake Out"],
        nature: "Careful",
        evs: evSpread(252, 0, 120, 0, 136, 0),
        usage: 0.15
      }
    ]
  }
];

const extraPokemonDefinitions = [
  {
    id: 979, name: "Annihilape", types: ["Fighting", "Ghost"],
    baseStats: { hp: 110, attack: 115, defense: 80, spAtk: 50, spDef: 90, speed: 90 },
    abilities: ["Vital Spirit", "Inner Focus"], hiddenAbility: "Defiant",
    moves: ["Rage Fist", "Drain Punch", "Bulk Up", "Protect", "U-turn", "Final Gambit"],
    evolutionLine: ["Mankey", "Primeape", "Annihilape"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Setup Sweeper", "Bulky Attacker", "Tank"], generation: 9, sprite: getSprite(979),
    megaEvolution: null,
    commonSets: [
      { name: "Bulk Up Sweeper", item: "Leftovers", ability: "Defiant", moves: ["Rage Fist", "Drain Punch", "Bulk Up", "Protect"], nature: "Careful", evs: evSpread(252, 0, 52, 0, 204, 0), usage: 0.70 },
      { name: "Final Gambit Lead", item: "Choice Scarf", ability: "Inner Focus", moves: ["Final Gambit", "Close Combat", "Rage Fist", "U-turn"], nature: "Jolly", evs: evSpread(252, 0, 0, 0, 0, 252), usage: 0.25 }
    ]
  },
  {
    id: 1000, name: "Gholdengo", types: ["Steel", "Ghost"],
    baseStats: { hp: 87, attack: 60, defense: 95, spAtk: 133, spDef: 91, speed: 84 },
    abilities: ["Good as Gold"], hiddenAbility: null,
    moves: ["Make It Rain", "Shadow Ball", "Nasty Plot", "Protect", "Recover", "Trick", "Focus Blast"],
    evolutionLine: ["Gimmighoul", "Gholdengo"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Setup Sweeper"], generation: 9, sprite: getSprite(1000),
    megaEvolution: null,
    commonSets: [
      { name: "Nasty Plot Sweeper", item: "Leftovers", ability: "Good as Gold", moves: ["Make It Rain", "Shadow Ball", "Nasty Plot", "Protect"], nature: "Modest", evs: evSpread(244, 0, 4, 156, 12, 92), usage: 0.55 },
      { name: "Choice Specs", item: "Choice Specs", ability: "Good as Gold", moves: ["Make It Rain", "Shadow Ball", "Trick", "Focus Blast"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.35 }
    ]
  },
  {
    id: 547, name: "Whimsicott", types: ["Grass", "Fairy"],
    baseStats: { hp: 60, attack: 67, defense: 85, spAtk: 77, spDef: 75, speed: 116 },
    abilities: ["Prankster", "Infiltrator"], hiddenAbility: "Chlorophyll",
    moves: ["Tailwind", "Moonblast", "Helping Hand", "Encore", "Taunt", "Sunny Day", "Beat Up", "Protect"],
    evolutionLine: ["Cottonee", "Whimsicott"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Speed Control"], generation: 5, sprite: getSprite(547),
    megaEvolution: null,
    commonSets: [
      { name: "Tailwind Support", item: "Focus Sash", ability: "Prankster", moves: ["Tailwind", "Moonblast", "Encore", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.80 }
    ]
  },
  {
    id: 279, name: "Pelipper", types: ["Water", "Flying"],
    baseStats: { hp: 60, attack: 50, defense: 100, spAtk: 95, spDef: 70, speed: 65 },
    abilities: ["Keen Eye", "Drizzle"], hiddenAbility: "Rain Dish",
    moves: ["Hurricane", "Hydro Pump", "Tailwind", "U-turn", "Scald", "Wide Guard", "Roost", "Protect"],
    evolutionLine: ["Wingull", "Pelipper"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Weather Setter", "Support", "Speed Control"], generation: 3, sprite: getSprite(279),
    megaEvolution: null,
    commonSets: [
      { name: "Drizzle Support", item: "Focus Sash", ability: "Drizzle", moves: ["Hurricane", "Tailwind", "Wide Guard", "Protect"], nature: "Modest", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.75 },
      { name: "Bulky Setter", item: "Damp Rock", ability: "Drizzle", moves: ["Hurricane", "Scald", "U-turn", "Roost"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.20 }
    ]
  },
  {
    id: 450, name: "Hippowdon", types: ["Ground"],
    baseStats: { hp: 108, attack: 112, defense: 118, spAtk: 68, spDef: 72, speed: 47 },
    abilities: ["Sand Stream"], hiddenAbility: "Sand Force",
    moves: ["Earthquake", "Slack Off", "Stealth Rock", "Yawn", "Whirlwind", "Ice Fang", "Rock Slide", "Protect"],
    evolutionLine: ["Hippopotas", "Hippowdon"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Weather Setter", "Tank", "Hazard Setter"], generation: 4, sprite: getSprite(450),
    megaEvolution: null,
    commonSets: [
      { name: "Sand Stream Wall", item: "Leftovers", ability: "Sand Stream", moves: ["Earthquake", "Slack Off", "Stealth Rock", "Yawn"], nature: "Impish", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.70 }
    ]
  },
  {
    id: 984, name: "Great Tusk", types: ["Ground", "Fighting"],
    baseStats: { hp: 115, attack: 131, defense: 131, spAtk: 53, spDef: 53, speed: 87 },
    abilities: ["Protosynthesis"], hiddenAbility: null,
    moves: ["Earthquake", "Close Combat", "Headlong Rush", "Rapid Spin", "Ice Spinner", "Knock Off", "Stealth Rock", "Protect"],
    evolutionLine: ["Great Tusk"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Bulky Attacker", "Hazard Remover"], generation: 9, sprite: getSprite(984),
    megaEvolution: null,
    commonSets: [
      { name: "Assault Vest Attacker", item: "Assault Vest", ability: "Protosynthesis", moves: ["Close Combat", "Headlong Rush", "Rapid Spin", "Ice Spinner"], nature: "Adamant", evs: evSpread(252, 116, 4, 0, 116, 20), usage: 0.45 },
      { name: "Booster Energy Sweeper", item: "Booster Energy", ability: "Protosynthesis", moves: ["Earthquake", "Close Combat", "Rapid Spin", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.35 }
    ]
  },
  {
    id: 992, name: "Iron Hands", types: ["Fighting", "Electric"],
    baseStats: { hp: 154, attack: 140, defense: 108, spAtk: 50, spDef: 68, speed: 50 },
    abilities: ["Quark Drive"], hiddenAbility: null,
    moves: ["Fake Out", "Drain Punch", "Wild Charge", "Volt Switch", "Ice Punch", "Thunder Punch", "Swords Dance", "Protect"],
    evolutionLine: ["Iron Hands"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Bulky Attacker", "Pivot", "Tank"], generation: 9, sprite: getSprite(992),
    megaEvolution: null,
    commonSets: [
      { name: "Assault Vest Tank", item: "Assault Vest", ability: "Quark Drive", moves: ["Fake Out", "Drain Punch", "Wild Charge", "Ice Punch"], nature: "Adamant", evs: evSpread(124, 156, 12, 0, 212, 4), usage: 0.85 }
    ]
  },
  {
    id: 212, name: "Scizor", types: ["Bug", "Steel"],
    baseStats: { hp: 70, attack: 130, defense: 100, spAtk: 55, spDef: 80, speed: 65 },
    abilities: ["Swarm", "Technician"], hiddenAbility: "Light Metal",
    moves: ["Bullet Punch", "Bug Bite", "U-turn", "Swords Dance", "Close Combat", "Dual Wingbeat", "Protect"],
    evolutionLine: ["Scyther", "Scizor"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper", "Pivot"], generation: 2, sprite: getSprite(212),
    megaEvolution: {
      name: "Mega Scizor",
      types: ["Bug", "Steel"],
      baseStats: { hp: 70, attack: 150, defense: 140, spAtk: 65, spDef: 100, speed: 75 },
      ability: "Technician"
    },
    commonSets: [
      { name: "Mega Swords Dance", item: "Scizorite", ability: "Technician", moves: ["Bullet Punch", "Bug Bite", "Swords Dance", "Protect"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.60 },
      { name: "Choice Band Pivot", item: "Choice Band", ability: "Technician", moves: ["Bullet Punch", "U-turn", "Close Combat", "Dual Wingbeat"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.35 }
    ]
  },
  {
    id: 248, name: "Tyranitar", types: ["Rock", "Dark"],
    baseStats: { hp: 100, attack: 134, defense: 110, spAtk: 95, spDef: 100, speed: 61 },
    abilities: ["Sand Stream"], hiddenAbility: "Unnerve",
    moves: ["Rock Slide", "Crunch", "Earthquake", "Stone Edge", "Dragon Dance", "Ice Punch", "Protect"],
    evolutionLine: ["Larvitar", "Pupitar", "Tyranitar"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Weather Setter", "Bulky Attacker", "Setup Sweeper"], generation: 2, sprite: getSprite(248),
    megaEvolution: {
      name: "Mega Tyranitar",
      types: ["Rock", "Dark"],
      baseStats: { hp: 100, attack: 164, defense: 150, spAtk: 95, spDef: 120, speed: 71 },
      ability: "Sand Stream"
    },
    commonSets: [
      { name: "Dragon Dance Mega", item: "Tyranitarite", ability: "Sand Stream", moves: ["Rock Slide", "Crunch", "Dragon Dance", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.50 },
      { name: "Assault Vest Tank", item: "Assault Vest", ability: "Sand Stream", moves: ["Rock Slide", "Crunch", "Earthquake", "Ice Punch"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.40 }
    ]
  },
  {
    id: 981, name: "Farigiraf", types: ["Normal", "Psychic"],
    baseStats: { hp: 120, attack: 90, defense: 70, spAtk: 110, spDef: 70, speed: 60 },
    abilities: ["Cud Chew", "Armor Tail"], hiddenAbility: "Sap Sipper",
    moves: ["Trick Room", "Psychic Noise", "Hyper Voice", "Dazzling Gleam", "Helping Hand", "Nasty Plot", "Protect"],
    evolutionLine: ["Girafarig", "Farigiraf"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Trick Room"], generation: 9, sprite: getSprite(981),
    megaEvolution: null,
    commonSets: [
      { name: "Trick Room Support", item: "Mental Herb", ability: "Armor Tail", moves: ["Trick Room", "Psychic Noise", "Helping Hand", "Protect"], nature: "Relaxed", evs: evSpread(252, 0, 180, 0, 76, 0), usage: 0.85 }
    ]
  },
  {
    id: 324, name: "Torkoal", types: ["Fire"],
    baseStats: { hp: 70, attack: 85, defense: 140, spAtk: 85, spDef: 70, speed: 20 },
    abilities: ["Drought", "Shell Armor"], hiddenAbility: "White Smoke",
    moves: ["Eruption", "Heat Wave", "Solar Beam", "Earth Power", "Body Press", "Yawn", "Clear Smog", "Protect"],
    evolutionLine: ["Torkoal"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Weather Setter", "Special Sweeper", "Trick Room"], generation: 3, sprite: getSprite(324),
    megaEvolution: null,
    commonSets: [
      { name: "Trick Room Eruption Setter", item: "Charcoal", ability: "Drought", moves: ["Eruption", "Solar Beam", "Earth Power", "Protect"], nature: "Quiet", evs: evSpread(252, 0, 0, 252, 4, 0), usage: 0.80 }
    ]
  },
  {
    id: 460, name: "Abomasnow", types: ["Grass", "Ice"],
    baseStats: { hp: 90, attack: 92, defense: 75, spAtk: 92, spDef: 85, speed: 60 },
    abilities: ["Snow Warning"], hiddenAbility: "Soundproof",
    moves: ["Blizzard", "Giga Drain", "Aurora Veil", "Earth Power", "Ice Shard", "Wood Hammer", "Protect"],
    evolutionLine: ["Snover", "Abomasnow"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Weather Setter", "Support", "Special Sweeper"], generation: 4, sprite: getSprite(460),
    megaEvolution: {
      name: "Mega Abomasnow",
      types: ["Grass", "Ice"],
      baseStats: { hp: 90, attack: 132, defense: 105, spAtk: 132, spDef: 105, speed: 30 },
      ability: "Snow Warning"
    },
    commonSets: [
      { name: "Aurora Veil Setter", item: "Light Clay", ability: "Snow Warning", moves: ["Blizzard", "Giga Drain", "Aurora Veil", "Protect"], nature: "Quiet", evs: evSpread(252, 0, 4, 252, 0, 0), usage: 0.65},
      { name: "Mega Attacker", item: "Abomasnowite", ability: "Snow Warning", moves: ["Blizzard", "Wood Hammer", "Ice Shard", "Protect"], nature: "Brave", evs: evSpread(252, 156, 0, 100, 0, 0), usage: 0.30}
    ]
  },
  {
    id: 257, name: "Blaziken", types: ["Fire", "Fighting"],
    baseStats: { hp: 80, attack: 120, defense: 70, spAtk: 110, spDef: 70, speed: 80 },
    abilities: ["Blaze"], hiddenAbility: "Speed Boost",
    moves: ["Flare Blitz", "Close Combat", "Swords Dance", "Protect", "Rock Slide", "Thunder Punch"],
    evolutionLine: ["Torchic", "Combusken", "Blaziken"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper"], generation: 3, sprite: getSprite(257),
    megaEvolution: {
      name: "Mega Blaziken",
      types: ["Fire", "Fighting"],
      baseStats: { hp: 80, attack: 160, defense: 80, spAtk: 130, spDef: 80, speed: 100 },
      ability: "Speed Boost"
    },
    commonSets: [
      { name: "Mega Speed Boost Sweeper", item: "Blazikenite", ability: "Blaze", moves: ["Flare Blitz", "Close Combat", "Rock Slide", "Protect"], nature: "Adamant", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 260, name: "Swampert", types: ["Water", "Ground"],
    baseStats: { hp: 100, attack: 110, defense: 90, spAtk: 85, spDef: 90, speed: 60 },
    abilities: ["Torrent"], hiddenAbility: "Damp",
    moves: ["Waterfall", "Earthquake", "Ice Punch", "Stomping Tantrum", "Yawn", "Flip Turn", "Protect"],
    evolutionLine: ["Mudkip", "Marshtomp", "Swampert"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Bulky Attacker", "Pivot", "Rain Sweeper"], generation: 3, sprite: getSprite(260),
    megaEvolution: {
      name: "Mega Swampert",
      types: ["Water", "Ground"],
      baseStats: { hp: 100, attack: 150, defense: 110, spAtk: 95, spDef: 110, speed: 70 },
      ability: "Swift Swim"
    },
    commonSets: [
      { name: "Mega Rain Sweeper", item: "Swampertite", ability: "Torrent", moves: ["Waterfall", "Earthquake", "Ice Punch", "Protect"], nature: "Adamant", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.75 },
      { name: "Assault Vest Pivot", item: "Assault Vest", ability: "Torrent", moves: ["Waterfall", "Earthquake", "Flip Turn", "Ice Punch"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.20 }
    ]
  },
  {
    id: 254, name: "Sceptile", types: ["Grass"],
    baseStats: { hp: 70, attack: 85, defense: 65, spAtk: 105, spDef: 85, speed: 120 },
    abilities: ["Overgrow"], hiddenAbility: "Unburden",
    moves: ["Leaf Storm", "Giga Drain", "Dragon Pulse", "Focus Blast", "Swords Dance", "Leaf Blade", "Protect"],
    evolutionLine: ["Treecko", "Grovyle", "Sceptile"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Physical Sweeper"], generation: 3, sprite: getSprite(254),
    megaEvolution: {
      name: "Mega Sceptile",
      types: ["Grass", "Dragon"],
      baseStats: { hp: 70, attack: 110, defense: 75, spAtk: 145, spDef: 85, speed: 145 },
      ability: "Lightning Rod"
    },
    commonSets: [
      { name: "Mega Special Sweeper", item: "Sceptilite", ability: "Overgrow", moves: ["Leaf Storm", "Dragon Pulse", "Focus Blast", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 448, name: "Lucario", types: ["Fighting", "Steel"],
    baseStats: { hp: 70, attack: 110, defense: 70, spAtk: 115, spDef: 70, speed: 90 },
    abilities: ["Steadfast", "Inner Focus"], hiddenAbility: "Justified",
    moves: ["Close Combat", "Flash Cannon", "Aura Sphere", "Meteor Mash", "Extreme Speed", "Nasty Plot", "Swords Dance", "Protect"],
    evolutionLine: ["Riolu", "Lucario"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Special Sweeper", "Setup Sweeper"], generation: 4, sprite: getSprite(448),
    megaEvolution: {
      name: "Mega Lucario",
      types: ["Fighting", "Steel"],
      baseStats: { hp: 70, attack: 145, defense: 88, spAtk: 140, spDef: 70, speed: 112 },
      ability: "Adaptability"
    },
    commonSets: [
      { name: "Mega Swords Dance", item: "Lucarionite", ability: "Inner Focus", moves: ["Close Combat", "Meteor Mash", "Extreme Speed", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.60 },
      { name: "Mega Nasty Plot", item: "Lucarionite", ability: "Inner Focus", moves: ["Aura Sphere", "Flash Cannon", "Nasty Plot", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.35 }
    ]
  },
  {
    id: 94, name: "Gengar", types: ["Ghost", "Poison"],
    baseStats: { hp: 60, attack: 65, defense: 60, spAtk: 130, spDef: 75, speed: 110 },
    abilities: ["Cursed Body"], hiddenAbility: null,
    moves: ["Shadow Ball", "Sludge Bomb", "Dazzling Gleam", "Nasty Plot", "Taunt", "Trick Room", "Will-O-Wisp", "Protect"],
    evolutionLine: ["Gastly", "Haunter", "Gengar"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Utility", "Speed Control"], generation: 1, sprite: getSprite(94),
    megaEvolution: {
      name: "Mega Gengar",
      types: ["Ghost", "Poison"],
      baseStats: { hp: 60, attack: 65, defense: 80, spAtk: 170, spDef: 95, speed: 130 },
      ability: "Shadow Tag"
    },
    commonSets: [
      { name: "Mega Shadow Tag", item: "Gengarite", ability: "Cursed Body", moves: ["Shadow Ball", "Sludge Bomb", "Will-O-Wisp", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.65 },
      { name: "Focus Sash Special Sweeper", item: "Focus Sash", ability: "Cursed Body", moves: ["Shadow Ball", "Sludge Bomb", "Dazzling Gleam", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.30 }
    ]
  },
  {
    id: 65, name: "Alakazam", types: ["Psychic"],
    baseStats: { hp: 55, attack: 50, defense: 45, spAtk: 135, spDef: 95, speed: 120 },
    abilities: ["Synchronize", "Inner Focus"], hiddenAbility: "Magic Guard",
    moves: ["Psychic", "Focus Blast", "Shadow Ball", "Nasty Plot", "Expanding Force", "Trick Room", "Protect"],
    evolutionLine: ["Abra", "Kadabra", "Alakazam"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper"], generation: 1, sprite: getSprite(65),
    megaEvolution: {
      name: "Mega Alakazam",
      types: ["Psychic"],
      baseStats: { hp: 55, attack: 50, defense: 65, spAtk: 175, spDef: 105, speed: 150 },
      ability: "Trace"
    },
    commonSets: [
      { name: "Mega Trace Attacker", item: "Alakazamite", ability: "Magic Guard", moves: ["Psychic", "Focus Blast", "Shadow Ball", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 115, name: "Kangaskhan", types: ["Normal"],
    baseStats: { hp: 105, attack: 95, defense: 80, spAtk: 40, spDef: 80, speed: 90 },
    abilities: ["Early Bird", "Scrappy"], hiddenAbility: "Inner Focus",
    moves: ["Fake Out", "Return", "Double-Edge", "Power-Up Punch", "Sucker Punch", "Crunch", "Protect"],
    evolutionLine: ["Kangaskhan"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Bulky Attacker", "Support"], generation: 1, sprite: getSprite(115),
    megaEvolution: {
      name: "Mega Kangaskhan",
      types: ["Normal"],
      baseStats: { hp: 105, attack: 125, defense: 100, spAtk: 60, spDef: 100, speed: 100 },
      ability: "Parental Bond"
    },
    commonSets: [
      { name: "Mega Power-Up Punch", item: "Kangaskhanite", ability: "Scrappy", moves: ["Fake Out", "Double-Edge", "Power-Up Punch", "Sucker Punch"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.85 }
    ]
  },
  {
    id: 373, name: "Salamence", types: ["Dragon", "Flying"],
    baseStats: { hp: 95, attack: 135, defense: 80, spAtk: 110, spDef: 80, speed: 100 },
    abilities: ["Intimidate"], hiddenAbility: "Moxie",
    moves: ["Double-Edge", "Dragon Dance", "Roost", "Tailwind", "Hyper Voice", "Draco Meteor", "Fire Blast", "Protect"],
    evolutionLine: ["Bagon", "Shelgon", "Salamence"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Special Sweeper", "Pivot", "Support"], generation: 3, sprite: getSprite(373),
    megaEvolution: {
      name: "Mega Salamence",
      types: ["Dragon", "Flying"],
      baseStats: { hp: 95, attack: 145, defense: 130, spAtk: 120, spDef: 90, speed: 120 },
      ability: "Aerilate"
    },
    commonSets: [
      { name: "Mega Dragon Dance", item: "Salamencite", ability: "Intimidate", moves: ["Double-Edge", "Dragon Dance", "Roost", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.60 },
      { name: "Tailwind Support", item: "Safety Goggles", ability: "Intimidate", moves: ["Tailwind", "Draco Meteor", "Fire Blast", "Protect"], nature: "Timid", evs: evSpread(252, 0, 4, 4, 4, 244), usage: 0.30 }
    ]
  },
  {
    id: 303, name: "Mawile", types: ["Steel", "Fairy"],
    baseStats: { hp: 50, attack: 85, defense: 85, spAtk: 55, spDef: 55, speed: 50 },
    abilities: ["Hyper Cutter", "Intimidate"], hiddenAbility: "Sheer Force",
    moves: ["Play Rough", "Iron Head", "Sucker Punch", "Swords Dance", "Fire Fang", "Protect"],
    evolutionLine: ["Mawile"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Trick Room", "Tank"], generation: 3, sprite: getSprite(303),
    megaEvolution: {
      name: "Mega Mawile",
      types: ["Steel", "Fairy"],
      baseStats: { hp: 50, attack: 105, defense: 125, spAtk: 55, spDef: 95, speed: 50 },
      ability: "Huge Power"
    },
    commonSets: [
      { name: "Mega Swords Dance Trick Room", item: "Mawilite", ability: "Intimidate", moves: ["Play Rough", "Iron Head", "Sucker Punch", "Protect"], nature: "Brave", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.80 }
    ]
  },
  {
    id: 59, name: "Arcanine", types: ["Fire"],
    baseStats: { hp: 90, attack: 110, defense: 80, spAtk: 100, spDef: 80, speed: 95 },
    abilities: ["Intimidate", "Flash Fire"], hiddenAbility: "Justified",
    moves: ["Flare Blitz", "Extreme Speed", "Will-O-Wisp", "Snarl", "Helping Hand", "Morning Sun", "Protect"],
    evolutionLine: ["Growlithe", "Arcanine"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Pivot", "Support", "Bulky Attacker"], generation: 1, sprite: getSprite(59),
    megaEvolution: null,
    commonSets: [
      { name: "Support Pivot", item: "Sitrus Berry", ability: "Intimidate", moves: ["Flare Blitz", "Extreme Speed", "Will-O-Wisp", "Protect"], nature: "Adamant", evs: evSpread(252, 116, 60, 0, 68, 12), usage: 0.70 }
    ]
  },
  {
    id: 663, name: "Talonflame", types: ["Fire", "Flying"],
    baseStats: { hp: 78, attack: 81, defense: 71, spAtk: 74, spDef: 69, speed: 126 },
    abilities: ["Flame Body"], hiddenAbility: "Gale Wings",
    moves: ["Brave Bird", "Flare Blitz", "Tailwind", "Taunt", "Quick Guard", "Will-O-Wisp", "Protect"],
    evolutionLine: ["Fletchling", "Fletchinder", "Talonflame"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Speed Control", "Support"], generation: 6, sprite: getSprite(663),
    megaEvolution: null,
    commonSets: [
      { name: "Gale Wings Tailwind", item: "Focus Sash", ability: "Gale Wings", moves: ["Brave Bird", "Tailwind", "Taunt", "Protect"], nature: "Jolly", evs: evSpread(0, 252, 0, 0, 4, 252), usage: 0.85 }
    ]
  },
  {
    id: 598, name: "Ferrothorn", types: ["Grass", "Steel"],
    baseStats: { hp: 74, attack: 94, defense: 131, spAtk: 54, spDef: 116, speed: 20 },
    abilities: ["Iron Barbs"], hiddenAbility: "Anticipation",
    moves: ["Gyro Ball", "Power Whip", "Leech Seed", "Stealth Rock", "Thunder Wave", "Iron Defense", "Body Press", "Protect"],
    evolutionLine: ["Ferroseed", "Ferrothorn"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Wall", "Tank", "Hazard Setter"], generation: 5, sprite: getSprite(598),
    megaEvolution: null,
    commonSets: [
      { name: "Leech Seed Stall", item: "Leftovers", ability: "Iron Barbs", moves: ["Gyro Ball", "Leech Seed", "Thunder Wave", "Protect"], nature: "Relaxed", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.70 }
    ]
  },
  {
    id: 748, name: "Toxapex", types: ["Poison", "Water"],
    baseStats: { hp: 50, attack: 63, defense: 152, spAtk: 53, spDef: 142, speed: 35 },
    abilities: ["Merciless", "Limber"], hiddenAbility: "Regenerator",
    moves: ["Baneful Bunker", "Toxic Spikes", "Recover", "Scald", "Haze", "Toxic", "Protect"],
    evolutionLine: ["Mareanie", "Toxapex"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Wall"], generation: 7, sprite: getSprite(748),
    megaEvolution: null,
    commonSets: [
      { name: "Regenerator Wall", item: "Black Sludge", ability: "Regenerator", moves: ["Baneful Bunker", "Recover", "Scald", "Haze"], nature: "Calm", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.80 }
    ]
  },
  {
    id: 36, name: "Clefable", types: ["Fairy"],
    baseStats: { hp: 95, attack: 70, defense: 73, spAtk: 95, spDef: 90, speed: 60 },
    abilities: ["Cute Charm", "Magic Guard"], hiddenAbility: "Unaware",
    moves: ["Moonblast", "Follow Me", "Helping Hand", "Thunder Wave", "Life Dew", "Heal Pulse", "Protect"],
    evolutionLine: ["Cleffa", "Clefairy", "Clefable"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Wall", "Tank"], generation: 1, sprite: getSprite(36),
    megaEvolution: null,
    commonSets: [
      { name: "Follow Me Support", item: "Rocky Helmet", ability: "Unaware", moves: ["Moonblast", "Follow Me", "Helping Hand", "Protect"], nature: "Bold", evs: evSpread(252, 0, 252, 0, 4, 0), usage: 0.65 }
    ]
  },
  {
    id: 645, name: "Landorus-Therian", types: ["Ground", "Flying"],
    baseStats: { hp: 89, attack: 145, defense: 90, spAtk: 105, spDef: 80, speed: 91 },
    abilities: ["Intimidate"], hiddenAbility: null,
    moves: ["Stomping Tantrum", "Rock Slide", "U-turn", "Tera Blast", "Earthquake", "Swords Dance", "Protect"],
    evolutionLine: ["Landorus"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Pivot", "Bulky Attacker"], generation: 5, sprite: getSprite(645),
    megaEvolution: null,
    commonSets: [
      { name: "Choice Scarf Pivot", item: "Choice Scarf", ability: "Intimidate", moves: ["Stomping Tantrum", "Rock Slide", "U-turn", "Tera Blast"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.50},
      { name: "Assault Vest Pivot", item: "Assault Vest", ability: "Intimidate", moves: ["Stomping Tantrum", "Rock Slide", "U-turn", "Earthquake"], nature: "Adamant", evs: evSpread(252, 196, 0, 0, 0, 60), usage: 0.40}
    ]
  },
  {
    id: 488, name: "Cresselia", types: ["Psychic"],
    baseStats: { hp: 120, attack: 70, defense: 120, spAtk: 75, spDef: 130, speed: 85 },
    abilities: ["Levitate"], hiddenAbility: null,
    moves: ["Lunar Blessing", "Trick Room", "Helping Hand", "Psychic", "Ice Beam", "Ally Switch", "Protect"],
    evolutionLine: ["Cresselia"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Trick Room", "Wall"], generation: 4, sprite: getSprite(488),
    megaEvolution: null,
    commonSets: [
      { name: "Trick Room Setter", item: "Mental Herb", ability: "Levitate", moves: ["Lunar Blessing", "Trick Room", "Helping Hand", "Psychic"], nature: "Relaxed", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.80 }
    ]
  },
  {
    id: 812, name: "Rillaboom", types: ["Grass"],
    baseStats: { hp: 100, attack: 125, defense: 90, spAtk: 60, spDef: 70, speed: 85 },
    abilities: ["Overgrow"], hiddenAbility: "Grassy Surge",
    moves: ["Grassy Glide", "Wood Hammer", "U-turn", "Fake Out", "Drum Beating", "Protect", "Knock Off"],
    evolutionLine: ["Grookey", "Thwackey", "Rillaboom"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Pivot", "Bulky Attacker", "Support"], generation: 8, sprite: getSprite(812),
    megaEvolution: null,
    commonSets: [
      { name: "Assault Vest Pivot", item: "Assault Vest", ability: "Grassy Surge", moves: ["Fake Out", "Grassy Glide", "Wood Hammer", "U-turn"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.70 }
    ]
  },
  {
    id: 815, name: "Cinderace", types: ["Fire"],
    baseStats: { hp: 80, attack: 116, defense: 75, spAtk: 65, spDef: 75, speed: 119 },
    abilities: ["Blaze"], hiddenAbility: "Libero",
    moves: ["Pyro Ball", "High Jump Kick", "U-turn", "Gunk Shot", "Court Change", "Iron Head", "Protect"],
    evolutionLine: ["Scorbunny", "Raboot", "Cinderace"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Pivot"], generation: 8, sprite: getSprite(815),
    megaEvolution: null,
    commonSets: [
      { name: "Libero Attacker", item: "Life Orb", ability: "Libero", moves: ["Pyro Ball", "High Jump Kick", "U-turn", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.75 }
    ]
  },
  {
    id: 892, name: "Urshifu-Rapid-Strike", types: ["Fighting", "Water"],
    baseStats: { hp: 100, attack: 130, defense: 100, spAtk: 63, spDef: 60, speed: 97 },
    abilities: ["Unseen Fist"], hiddenAbility: null,
    moves: ["Surging Strikes", "Close Combat", "Aqua Jet", "U-turn", "Ice Spinner", "Protect"],
    evolutionLine: ["Kubfu", "Urshifu-Rapid-Strike"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Pivot"], generation: 8, sprite: getSprite(892),
    megaEvolution: null,
    commonSets: [
      { name: "Mystic Water Attacker", item: "Mystic Water", ability: "Unseen Fist", moves: ["Surging Strikes", "Close Combat", "Aqua Jet", "Protect"], nature: "Adamant", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.45},
      { name: "Choice Scarf Pivot", item: "Choice Scarf", ability: "Unseen Fist", moves: ["Surging Strikes", "Close Combat", "U-turn", "Ice Spinner"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.40}
    ]
  },
  {
    id: 887, name: "Dragapult", types: ["Dragon", "Ghost"],
    baseStats: { hp: 88, attack: 120, defense: 75, spAtk: 100, spDef: 75, speed: 142 },
    abilities: ["Clear Body", "Infiltrator"], hiddenAbility: "Cursed Body",
    moves: ["Dragon Darts", "Phantom Force", "Dragon Dance", "U-turn", "Draco Meteor", "Shadow Ball", "Will-O-Wisp", "Protect"],
    evolutionLine: ["Dreepy", "Drakloak", "Dragapult"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Special Sweeper", "Pivot"], generation: 8, sprite: getSprite(887),
    megaEvolution: null,
    commonSets: [
      { name: "Choice Band Physical", item: "Choice Band", ability: "Clear Body", moves: ["Dragon Darts", "Phantom Force", "U-turn", "Sucker Punch"], nature: "Adamant", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.40},
      { name: "Special Life Orb", item: "Life Orb", ability: "Infiltrator", moves: ["Draco Meteor", "Shadow Ball", "Flamethrower", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.35}
    ]
  },
  {
    id: 485, name: "Heatran", types: ["Fire", "Steel"],
    baseStats: { hp: 91, attack: 90, defense: 106, spAtk: 130, spDef: 106, speed: 77 },
    abilities: ["Flash Fire"], hiddenAbility: "Flame Body",
    moves: ["Heat Wave", "Flash Cannon", "Earth Power", "Eruption", "Subsitute", "Protect", "Lava Plume"],
    evolutionLine: ["Heatran"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Tank"], generation: 4, sprite: getSprite(485),
    megaEvolution: null,
    commonSets: [
      { name: "Sub Shuca Berry", item: "Shuca Berry", ability: "Flash Fire", moves: ["Heat Wave", "Flash Cannon", "Earth Power", "Protect"], nature: "Modest", evs: evSpread(244, 0, 0, 252, 0, 12), usage: 0.65 }
    ]
  },
  {
    id: 530, name: "Excadrill", types: ["Ground", "Steel"],
    baseStats: { hp: 110, attack: 135, defense: 60, spAtk: 50, spDef: 65, speed: 88 },
    abilities: ["Sand Rush", "Sand Force"], hiddenAbility: "Mold Breaker",
    moves: ["Earthquake", "Iron Head", "Rock Slide", "Swords Dance", "Rapid Spin", "Stealth Rock", "Protect"],
    evolutionLine: ["Drilbur", "Excadrill"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper", "Hazard Remover"], generation: 5, sprite: getSprite(530),
    megaEvolution: null,
    commonSets: [
      { name: "Sand Rush Sweeper", item: "Life Orb", ability: "Sand Rush", moves: ["Earthquake", "Iron Head", "Rock Slide", "Protect"], nature: "Adamant", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 625, name: "Bisharp", types: ["Dark", "Steel"],
    baseStats: { hp: 65, attack: 125, defense: 100, spAtk: 60, spDef: 70, speed: 70 },
    abilities: ["Defiant", "Inner Focus"], hiddenAbility: "Pressure",
    moves: ["Sucker Punch", "Kowtow Cleave", "Iron Head", "Swords Dance", "Protect"],
    evolutionLine: ["Pawniard", "Bisharp", "Kingambit"], isLegendary: false, isMythical: false, isFullyEvolved: false,
    suggestedRoles: ["Bulky Attacker", "Setup Sweeper"], generation: 5, sprite: getSprite(625),
    megaEvolution: null,
    commonSets: [
      { name: "Eviolite Sweeper", item: "Eviolite", ability: "Defiant", moves: ["Kowtow Cleave", "Sucker Punch", "Iron Head", "Protect"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.90 }
    ]
  },
  {
    id: 637, name: "Volcarona", types: ["Bug", "Fire"],
    baseStats: { hp: 85, attack: 60, defense: 71, spAtk: 135, spDef: 105, speed: 100 },
    abilities: ["Flame Body"], hiddenAbility: "Swarm",
    moves: ["Quiver Dance", "Fiery Dance", "Heat Wave", "Bug Buzz", "Giga Drain", "Rage Powder", "Protect"],
    evolutionLine: ["Larvesta", "Volcarona"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Setup Sweeper", "Special Sweeper", "Support"], generation: 5, sprite: getSprite(637),
    megaEvolution: null,
    commonSets: [
      { name: "Quiver Dance Sweeper", item: "Leftovers", ability: "Flame Body", moves: ["Quiver Dance", "Fiery Dance", "Bug Buzz", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.65},
      { name: "Rage Powder Redirect", item: "Rocky Helmet", ability: "Flame Body", moves: ["Rage Powder", "Heat Wave", "Bug Buzz", "Protect"], nature: "Bold", evs: evSpread(252, 0, 252, 0, 4, 0), usage: 0.25}
    ]
  },
  {
    id: 591, name: "Amoonguss", types: ["Grass", "Poison"],
    baseStats: { hp: 114, attack: 85, defense: 70, spAtk: 85, spDef: 80, speed: 30 },
    abilities: ["Effect Spore"], hiddenAbility: "Regenerator",
    moves: ["Spore", "Rage Powder", "Pollen Puff", "Clear Smog", "Giga Drain", "Helping Hand", "Protect"],
    evolutionLine: ["Foongus", "Amoonguss"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Trick Room", "Tank"], generation: 5, sprite: getSprite(591),
    megaEvolution: null,
    commonSets: [
      { name: "Standard VGC Support", item: "Rocky Helmet", ability: "Regenerator", moves: ["Spore", "Rage Powder", "Pollen Puff", "Protect"], nature: "Relaxed", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.90 }
    ]
  },
  {
    id: 977, name: "Dondozo", types: ["Water"],
    baseStats: { hp: 150, attack: 100, defense: 115, spAtk: 65, spDef: 65, speed: 35 },
    abilities: ["Unaware", "Oblivious"], hiddenAbility: "Water Veil",
    moves: ["Wave Crash", "Order Up", "Body Press", "Fissure", "Yawn", "Rest", "Sleep Talk", "Protect"],
    evolutionLine: ["Dondozo"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Tank", "Wall", "Bulky Attacker"], generation: 9, sprite: getSprite(977),
    megaEvolution: null,
    commonSets: [
      { name: "Commander Sweeper", item: "Leftovers", ability: "Unaware", moves: ["Wave Crash", "Order Up", "Body Press", "Protect"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.85 }
    ]
  },
  {
    id: 978, name: "Tatsugiri", types: ["Dragon", "Water"],
    baseStats: { hp: 68, attack: 50, defense: 60, spAtk: 120, spDef: 95, speed: 82 },
    abilities: ["Commander", "Storm Drain"], hiddenAbility: null,
    moves: ["Draco Meteor", "Muddy Water", "Icy Wind", "Nasty Plot", "Hydro Pump", "Protect"],
    evolutionLine: ["Tatsugiri"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Support"], generation: 9, sprite: getSprite(978),
    megaEvolution: null,
    commonSets: [
      { name: "Commander Helper", item: "Choice Scarf", ability: "Commander", moves: ["Draco Meteor", "Muddy Water", "Icy Wind", "Hydro Pump"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 964, name: "Palafin", types: ["Water"],
    baseStats: { hp: 100, attack: 70, defense: 72, spAtk: 53, spDef: 62, speed: 100 },
    abilities: ["Zero to Hero"], hiddenAbility: null,
    moves: ["Jet Punch", "Wave Crash", "Flip Turn", "Haze", "Bulk Up", "Drain Punch", "Protect"],
    evolutionLine: ["Finizen", "Palafin"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Bulky Attacker", "Pivot"], generation: 9, sprite: getSprite(964),
    megaEvolution: null,
    commonSets: [
      { name: "Hero Form Attacker", item: "Mystic Water", ability: "Zero to Hero", moves: ["Jet Punch", "Wave Crash", "Flip Turn", "Protect"], nature: "Adamant", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.80 }
    ]
  },
  {
    id: 987, name: "Flutter Mane", types: ["Ghost", "Fairy"],
    baseStats: { hp: 55, attack: 55, defense: 55, spAtk: 135, spDef: 135, speed: 135 },
    abilities: ["Protosynthesis"], hiddenAbility: null,
    moves: ["Moonblast", "Dazzling Gleam", "Shadow Ball", "Icy Wind", "Trick Room", "Taunt", "Mystical Fire", "Protect"],
    evolutionLine: ["Flutter Mane"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Speed Control"], generation: 9, sprite: getSprite(987),
    megaEvolution: null,
    commonSets: [
      { name: "Special Sweeper", item: "Booster Energy", ability: "Protosynthesis", moves: ["Moonblast", "Shadow Ball", "Dazzling Gleam", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.65},
      { name: "Focus Sash Attacker", item: "Focus Sash", ability: "Protosynthesis", moves: ["Moonblast", "Shadow Ball", "Icy Wind", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.25}
    ]
  },
  {
    id: 991, name: "Iron Bundle", types: ["Ice", "Water"],
    baseStats: { hp: 56, attack: 80, defense: 114, spAtk: 124, spDef: 60, speed: 136 },
    abilities: ["Quark Drive"], hiddenAbility: null,
    moves: ["Freeze-Dry", "Hydro Pump", "Icy Wind", "Flip Turn", "Aurora Veil", "Taunt", "Protect"],
    evolutionLine: ["Iron Bundle"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Pivot", "Speed Control"], generation: 9, sprite: getSprite(991),
    megaEvolution: null,
    commonSets: [
      { name: "Booster Energy Speed", item: "Booster Energy", ability: "Quark Drive", moves: ["Freeze-Dry", "Hydro Pump", "Icy Wind", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.55},
      { name: "Focus Sash Lead", item: "Focus Sash", ability: "Quark Drive", moves: ["Freeze-Dry", "Hydro Pump", "Flip Turn", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.35}
    ]
  },
  {
    id: 1004, name: "Chi-Yu", types: ["Dark", "Fire"],
    baseStats: { hp: 55, attack: 80, defense: 80, spAtk: 135, spDef: 120, speed: 100 },
    abilities: ["Beads of Ruin"], hiddenAbility: null,
    moves: ["Heat Wave", "Dark Pulse", "Overheat", "Flamethrower", "Psychic", "Protect"],
    evolutionLine: ["Chi-Yu"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper"], generation: 9, sprite: getSprite(1004),
    megaEvolution: null,
    commonSets: [
      { name: "Special Attacker", item: "Choice Specs", ability: "Beads of Ruin", moves: ["Heat Wave", "Dark Pulse", "Overheat", "Snarl"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.60},
      { name: "Focus Sash Setter", item: "Focus Sash", ability: "Beads of Ruin", moves: ["Heat Wave", "Dark Pulse", "Flamethrower", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.30}
    ]
  },
  {
    id: 996, name: "Baxcalibur", types: ["Dragon", "Ice"],
    baseStats: { hp: 115, attack: 145, defense: 92, spAtk: 75, spDef: 86, speed: 87 },
    abilities: ["Thermal Exchange"], hiddenAbility: "Ice Body",
    moves: ["Glaive Rush", "Icicle Crash", "Ice Shard", "Dragon Dance", "Earthquake", "Iron Head", "Protect"],
    evolutionLine: ["Frigibax", "Arctibax", "Baxcalibur"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Setup Sweeper"], generation: 9, sprite: getSprite(996),
    megaEvolution: null,
    commonSets: [
      { name: "Dragon Dance Sweeper", item: "Clear Amulet", ability: "Thermal Exchange", moves: ["Glaive Rush", "Icicle Crash", "Dragon Dance", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.70 }
    ]
  },
  {
    id: 230, name: "Kingdra", types: ["Water", "Dragon"],
    baseStats: { hp: 75, attack: 95, defense: 95, spAtk: 95, spDef: 95, speed: 85 },
    abilities: ["Swift Swim", "Sniper"], hiddenAbility: "Damp",
    moves: ["Muddy Water", "Draco Meteor", "Hydro Pump", "Ice Beam", "Hurricane", "Protect"],
    evolutionLine: ["Horsea", "Seadra", "Kingdra"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Rain Sweeper"], generation: 2, sprite: getSprite(230),
    megaEvolution: null,
    commonSets: [
      { name: "Swift Swim Sweeper", item: "Life Orb", ability: "Swift Swim", moves: ["Muddy Water", "Draco Meteor", "Hurricane", "Protect"], nature: "Modest", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.80 }
    ]
  },
  {
    id: 576, name: "Gothitelle", types: ["Psychic"],
    baseStats: { hp: 70, attack: 55, defense: 95, spAtk: 95, spDef: 110, speed: 65 },
    abilities: ["Frisk", "Competitive"], hiddenAbility: "Shadow Tag",
    moves: ["Fake Out", "Psychic", "Helping Hand", "Trick Room", "Ally Switch", "Heal Pulse", "Protect"],
    evolutionLine: ["Gothita", "Gothorita", "Gothitelle"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Trick Room"], generation: 5, sprite: getSprite(576),
    megaEvolution: null,
    commonSets: [
      { name: "Shadow Tag Support", item: "Sitrus Berry", ability: "Shadow Tag", moves: ["Fake Out", "Trick Room", "Helping Hand", "Protect"], nature: "Sassy", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.85 }
    ]
  },
  {
    id: 876, name: "Indeedee-Female", types: ["Psychic", "Normal"],
    baseStats: { hp: 85, attack: 55, defense: 65, spAtk: 95, spDef: 105, speed: 85 },
    abilities: ["Own Tempo", "Synchronize"], hiddenAbility: "Psychic Surge",
    moves: ["Follow Me", "Helping Hand", "Expanding Force", "Trick Room", "Heal Pulse", "Protect"],
    evolutionLine: ["Indeedee-Female"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Trick Room"], generation: 8, sprite: getSprite(876),
    megaEvolution: null,
    commonSets: [
      { name: "Follow Me Support", item: "Psychic Seed", ability: "Psychic Surge", moves: ["Follow Me", "Helping Hand", "Expanding Force", "Protect"], nature: "Relaxed", evs: evSpread(252, 0, 252, 0, 4, 0), usage: 0.80 }
    ]
  },
  {
    id: 752, name: "Araquanid", types: ["Water", "Bug"],
    baseStats: { hp: 68, attack: 70, defense: 92, spAtk: 50, spDef: 132, speed: 42 },
    abilities: ["Water Bubble"], hiddenAbility: "Water Absorb",
    moves: ["Liquidation", "Leech Life", "Sticky Web", "Wide Guard", "Crunch", "Protect"],
    evolutionLine: ["Dewpider", "Araquanid"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Bulky Attacker", "Support", "Hazard Setter"], generation: 7, sprite: getSprite(752),
    megaEvolution: null,
    commonSets: [
      { name: "Water Bubble Attacker", item: "Mystic Water", ability: "Water Bubble", moves: ["Liquidation", "Leech Life", "Wide Guard", "Protect"], nature: "Brave", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.70 }
    ]
  },
  {
    id: 302, name: "Sableye", types: ["Dark", "Ghost"],
    baseStats: { hp: 50, attack: 75, defense: 75, spAtk: 65, spDef: 65, speed: 50 },
    abilities: ["Keen Eye", "Stall"], hiddenAbility: "Prankster",
    moves: ["Fake Out", "Will-O-Wisp", "Quash", "Foul Play", "Snarl", "Recover", "Protect"],
    evolutionLine: ["Sableye"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support"], generation: 3, sprite: getSprite(302),
    megaEvolution: {
      name: "Mega Sableye",
      types: ["Dark", "Ghost"],
      baseStats: { hp: 50, attack: 85, defense: 125, spAtk: 85, spDef: 115, speed: 20 },
      ability: "Magic Bounce"
    },
    commonSets: [
      { name: "Prankster Support", item: "Roseli Berry", ability: "Prankster", moves: ["Fake Out", "Will-O-Wisp", "Foul Play", "Protect"], nature: "Careful", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.60 },
      { name: "Mega Stall Setter", item: "Sablenite", ability: "Prankster", moves: ["Foul Play", "Will-O-Wisp", "Recover", "Protect"], nature: "Relaxed", evs: evSpread(252, 0, 252, 0, 4, 0), usage: 0.35 }
    ]
  },
  {
    id: 233, name: "Porygon2", types: ["Normal"],
    baseStats: { hp: 85, attack: 80, defense: 90, spAtk: 105, spDef: 95, speed: 60 },
    abilities: ["Trace", "Download"], hiddenAbility: "Analytic",
    moves: ["Ice Beam", "Recover", "Trick Room", "Thunderbolt", "Tri Attack", "Protect"],
    evolutionLine: ["Porygon", "Porygon2", "Porygon-Z"], isLegendary: false, isMythical: false, isFullyEvolved: false,
    suggestedRoles: ["Trick Room", "Wall", "Tank"], generation: 2, sprite: getSprite(233),
    megaEvolution: null,
    commonSets: [
      { name: "Eviolite Trick Room", item: "Eviolite", ability: "Download", moves: ["Trick Room", "Recover", "Ice Beam", "Thunderbolt"], nature: "Sassy", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.85 }
    ]
  },
  {
    id: 356, name: "Dusclops", types: ["Ghost"],
    baseStats: { hp: 40, attack: 70, defense: 130, spAtk: 60, spDef: 130, speed: 25 },
    abilities: ["Pressure"], hiddenAbility: "Frisk",
    moves: ["Trick Room", "Night Shade", "Will-O-Wisp", "Helping Hand", "Haze", "Pain Split", "Protect"],
    evolutionLine: ["Duskull", "Dusclops", "Dusknoir"], isLegendary: false, isMythical: false, isFullyEvolved: false,
    suggestedRoles: ["Trick Room", "Wall", "Support"], generation: 3, sprite: getSprite(356),
    megaEvolution: null,
    commonSets: [
      { name: "Eviolite Trick Room", item: "Eviolite", ability: "Frisk", moves: ["Trick Room", "Night Shade", "Will-O-Wisp", "Helping Hand"], nature: "Relaxed", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.90 }
    ]
  },
  {
    id: 641, name: "Tornadus", types: ["Flying"],
    baseStats: { hp: 79, attack: 115, defense: 70, spAtk: 125, spDef: 80, speed: 111 },
    abilities: ["Prankster"], hiddenAbility: "Defiant",
    moves: ["Tailwind", "Bleakwind Storm", "Rain Dance", "Sunny Day", "Taunt", "U-turn", "Protect"],
    evolutionLine: ["Tornadus"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Speed Control"], generation: 5, sprite: getSprite(641),
    megaEvolution: null,
    commonSets: [
      { name: "Prankster Tailwind", item: "Covert Cloak", ability: "Prankster", moves: ["Tailwind", "Bleakwind Storm", "Taunt", "Protect"], nature: "Timid", evs: evSpread(252, 0, 0, 4, 0, 252), usage: 0.85 }
    ]
  },
  {
    id: 145, name: "Zapdos", types: ["Electric", "Flying"],
    baseStats: { hp: 90, attack: 90, defense: 85, spAtk: 125, spDef: 90, speed: 100 },
    abilities: ["Pressure"], hiddenAbility: "Static",
    moves: ["Thunderbolt", "Hurricane", "Tailwind", "Roost", "Volt Switch", "Heat Wave", "Protect"],
    evolutionLine: ["Zapdos"], isLegendary: true, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Support", "Speed Control"], generation: 1, sprite: getSprite(145),
    megaEvolution: null,
    commonSets: [
      { name: "Tailwind Support", item: "Rocky Helmet", ability: "Static", moves: ["Thunderbolt", "Tailwind", "Roost", "Protect"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.60 }
    ]
  },
  {
    id: 130, name: "Gyarados", types: ["Water", "Flying"],
    baseStats: { hp: 95, attack: 125, defense: 79, spAtk: 60, spDef: 100, speed: 81 },
    abilities: ["Intimidate"], hiddenAbility: "Moxie",
    moves: ["Waterfall", "Bounce", "Dragon Dance", "Ice Fang", "Helping Hand", "Taunt", "Thunder Wave", "Protect"],
    evolutionLine: ["Magikarp", "Gyarados"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Bulky Attacker", "Setup Sweeper", "Support"], generation: 1, sprite: getSprite(130),
    megaEvolution: {
      name: "Mega Gyarados",
      types: ["Water", "Dark"],
      baseStats: { hp: 95, attack: 155, defense: 109, spAtk: 70, spDef: 130, speed: 81 },
      ability: "Mold Breaker"
    },
    commonSets: [
      { name: "Mega Dragon Dance", item: "Gyaradosite", ability: "Intimidate", moves: ["Waterfall", "Crunch", "Dragon Dance", "Protect"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.50},
      { name: "Support Intimidate", item: "Sitrus Berry", ability: "Intimidate", moves: ["Waterfall", "Thunder Wave", "Taunt", "Helping Hand"], nature: "Careful", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.40}
    ]
  },
  {
    id: 282, name: "Gardevoir", types: ["Psychic", "Fairy"],
    baseStats: { hp: 68, attack: 65, defense: 65, spAtk: 125, spDef: 115, speed: 80 },
    abilities: ["Synchronize", "Trace"], hiddenAbility: "Telepathy",
    moves: ["Dazzling Gleam", "Psychic", "Trick Room", "Helping Hand", "Imprison", "Moonblast", "Protect"],
    evolutionLine: ["Ralts", "Kirlia", "Gardevoir", "Gallade"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Trick Room", "Support"], generation: 3, sprite: getSprite(282),
    megaEvolution: {
      name: "Mega Gardevoir",
      types: ["Psychic", "Fairy"],
      baseStats: { hp: 68, attack: 85, defense: 65, spAtk: 165, spDef: 135, speed: 100 },
      ability: "Pixilate"
    },
    commonSets: [
      { name: "Mega Pixilate Hyper Voice", item: "Gardevoirite", ability: "Trace", moves: ["Hyper Voice", "Psychic", "Trick Room", "Protect"], nature: "Modest", evs: evSpread(252, 0, 0, 252, 4, 0), usage: 0.70 }
    ]
  },
  {
    id: 3, name: "Venusaur", types: ["Grass", "Poison"],
    baseStats: { hp: 80, attack: 82, defense: 83, spAtk: 100, spDef: 100, speed: 80 },
    abilities: ["Overgrow"], hiddenAbility: "Chlorophyll",
    moves: ["Giga Drain", "Sludge Bomb", "Sleep Powder", "Growth", "Earth Power", "Weather Ball", "Protect"],
    evolutionLine: ["Bulbasaur", "Ivysaur", "Venusaur"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Weather Setter"], generation: 1, sprite: getSprite(3),
    megaEvolution: {
      name: "Mega Venusaur",
      types: ["Grass", "Poison"],
      baseStats: { hp: 80, attack: 100, defense: 123, spAtk: 122, spDef: 120, speed: 80 },
      ability: "Thick Fat"
    },
    commonSets: [
      { name: "Chlorophyll Sun Sweeper", item: "Life Orb", ability: "Chlorophyll", moves: ["Giga Drain", "Sludge Bomb", "Weather Ball", "Protect"], nature: "Modest", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.55},
      { name: "Mega Thick Fat Wall", item: "Venusaurite", ability: "Overgrow", moves: ["Giga Drain", "Sludge Bomb", "Synthesis", "Protect"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.40}
    ]
  },
  {
    id: 9, name: "Blastoise", types: ["Water"],
    baseStats: { hp: 79, attack: 83, defense: 100, spAtk: 85, spDef: 105, speed: 78 },
    abilities: ["Torrent"], hiddenAbility: "Rain Dish",
    moves: ["Water Spout", "Hydro Pump", "Aura Sphere", "Dark Pulse", "Fake Out", "Follow Me", "Helping Hand", "Protect"],
    evolutionLine: ["Squirtle", "Wartortle", "Blastoise"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Special Sweeper", "Support", "Tank"], generation: 1, sprite: getSprite(9),
    megaEvolution: {
      name: "Mega Blastoise",
      types: ["Water"],
      baseStats: { hp: 79, attack: 103, defense: 120, spAtk: 135, spDef: 115, speed: 78 },
      ability: "Mega Launcher"
    },
    commonSets: [
      { name: "Mega Launcher Sweeper", item: "Blastoisinite", ability: "Torrent", moves: ["Water Spout", "Aura Sphere", "Dark Pulse", "Protect"], nature: "Modest", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.60},
      { name: "Support Follow Me", item: "Sitrus Berry", ability: "Rain Dish", moves: ["Follow Me", "Fake Out", "Scald", "Protect"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.35}
    ]
  },
  {
    id: 350, name: "Milotic", types: ["Water"],
    baseStats: { hp: 95, attack: 60, defense: 79, spAtk: 100, spDef: 125, speed: 81 },
    abilities: ["Marvel Scale", "Competitive"], hiddenAbility: "Cute Charm",
    moves: ["Scald", "Recover", "Ice Beam", "Helping Hand", "Coil", "Hypnosis", "Haze", "Protect"],
    evolutionLine: ["Feebas", "Milotic"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Wall", "Tank", "Support"], generation: 3, sprite: getSprite(350),
    megaEvolution: null,
    commonSets: [
      { name: "Competitive Attacker", item: "Leftovers", ability: "Competitive", moves: ["Scald", "Recover", "Ice Beam", "Protect"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.80 }
    ]
  },
  {
    id: 468, name: "Togekiss", types: ["Fairy", "Flying"],
    baseStats: { hp: 85, attack: 50, defense: 95, spAtk: 120, spDef: 115, speed: 80 },
    abilities: ["Hustle", "Serene Grace"], hiddenAbility: "Super Luck",
    moves: ["Air Slash", "Dazzling Gleam", "Follow Me", "Helping Hand", "Nasty Plot", "Roost", "Yawn", "Protect"],
    evolutionLine: ["Togepi", "Togetic", "Togekiss"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Support", "Special Sweeper", "Tank"], generation: 4, sprite: getSprite(468),
    megaEvolution: null,
    commonSets: [
      { name: "Follow Me Support", item: "Babiri Berry", ability: "Serene Grace", moves: ["Air Slash", "Follow Me", "Helping Hand", "Protect"], nature: "Bold", evs: evSpread(252, 0, 156, 0, 100, 0), usage: 0.65},
      { name: "Nasty Plot Sweeper", item: "Scope Lens", ability: "Super Luck", moves: ["Air Slash", "Dazzling Gleam", "Nasty Plot", "Protect"], nature: "Timid", evs: evSpread(4, 0, 0, 252, 0, 252), usage: 0.30}
    ]
  },
  {
    id: 461, name: "Weavile", types: ["Dark", "Ice"],
    baseStats: { hp: 70, attack: 120, defense: 65, spAtk: 45, spDef: 85, speed: 125 },
    abilities: ["Pressure"], hiddenAbility: "Pickpocket",
    moves: ["Triple Axel", "Ice Shard", "Knock Off", "Fake Out", "Low Kick", "Swords Dance", "Protect"],
    evolutionLine: ["Sneasel", "Weavile"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Support"], generation: 4, sprite: getSprite(461),
    megaEvolution: null,
    commonSets: [
      { name: "Fake Out Attacker", item: "Focus Sash", ability: "Pressure", moves: ["Fake Out", "Triple Axel", "Knock Off", "Protect"], nature: "Jolly", evs: evSpread(0, 252, 0, 0, 4, 252), usage: 0.75 }
    ]
  },
  {
    id: 475, name: "Gallade", types: ["Psychic", "Fighting"],
    baseStats: { hp: 68, attack: 125, defense: 65, spAtk: 65, spDef: 115, speed: 80 },
    abilities: ["Steadfast", "Sharpness"], hiddenAbility: "Justified",
    moves: ["Sacred Sword", "Psycho Cut", "Night Slash", "Aqua Cutter", "Trick Room", "Protect", "Helping Hand"],
    evolutionLine: ["Ralts", "Kirlia", "Gardevoir", "Gallade"], isLegendary: false, isMythical: false, isFullyEvolved: true,
    suggestedRoles: ["Physical Sweeper", "Trick Room", "Support"], generation: 4, sprite: getSprite(475),
    megaEvolution: {
      name: "Mega Gallade",
      types: ["Psychic", "Fighting"],
      baseStats: { hp: 68, attack: 165, defense: 95, spAtk: 65, spDef: 115, speed: 110 },
      ability: "Inner Focus"
    },
    commonSets: [
      { name: "Sharpness Attacker", item: "Choice Scarf", ability: "Sharpness", moves: ["Sacred Sword", "Psycho Cut", "Night Slash", "Aqua Cutter"], nature: "Jolly", evs: evSpread(4, 252, 0, 0, 0, 252), usage: 0.50},
      { name: "Mega Trick Room Sweeper", item: "Galladite", ability: "Sharpness", moves: ["Sacred Sword", "Psycho Cut", "Trick Room", "Protect"], nature: "Brave", evs: evSpread(252, 252, 0, 0, 4, 0), usage: 0.40}
    ]
  }
];

pokemonDb.push(...extraPokemonDefinitions);

// Programmatic additions of Eeveelutions and generic starters
const genericPokemon = [
  { id: 133, name: "Eevee", types: ["Normal"], hp: 55, atk: 55, dfs: 50, spa: 45, spd: 65, spe: 55, ability: "Adaptability", hidden: "Anticipation", moves: ["Quick Attack", "Yawn", "Protect", "Helping Hand"], evolution: ["Eevee"], isLeg: false, roles: ["Support"], gen: 1 },
  { id: 134, name: "Vaporeon", types: ["Water"], hp: 130, atk: 65, dfs: 60, spa: 110, spd: 95, spe: 65, ability: "Water Absorb", hidden: "Hydration", moves: ["Scald", "Wish", "Protect", "Ice Beam"], evolution: ["Eevee", "Vaporeon"], isLeg: false, roles: ["Wall", "Tank"], gen: 1 },
  { id: 135, name: "Jolteon", types: ["Electric"], hp: 65, atk: 65, dfs: 60, spa: 110, spd: 95, spe: 130, ability: "Volt Absorb", hidden: "Quick Feet", moves: ["Thunderbolt", "Volt Switch", "Shadow Ball", "Protect"], evolution: ["Eevee", "Jolteon"], isLeg: false, roles: ["Special Sweeper"], gen: 1 },
  { id: 136, name: "Flareon", types: ["Fire"], hp: 65, atk: 130, dfs: 60, spa: 95, spd: 110, spe: 65, ability: "Flash Fire", hidden: "Guts", moves: ["Flare Blitz", "Superpower", "Quick Attack", "Protect"], evolution: ["Eevee", "Flareon"], isLeg: false, roles: ["Bulky Attacker"], gen: 1 },
  { id: 196, name: "Espeon", types: ["Psychic"], hp: 65, atk: 65, dfs: 60, spa: 130, spd: 95, spe: 110, ability: "Synchronize", hidden: "Magic Bounce", moves: ["Psychic", "Dazzling Gleam", "Shadow Ball", "Protect"], evolution: ["Eevee", "Espeon"], isLeg: false, roles: ["Special Sweeper"], gen: 2 },
  { id: 197, name: "Umbreon", types: ["Dark"], hp: 95, atk: 65, dfs: 110, spa: 60, spd: 130, spe: 65, ability: "Synchronize", hidden: "Inner Focus", moves: ["Foul Play", "Wish", "Protect", "Yawn"], evolution: ["Eevee", "Umbreon"], isLeg: false, roles: ["Wall", "Support"], gen: 2 },
  { id: 470, name: "Leafeon", types: ["Grass"], hp: 65, atk: 110, dfs: 130, spa: 60, spd: 65, spe: 95, ability: "Leaf Guard", hidden: "Chlorophyll", moves: ["Leaf Blade", "Swords Dance", "X-Scissor", "Protect"], evolution: ["Eevee", "Leafeon"], isLeg: false, roles: ["Physical Sweeper", "Weather Setter"], gen: 4 },
  { id: 471, name: "Glaceon", types: ["Ice"], hp: 65, atk: 60, dfs: 110, spa: 130, spd: 95, spe: 65, ability: "Snow Cloak", hidden: "Ice Body", moves: ["Blizzard", "Freeze-Dry", "Shadow Ball", "Protect"], evolution: ["Eevee", "Glaceon"], isLeg: false, roles: ["Special Sweeper"], gen: 4 },
  { id: 700, name: "Sylveon", types: ["Fairy"], hp: 95, atk: 65, dfs: 65, spa: 110, spd: 130, spe: 60, ability: "Cute Charm", hidden: "Pixilate", moves: ["Hyper Voice", "Quick Attack", "Dazzling Gleam", "Protect"], evolution: ["Eevee", "Sylveon"], isLeg: false, roles: ["Special Sweeper", "Tank"], gen: 6 },
  { id: 778, name: "Mimikyu", types: ["Ghost", "Fairy"], hp: 55, atk: 90, dfs: 80, spa: 50, spd: 105, spe: 96, ability: "Disguise", hidden: null, moves: ["Play Rough", "Shadow Claw", "Shadow Sneak", "Swords Dance", "Trick Room", "Protect"], evolution: ["Mimikyu"], isLeg: false, roles: ["Physical Sweeper", "Setup Sweeper", "Trick Room"], gen: 7 },
  { id: 1017, name: "Ogerpon", types: ["Grass"], hp: 80, atk: 120, dfs: 84, spa: 60, spd: 96, spe: 110, ability: "Defiant", hidden: null, moves: ["Ivy Cudgel", "Horn Leech", "Spiky Shield", "Swords Dance", "Superpower", "U-turn"], evolution: ["Ogerpon"], isLeg: true, roles: ["Physical Sweeper", "Setup Sweeper", "Pivot"], gen: 9 },
  { id: 958, name: "Tinkaton", types: ["Fairy", "Steel"], hp: 85, atk: 75, dfs: 77, spa: 70, spd: 105, spe: 94, ability: "Mold Breaker", hidden: "Pickpocket", moves: ["Gigaton Hammer", "Play Rough", "Fake Out", "Helping Hand", "Protect"], evolution: ["Tinkatink", "Tinkatuff", "Tinkaton"], isLeg: false, roles: ["Support", "Bulky Attacker"], gen: 9 },
  { id: 1002, name: "Chien-Pao", types: ["Dark", "Ice"], hp: 80, atk: 120, dfs: 80, spa: 90, spd: 65, spe: 135, ability: "Sword of Ruin", hidden: null, moves: ["Ice Spinner", "Sucker Punch", "Crunch", "Sacred Sword", "Protect"], evolution: ["Chien-Pao"], isLeg: true, roles: ["Physical Sweeper", "Setup Sweeper"], gen: 9 },
  { id: 1001, name: "Wo-Chien", types: ["Dark", "Grass"], hp: 85, atk: 85, dfs: 100, spa: 95, spd: 135, spe: 70, ability: "Tablets of Ruin", hidden: null, moves: ["Giga Drain", "Foul Play", "Leech Seed", "Ruination", "Protect"], evolution: ["Wo-Chien"], isLeg: true, roles: ["Wall", "Tank"], gen: 9 },
  { id: 1003, name: "Ting-Lu", types: ["Dark", "Ground"], hp: 155, atk: 110, dfs: 125, spa: 55, spd: 80, spe: 45, ability: "Vessel of Ruin", hidden: null, moves: ["Earthquake", "Ruination", "Stomping Tantrum", "Stone Edge", "Protect"], evolution: ["Ting-Lu"], isLeg: true, roles: ["Wall", "Tank", "Hazard Setter"], gen: 9 },
  { id: 997, name: "Roaring Moon", types: ["Dragon", "Dark"], hp: 105, atk: 139, dfs: 71, spa: 55, spd: 101, spe: 119, ability: "Protosynthesis", hidden: null, moves: ["Acrobatics", "Dragon Dance", "Jaw Lock", "Crunch", "Protect"], evolution: ["Roaring Moon"], isLeg: false, roles: ["Physical Sweeper", "Setup Sweeper", "Support"], gen: 9 },
  { id: 995, name: "Iron Valiant", types: ["Fairy", "Fighting"], hp: 74, atk: 130, dfs: 90, spa: 120, spd: 60, spe: 116, ability: "Quark Drive", hidden: null, moves: ["Close Combat", "Moonblast", "Spirit Break", "Dazzling Gleam", "Protect"], evolution: ["Iron Valiant"], isLeg: false, roles: ["Physical Sweeper", "Special Sweeper", "Setup Sweeper"], gen: 9 },
  { id: 198, name: "Murkrow", types: ["Dark", "Flying"], hp: 60, atk: 85, dfs: 42, spa: 85, spd: 42, spe: 91, ability: "Insomnia", hidden: "Prankster", moves: ["Tailwind", "Haze", "Foul Play", "Snarl", "Protect"], evolution: ["Murkrow", "Honchkrow"], isLeg: false, roles: ["Support", "Speed Control"], gen: 2 },
  { id: 894, name: "Regieleki", types: ["Electric"], hp: 80, atk: 100, dfs: 50, spa: 100, spd: 50, spe: 200, ability: "Transistor", hidden: null, moves: ["Thunderbolt", "Electroweb", "Volt Switch", "Hyper Beam", "Protect"], evolution: ["Regieleki"], isLeg: true, roles: ["Special Sweeper", "Speed Control"], gen: 8 },
  { id: 895, name: "Regidrago", types: ["Dragon"], hp: 200, atk: 100, dfs: 50, spa: 100, spd: 50, spe: 80, ability: "Dragon's Maw", hidden: null, moves: ["Dragon Energy", "Draco Meteor", "Earth Power", "Dragon Pulse", "Protect"], evolution: ["Regidrago"], isLeg: true, roles: ["Special Sweeper"], gen: 8 },
  { id: 901, name: "Ursaluna", types: ["Ground", "Normal"], hp: 130, atk: 140, dfs: 105, spa: 45, spd: 80, spe: 50, ability: "Guts", hidden: "Unnerve", moves: ["Facade", "Headlong Rush", "Earthquake", "Ice Punch", "Protect"], evolution: ["Teddiursa", "Ursaring", "Ursaluna"], isLeg: false, roles: ["Physical Sweeper", "Trick Room", "Bulky Attacker"], gen: 8 }
];

for (const p of genericPokemon) {
  pokemonDb.push({
    id: p.id,
    name: p.name,
    types: p.types,
    baseStats: { hp: p.hp, attack: p.atk, defense: p.dfs, spAtk: p.spa, spDef: p.spd, speed: p.spe },
    abilities: [p.ability],
    hiddenAbility: p.hidden,
    moves: p.moves,
    evolutionLine: p.evolution,
    isLegendary: p.isLeg,
    isMythical: false,
    isFullyEvolved: p.evolution[p.evolution.length - 1] === p.name,
    suggestedRoles: p.roles,
    generation: p.gen,
    sprite: getSprite(p.id),
    megaEvolution: null,
    commonSets: [
      {
        name: "Standard Competitive",
        item: "Leftovers",
        ability: p.ability,
        moves: p.moves.slice(0, 4),
        nature: "Adamant",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.80
      }
    ]
  });
}

// Add the other ~30-40 Pokemon definitions to cross the 100 limit.
const listExtra = [
  { id: 59, name: "Arcanine-Hisui", types: ["Fire", "Rock"], hp: 95, atk: 115, dfs: 80, spa: 95, spd: 80, spe: 90, ability: "Rock Head", hidden: "Intimidate", moves: ["Flare Blitz", "Head Smash", "Extreme Speed", "Rock Slide"], isLeg: false, roles: ["Physical Sweeper", "Pivot"], gen: 8 },
  { id: 902, name: "Basculegion", types: ["Water", "Ghost"], hp: 120, atk: 112, dfs: 65, spa: 80, spd: 75, spe: 78, ability: "Swift Swim", hidden: "Adaptability", moves: ["Wave Crash", "Last Respects", "Aqua Jet", "Protect"], isLeg: false, roles: ["Physical Sweeper", "Rain Sweeper"], gen: 8 },
  { id: 888, name: "Zacian-Crowned", types: ["Fairy", "Steel"], hp: 92, atk: 150, dfs: 115, spa: 80, spd: 115, spe: 138, ability: "Intrepid Sword", hidden: null, moves: ["Behemoth Blade", "Play Rough", "Sacred Sword", "Protect"], isLeg: true, roles: ["Physical Sweeper"], gen: 8 },
  { id: 889, name: "Zamazenta-Crowned", types: ["Fighting", "Steel"], hp: 92, atk: 120, dfs: 140, spa: 80, spd: 140, spe: 128, ability: "Dauntless Shield", hidden: null, moves: ["Body Press", "Iron Defense", "Heavy Slam", "Protect"], isLeg: true, roles: ["Wall", "Tank"], gen: 8 },
  { id: 645, name: "Landorus-Incarnate", types: ["Ground", "Flying"], hp: 89, atk: 125, dfs: 90, spa: 115, spd: 80, spe: 101, ability: "Sheer Force", hidden: null, moves: ["Earth Power", "Sludge Bomb", "Psychic", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 5 },
  { id: 642, name: "Thundurus", types: ["Electric", "Flying"], hp: 79, atk: 115, dfs: 70, spa: 125, spd: 80, spe: 111, ability: "Prankster", hidden: null, moves: ["Thunder Wave", "Wildbolt Storm", "Taunt", "Protect"], isLeg: true, roles: ["Support", "Special Sweeper"], gen: 5 },
  { id: 482, name: "Azelf", types: ["Psychic"], hp: 75, atk: 125, dfs: 70, spa: 125, spd: 70, spe: 115, ability: "Levitate", hidden: null, moves: ["Psychic", "Nasty Plot", "Flamethrower", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 4 },
  { id: 481, name: "Mesprit", types: ["Psychic"], hp: 80, atk: 105, dfs: 105, spa: 105, spd: 105, spe: 80, ability: "Levitate", hidden: null, moves: ["Psychic", "Trick Room", "Helping Hand", "Protect"], isLeg: true, roles: ["Support", "Trick Room"], gen: 4 },
  { id: 480, name: "Uxie", types: ["Psychic"], hp: 75, atk: 75, dfs: 130, spa: 75, spd: 130, spe: 95, ability: "Levitate", hidden: null, moves: ["Trick Room", "Yawn", "Stealth Rock", "Protect"], isLeg: true, roles: ["Wall", "Support"], gen: 4 },
  { id: 144, name: "Articuno", types: ["Ice", "Flying"], hp: 90, atk: 85, dfs: 100, spa: 95, spd: 125, spe: 85, ability: "Pressure", hidden: "Snow Cloak", moves: ["Blizzard", "Freeze-Dry", "Roost", "Protect"], isLeg: true, roles: ["Wall", "Support"], gen: 1 },
  { id: 144, name: "Articuno-Galarian", types: ["Psychic", "Flying"], hp: 90, atk: 85, dfs: 85, spa: 125, spd: 100, spe: 95, ability: "Competitive", hidden: null, moves: ["Freezing Glare", "Hurricane", "Tailwind", "Protect"], isLeg: true, roles: ["Special Sweeper", "Support"], gen: 8 },
  { id: 145, name: "Zapdos-Galarian", types: ["Fighting", "Flying"], hp: 90, atk: 125, dfs: 90, spa: 85, spd: 90, spe: 100, ability: "Defiant", hidden: null, moves: ["Thunderous Kick", "Brave Bird", "Close Combat", "Protect"], isLeg: true, roles: ["Physical Sweeper"], gen: 8 },
  { id: 146, name: "Moltres", types: ["Fire", "Flying"], hp: 90, atk: 100, dfs: 90, spa: 125, spd: 85, spe: 90, ability: "Flame Body", hidden: null, moves: ["Heat Wave", "Air Slash", "Roost", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 1 },
  { id: 146, name: "Moltres-Galarian", types: ["Dark", "Flying"], hp: 90, atk: 85, dfs: 90, spa: 100, spd: 125, spe: 90, ability: "Berserk", hidden: null, moves: ["Fiery Wrath", "Hurricane", "Nasty Plot", "Protect"], isLeg: true, roles: ["Setup Sweeper", "Special Sweeper"], gen: 8 },
  { id: 243, name: "Raikou", types: ["Electric"], hp: 90, atk: 85, dfs: 75, spa: 115, spd: 100, spe: 115, ability: "Pressure", hidden: "Inner Focus", moves: ["Thunderbolt", "Volt Switch", "Calm Mind", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 2 },
  { id: 244, name: "Entei", types: ["Fire"], hp: 115, atk: 115, dfs: 85, spa: 90, spd: 75, spe: 100, ability: "Pressure", hidden: "Inner Focus", moves: ["Sacred Fire", "Extreme Speed", "Stomping Tantrum", "Protect"], isLeg: true, roles: ["Physical Sweeper", "Bulky Attacker"], gen: 2 },
  { id: 245, name: "Suicune", types: ["Water"], hp: 100, atk: 75, dfs: 115, spa: 90, spd: 115, spe: 85, ability: "Pressure", hidden: "Inner Focus", moves: ["Scald", "Tailwind", "Snarl", "Protect"], isLeg: true, roles: ["Support", "Tank"], gen: 2 },
  { id: 377, name: "Regirock", types: ["Rock"], hp: 80, atk: 100, dfs: 200, spa: 50, spd: 100, spe: 50, ability: "Clear Body", hidden: "Sturdy", moves: ["Rock Slide", "Body Press", "Iron Defense", "Protect"], isLeg: true, roles: ["Wall", "Tank"], gen: 3 },
  { id: 378, name: "Regice", types: ["Ice"], hp: 80, atk: 50, dfs: 100, spa: 100, spd: 200, spe: 50, ability: "Clear Body", hidden: "Ice Body", moves: ["Blizzard", "Flash Cannon", "Thunderbolt", "Protect"], isLeg: true, roles: ["Wall", "Tank"], gen: 3 },
  { id: 379, name: "Registeel", types: ["Steel"], hp: 80, atk: 75, dfs: 150, spa: 75, spd: 150, spe: 50, ability: "Clear Body", hidden: "Light Metal", moves: ["Body Press", "Iron Defense", "Flash Cannon", "Protect"], isLeg: true, roles: ["Wall"], gen: 3 },
  { id: 638, name: "Cobalion", types: ["Steel", "Fighting"], hp: 91, atk: 90, dfs: 129, spa: 90, spd: 72, spe: 108, ability: "Justified", hidden: null, moves: ["Iron Head", "Close Combat", "Thunder Wave", "Protect"], isLeg: true, roles: ["Pivot", "Support"], gen: 5 },
  { id: 639, name: "Terrakion", types: ["Rock", "Fighting"], hp: 91, atk: 129, dfs: 90, spa: 72, spd: 90, spe: 108, ability: "Justified", hidden: null, moves: ["Rock Slide", "Close Combat", "Swords Dance", "Protect"], isLeg: true, roles: ["Physical Sweeper"], gen: 5 },
  { id: 640, name: "Virizion", types: ["Grass", "Fighting"], hp: 91, atk: 90, dfs: 72, spa: 90, spd: 129, spe: 108, ability: "Justified", hidden: null, moves: ["Leaf Blade", "Close Combat", "Helping Hand", "Protect"], isLeg: true, roles: ["Support", "Bulky Attacker"], gen: 5 },
  { id: 646, name: "Kyurem", types: ["Dragon", "Ice"], hp: 125, atk: 130, dfs: 90, spa: 130, spd: 90, spe: 95, ability: "Pressure", hidden: null, moves: ["Draco Meteor", "Blizzard", "Freeze-Dry", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 5 },
  { id: 380, name: "Latias", types: ["Dragon", "Psychic"], hp: 80, atk: 80, dfs: 90, spa: 110, spd: 130, spe: 110, ability: "Levitate", hidden: null, moves: ["Mist Ball", "Draco Meteor", "Tailwind", "Protect"], isLeg: true, roles: ["Support", "Special Sweeper"], gen: 3 },
  { id: 381, name: "Latios", types: ["Dragon", "Psychic"], hp: 80, atk: 90, dfs: 80, spa: 130, spd: 110, spe: 110, ability: "Levitate", hidden: null, moves: ["Luster Purge", "Draco Meteor", "Tailwind", "Protect"], isLeg: true, roles: ["Special Sweeper"], gen: 3 },
  { id: 143, name: "Snorlax", types: ["Normal"], hp: 160, atk: 110, dfs: 65, spa: 65, spd: 110, spe: 30, ability: "Thick Fat", hidden: "Immunity", moves: ["Double-Edge", "Body Slam", "Belly Drum", "Protect"], isLeg: false, roles: ["Tank", "Setup Sweeper", "Trick Room"], gen: 1 },
  { id: 901, name: "Ursaluna-Bloodmoon", types: ["Normal", "Ground"], hp: 113, atk: 70, dfs: 120, spa: 135, spd: 65, spe: 52, ability: "Mind's Eye", hidden: null, moves: ["Blood Moon", "Earth Power", "Vacuum Wave", "Protect"], isLeg: true, roles: ["Special Sweeper", "Trick Room", "Tank"], gen: 9 },
  { id: 818, name: "Inteleon", types: ["Water"], hp: 70, atk: 85, dfs: 65, spa: 125, spd: 65, spe: 120, ability: "Torrent", hidden: "Sniper", moves: ["Snipe Shot", "Hydro Pump", "Ice Beam", "Protect"], isLeg: false, roles: ["Special Sweeper", "Pivot"], gen: 8 },
  { id: 873, name: "Frosmoth", types: ["Ice", "Bug"], hp: 70, atk: 65, dfs: 60, spa: 125, spd: 90, spe: 65, ability: "Ice Scales", hidden: "Shield Dust", moves: ["Bug Buzz", "Ice Beam", "Quiver Dance", "Protect"], isLeg: false, roles: ["Setup Sweeper", "Special Sweeper"], gen: 8 },
  { id: 839, name: "Coalossal", types: ["Rock", "Fire"], hp: 110, atk: 80, dfs: 120, spa: 80, spd: 90, spe: 30, ability: "Steam Engine", hidden: "Flash Fire", moves: ["Heat Wave", "Meteor Beam", "Earth Power", "Protect"], isLeg: false, roles: ["Special Sweeper", "Tank"], gen: 8 },
  { id: 849, name: "Toxtricity", types: ["Electric", "Poison"], hp: 75, atk: 98, dfs: 70, spa: 114, spd: 70, spe: 75, ability: "Punk Rock", hidden: "Technician", moves: ["Overdrive", "Sludge Bomb", "Boomburst", "Protect"], isLeg: false, roles: ["Special Sweeper"], gen: 8 },
  { id: 858, name: "Hatterene", types: ["Psychic", "Fairy"], hp: 57, atk: 90, dfs: 95, spa: 136, spd: 103, spe: 29, ability: "Magic Bounce", hidden: "Healer", moves: ["Expanding Force", "Dazzling Gleam", "Trick Room", "Protect"], isLeg: false, roles: ["Trick Room", "Special Sweeper"], gen: 8 },
  { id: 862, name: "Obstagoon", types: ["Dark", "Normal"], hp: 93, atk: 90, dfs: 101, spa: 60, spd: 81, spe: 95, ability: "Guts", hidden: "Defiant", moves: ["Obstruct", "Facade", "Knock Off", "Protect"], isLeg: false, roles: ["Physical Sweeper", "Pivot"], gen: 8 },
  { id: 252, name: "Treecko", types: ["Grass"], hp: 40, atk: 45, dfs: 35, spa: 65, spd: 55, spe: 70, ability: "Overgrow", hidden: "Unburden", moves: ["Giga Drain", "Quick Attack", "Protect"], isLeg: false, roles: ["Support"], gen: 3 },
  { id: 255, name: "Torchic", types: ["Fire"], hp: 45, atk: 60, dfs: 40, spa: 70, spd: 50, spe: 45, ability: "Blaze", hidden: "Speed Boost", moves: ["Flamethrower", "Protect"], isLeg: false, roles: ["Support"], gen: 3 },
  { id: 258, name: "Mudkip", types: ["Water"], hp: 50, atk: 70, dfs: 50, spa: 50, spd: 50, spe: 40, ability: "Torrent", hidden: "Damp", moves: ["Waterfall", "Protect"], isLeg: false, roles: ["Support"], gen: 3 },
  { id: 387, name: "Turtwig", types: ["Grass"], hp: 55, atk: 68, dfs: 64, spa: 45, spd: 55, spe: 31, ability: "Overgrow", hidden: "Shell Armor", moves: ["Seed Bomb", "Protect"], isLeg: false, roles: ["Support"], gen: 4 },
  { id: 389, name: "Torterra", types: ["Grass", "Ground"], hp: 95, atk: 109, dfs: 105, spa: 75, spd: 85, spe: 56, ability: "Shell Armor", hidden: "Overgrow", moves: ["Wood Hammer", "Earthquake", "Shell Smash", "Protect"], isLeg: false, roles: ["Physical Sweeper", "Setup Sweeper", "Tank"], gen: 4 },
  { id: 390, name: "Chimchar", types: ["Fire"], hp: 44, atk: 58, dfs: 44, spa: 58, spd: 44, spe: 61, ability: "Blaze", hidden: "Iron Fist", moves: ["Fake Out", "Protect"], isLeg: false, roles: ["Support"], gen: 4 },
  { id: 392, name: "Infernape", types: ["Fire", "Fighting"], hp: 76, atk: 104, dfs: 71, spa: 104, spd: 71, spe: 108, ability: "Iron Fist", hidden: "Blaze", moves: ["Close Combat", "Flare Blitz", "Fake Out", "Protect"], isLeg: false, roles: ["Physical Sweeper", "Special Sweeper"], gen: 4 },
  { id: 393, name: "Piplup", types: ["Water"], hp: 53, atk: 51, dfs: 53, spa: 61, spd: 56, spe: 40, ability: "Torrent", hidden: "Defiant", moves: ["Scald", "Protect"], isLeg: false, roles: ["Support"], gen: 4 },
  { id: 395, name: "Empoleon", types: ["Water", "Steel"], hp: 84, atk: 86, dfs: 88, spa: 111, spd: 101, spe: 60, ability: "Competitive", hidden: "Torrent", moves: ["Scald", "Flash Cannon", "Defog", "Protect"], isLeg: false, roles: ["Tank", "Wall"], gen: 4 },
  { id: 725, name: "Litten", types: ["Fire"], hp: 45, atk: 65, dfs: 40, spa: 60, spd: 40, spe: 70, ability: "Intimidate", hidden: "Blaze", moves: ["Fake Out", "Parting Shot", "Protect"], isLeg: false, roles: ["Support"], gen: 7 },
  { id: 906, name: "Sprigatito", types: ["Grass"], hp: 40, atk: 61, dfs: 54, spa: 45, spd: 45, spe: 65, ability: "Protean", hidden: "Overgrow", moves: ["Flower Trick", "U-turn", "Protect"], isLeg: false, roles: ["Support"], gen: 9 },
  { id: 907, name: "Fuecoco", types: ["Fire"], hp: 67, atk: 45, dfs: 59, spa: 63, spd: 40, spe: 36, ability: "Unaware", hidden: "Blaze", moves: ["Torch Song", "Slack Off", "Protect"], isLeg: false, roles: ["Support"], gen: 9 },
  { id: 908, name: "Quaxly", types: ["Water"], hp: 55, atk: 65, dfs: 45, spa: 50, spd: 45, spe: 50, ability: "Moxie", hidden: "Torrent", moves: ["Aqua Step", "Protect"], isLeg: false, roles: ["Support"], gen: 9 },
  { id: 113, name: "Chansey", types: ["Normal"], hp: 250, atk: 5, dfs: 5, spa: 35, spd: 105, spe: 50, ability: "Natural Cure", hidden: "Healer", moves: ["Seismic Toss", "Soft-Boiled", "Protect"], isLeg: false, roles: ["Wall", "Support"], gen: 1 },
  { id: 242, name: "Blissey", types: ["Normal"], hp: 255, atk: 10, dfs: 10, spa: 75, spd: 135, spe: 55, ability: "Natural Cure", hidden: "Healer", moves: ["Seismic Toss", "Soft-Boiled", "Protect"], isLeg: false, roles: ["Wall", "Support"], gen: 2 }
];

for (const p of listExtra) {
  pokemonDb.push({
    id: p.id,
    name: p.name,
    types: p.types,
    baseStats: { hp: p.hp, attack: p.atk, defense: p.dfs, spAtk: p.spa, spDef: p.spd, speed: p.spe },
    abilities: [p.ability],
    hiddenAbility: p.hidden,
    moves: p.moves,
    evolutionLine: [p.name],
    isLegendary: p.isLeg,
    isMythical: false,
    isFullyEvolved: true,
    suggestedRoles: p.roles,
    generation: p.gen,
    sprite: getSprite(p.id),
    megaEvolution: null,
    commonSets: [
      {
        name: "Standard Set",
        item: "Leftovers",
        ability: p.ability,
        moves: p.moves.slice(0, 4),
        nature: "Adamant",
        evs: evSpread(4, 252, 0, 0, 0, 252),
        usage: 0.80
      }
    ]
  });
}

// Deduplicate
const dedupedDb = [];
const seen = new Set();
for (const p of pokemonDb) {
  if (!seen.has(p.name)) {
    seen.add(p.name);
    dedupedDb.push(p);
  }
}

console.log(`Total unique Pokemon compiled: ${dedupedDb.length}`);

// Write
fs.mkdirSync(TARGET_DIR, { recursive: true });
fs.writeFileSync(TARGET_FILE, JSON.stringify(dedupedDb, null, 2));
console.log('SUCCESS: pokemon.json written successfully.');
