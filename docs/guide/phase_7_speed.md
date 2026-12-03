# Phase 7: Speed Control Masterclass (Pokémon Champions Edition)

Speed is the single most critical statistic in **Pokémon Champions**. Because the turn order is determined by Speed, the player who controls the Speed dimension controls the flow of battle. This chapter details all forms of Speed control, priority brackets, and mathematical modifiers under Regulation Set M-B.

---

## 💨 Tailwind

### ⚙️ How It Works
Tailwind is an active Flying-type status move that doubles the Speed stat (2.0x modifier) of all team members on the field for 4 turns.

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Tornadus** (Prankster Tailwind / Focus Sash), **Whimsicott** (Prankster Tailwind / Mental Herb), **Mega Aerodactyl** (Fast lead setter / Tough Claws).

### 🧠 Competitive Application & SP Spreads
Tailwind is the premier speed control for hyper-offensive and balanced teams. To optimize under Tailwind, attackers run **32 SP in Speed** with a Speed-boosting nature (Jolly/Timid) to ensure they outspeed opposing Tailwind teams and Choice Scarf threats.

**Formula for Speed order**:
$$\text{Actual Speed} = \text{Base Speed at Lvl 50} \times 2.0$$

### ⚔️ Battle Calculation Example
**Scenario**: Your Modest **Gholdengo** (Speed: 136) is paired with Tornadus. The opponent has an unboosted Jolly **Dragapult** (Speed: 205).
1.  Tornadus uses *Tailwind* first via Prankster (+1 priority).
2.  Gholdengo's Speed is immediately doubled: $136 \times 2.0 = 272$.
3.  Gholdengo now outspeeds Dragapult ($272 > 205$) and secures the OHKO with *Make It Rain* before Dragapult can move.

### 🛡️ How to Counter
Use *Taunt* on the Tailwind setter, match it with your own Tailwind, or use *Trick Room* to reverse their double Speed into double slowness.

---

## 🌀 Trick Room

### ⚙️ How It Works
Trick Room is a -7 priority status move that reverses the turn order for 5 turns. During Trick Room, the slowest Pokémon on the field moves first within their priority brackets.

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Cresselia** (Levitate / Lunar Blessing healing), **Farigiraf** (Armor Tail priority blocker), **Indeedee-F** (Psychic Surge / Follow Me redirection), **Porygon2** (Download pivot).

### 🧠 Competitive Application & SP Spreads
Trick Room enables heavy tanks (Ursaluna, Kingambit, Mega Mawile, Torkoal) to dominate. To optimize, TR sweepers run **0 SP in Speed** with a Speed-reducing nature (Brave/Quiet/Relaxed/Sassy) to be as slow as possible.

**Important**: Since IVs are standardized to 31 in Pokémon Champions, you cannot run 0 IVs. Minimizing speed relies entirely on 0 SP and Speed-reducing natures.

### ⚔️ Battle Calculation Example
**Scenario**: Cresselia sets *Trick Room* on Turn 1. On Turn 2, your Quiet **Torkoal** (Speed: 54) and the opponent's Jolly **Flutter Mane** (Speed: 200) are on the field.
1.  Both select a Priority 0 move (*Eruption* and *Moonblast*).
2.  Under Trick Room, the lower Speed stat moves first.
3.  Torkoal moves first ($54 < 200$) and fires a full-power *Eruption* to KO Flutter Mane.

### 🛡️ How to Counter
Use *Imprison* + *Trick Room* on your lead to seal the move. Use *Taunt* on the setter, or use stalling moves (*Protect* / *Substitute* / *Redirection*) to run out the 5 TR turns.

---

## ⚡ Thunder Wave (Paralysis)

### ⚙️ How It Works
Thunder Wave is a status move that inflicts Paralysis. Paralysis permanently cuts the target's Speed by 50% (0.5x modifier) and has a 25% chance to immobilize them ('fully paralyzed').

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Grimmsnarl** (Prankster priority setter), **Tinkaton** (Mold Breaker setter), **Gholdengo** (Status immune pivot).

### 🧠 Competitive Application & SP Spreads
Paralysis is excellent for neutralizing fast sweepers permanently. Unlike Tailwind/Trick Room, it does not expire after a set number of turns. Electric-type Pokémon and Ground-type Pokémon are immune.

### ⚔️ Battle Calculation Example
**Scenario**: Opponent's Jolly **Dragapult** (Speed: 205) is paralyzed by Grimmsnarl's *Thunder Wave*.
1.  Dragapult's Speed is halved: $205 \times 0.5 = 102$ (rounded down).
2.  Your Modest **Gholdengo** (Speed: 136) now naturally outspeeds the paralyzed Dragapult without needing Tailwind support.

### 🛡️ How to Counter
Use Electric or Ground-type Pokémon, hold a **Lum Berry** to instantly cure the status, or lead Gholdengo (Good as Gold blocks status entirely).

---

## ❄️⚡ Icy Wind & Electroweb

### ⚙️ How It Works
Attacking spread moves (Ice and Electric-type respectively) that deal minor damage to both opponents and have a 100% chance to lower their Speed stat by 1 stage (-33% Speed / 0.67x modifier).

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Tornadus** (Bleakwind Storm / Icy Wind), **Milotic** (Icy Wind), **Mega Froslass** (Icy Wind), **Regieleki** (Electroweb).

### 🧠 Competitive Application & SP Spreads
These moves provide active speed control while dealing chip damage, breaking Focus Sashes and dealing spread damage. Defiant/Competitive users (Kingambit/Milotic) will gain massive attack boosts if hit by these moves.

### ⚔️ Battle Calculation Example
**Scenario**: Your **Milotic** uses *Icy Wind*, hitting the opponent's lead Jolly **Urshifu** (Speed: 184) and Jolly **Chien-Pao** (Speed: 200).
1.  Both targets have their Speed lowered by 1 stage ($184 \times 0.67 = 123$; $200 \times 0.67 = 134$).
2.  Your partner Modest **Gholdengo** (Speed: 136) now outspeeds both targets and can sweep.

### 🛡️ How to Counter
Clear the stat drops using *Clear Smog* or *Haze*, run Clear Amulet to block stat drops, or switch out to reset the speed stage to normal.

---

## 🕒 Priority Moves & Brackets

### ⚙️ How It Works
Moves that bypass the Speed check entirely by executing in higher priority brackets (+1 to +5). Speed is only checked if two Pokémon select moves in the same bracket.

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Dragonite** (Extreme Speed / +2 priority), **Kingambit** (Sucker Punch / +1 priority), **Urshifu** (Aqua Jet / +1 priority), **Incineroar** (Fake Out / +3 priority).

### 🧠 Competitive Application & SP Spreads
Priority moves allow frail or slow attackers to secure KOs before being hit. They are the ultimate counter to fast sweepers. Sucker Punch only succeeds if the target selects an attacking move.

### ⚔️ Battle Calculation Example
**Scenario**: Your 10 HP **Kingambit** (Speed: 81) faces a full HP **Flutter Mane** (Speed: 200).
1.  Kingambit uses *Sucker Punch* (+1 priority). Flutter Mane uses *Moonblast* (0 priority).
2.  Kingambit moves first due to the +1 priority bracket, despite being slower, and KOs Flutter Mane.

### 🛡️ How to Counter
Block priority using **Psychic Terrain** (Indeedee-F), lead Farigiraf (**Armor Tail**), or use *Protect* to cause Sucker Punch to fail.

---

## 👟 Passive Speed Boosts

### ⚙️ How It Works
Passive speed modifiers that boost a Pokémon's Speed stat using held items, abilities, or consumption triggers.

### 🧬 Key Setters / Users (Pokémon Champions Roster)
**Mega Blaziken** (Speed Boost / raises Speed by 1 stage at the end of each turn), **Sneasler** (Unburden / doubles Speed if item is consumed), **Choice Scarf users** (1.5x Speed).

### 🧠 Competitive Application & SP Spreads
Choice Scarf is the premier way to surprise-outspeed the meta. Unburden seeds (like Sneasler consuming a Psychic Seed on Indeedee's terrain) create uncatchable speed tiers.

### ⚔️ Battle Calculation Example
**Scenario**: **Sneasler** (Speed: 187) leads with Indeedee-F. Sneasler's Psychic Seed is consumed on entry.
1.  Sneasler gains +1 SpD, and *Unburden* triggers, doubling its speed: $187 \times 2.0 = 374$.
2.  Sneasler now outspeeds the entire unboosted and Choice Scarf meta.

### 🛡️ How to Counter
Use Trick Room to completely punish their passive speed multipliers, or use priority moves to hit them despite their speed.

---
