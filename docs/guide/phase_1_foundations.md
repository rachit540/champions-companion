# Phase 1: Foundations of Competitive Pokémon (Pokémon Champions Edition)

This chapter covers the basic mechanics, math, and internal systems that govern every turn of a battle in **Pokémon Champions** (released in 2026). Pokémon Champions is a battle-focused game that streamlines training, removes breeding, and modifies the competitive meta.

---

## 📊 1.1 Stats & Base Stats

### Definition
Every Pokémon has six core statistics (Stats) that determine how fast it moves, how much damage it can take, and how hard it hits. 

*   **HP (Hit Points)**: A Pokémon's life bar. When it reaches 0, the Pokémon faints.
*   **Attack (Atk)**: Determines the power of **Physical** moves (e.g., *Close Combat*, *Flare Blitz*).
*   **Defense (Def)**: Determines how well a Pokémon resists physical attacks.
*   **Special Attack (SpA)**: Determines the power of **Special** moves (e.g., *Hydro Pump*, *Shadow Ball*).
*   **Special Defense (SpD)**: Determines how well a Pokémon resists special attacks.
*   **Speed (Spe)**: Determines the turn order. The Pokémon with the higher Speed stat moves first (barring priority).

Every species of Pokémon has a set of **Base Stats** that are fixed for that species. In Pokémon Champions, the roster is restricted to **fully evolved Pokémon only** (with Pikachu as a special exception).

### Why It Matters
Base Stats define a Pokémon's role. A Pokémon with a base Attack of 130 is designed to hit hard physically, whereas a Pokémon with a base Defense of 150 is built to absorb physical attacks. 

Actual stats (what you see in battle) are calculated using a formula that takes **Level**, **Base Stats**, **Natures**, and the game's **Stat Point (SP)** system into account. All battles in Pokémon Champions are standardized at **Level 50**.

### Examples
Let’s compare two extreme species to see how base stats dictate their roles:

| Pokémon | Base HP | Base Atk | Base Def | Base SpA | Base SpD | Base Spe | Primary Role |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Blissey** | **255** | 10 | 10 | 75 | **135** | 55 | Special Wall (absorbs special hits, dies to physical hits) |
| **Garchomp** | 108 | **130** | 95 | 80 | 85 | **102** | Physical Sweeper / Bruiser (fast, bulky, hits hard) |

---

## 🧬 1.2 Stat Standardization (No IVs)

### Definition
In previous core series games, Pokémon had Individual Values (IVs)—randomly generated genetic values from 0 to 31 that acted as individual stat bonuses. 
In **Pokémon Champions, IVs have been completely removed.**
*   All Pokémon are standardized to function as if they have **maximum (31) IVs** in every single stat.
*   There is no breeding, soft-resetting, or grinding for "perfect genetics."

### Why It Matters
This change levels the playing field, making competitive entry highly accessible. However, it also changes two niche strategies from older games:

1.  **Foul Play & Confusion Damage**: In older games, Special Attackers ran a "0 Attack IV" to minimize damage from the move *Foul Play* (which uses the target's Attack stat) and self-inflicted confusion damage. In Pokémon Champions, since all Pokémon have max Attack baselines, Special Attackers naturally take slightly more damage from Foul Play, and confusion is more punishing.
2.  **Trick Room Minimum Speed**: In older games, Trick Room teams ran "0 Speed IVs" to ensure their Pokémon were as slow as possible. In Pokémon Champions, you cannot lower a Pokémon's Speed below its natural 31-IV baseline. Speed order is determined purely by species Base Speed, Speed-reducing natures, and allocated Stat Points.

---

## 🏋️ 1.3 The Stat Point (SP) System

### Definition
Pokémon Champions replaces the old, complex Effort Value (EV) training system with a streamlined **Stat Point (SP) System**.
*   Instead of earning EVs by defeating wild Pokémon, you allocate points directly in the **Training Menu** using **Victory Points (VP)** earned from battles.
*   Every Pokémon has a maximum pool of **66 Stat Points (SP)**.
*   A single stat can have a maximum of **32 SP** invested.
*   At Level 50 (battle standard): **1 SP = 1 actual stat point**.

The classic "max-max" spread is `32 / 32 / 2`, which maximizes two stats and leaves 2 points for a third.

### Why It Matters
In older games, the EV system required complex math (the first 4 EVs gave a point, then every 8 thereafter). In Pokémon Champions, the math is direct and linear. **1 SP = +1 Stat.** There are no wasted points or complex scaling formulas.

This allows players to easily calculate exactly how much investment is needed to survive specific hits or outspeed specific threats, and reallocate points instantly in the menu.

### Examples of SP Spreads
*   **Fast Sweeper Spread**: `32 Attack / 32 Speed / 2 HP`. This maximizes physical damage and speed, with a tiny bulk boost.
*   **Custom Bulk Spread**: `20 HP / 32 Attack / 14 Defense`. Used for a bruiser who needs to survive a specific physical attack while hitting back hard.

### Common Mistakes
*   **Forgetting to Allocate Points**: Jumping into Ranked Battles with a newly recruited Pokémon before allocating its 66 SP. You will be playing at a massive stat disadvantage.
*   **Over-investing in Speed on Trick Room Teams**: Accidentally putting SP into Speed on a Pokémon meant to sweep under Trick Room. In Trick Room, you want 0 SP in Speed to remain as slow as possible.

---

## ☯️ 1.4 Natures (Stat Alignment)

### Definition
Natures (referred to in-game as **Stat Alignment**) represent a Pokémon's stat configuration. A Nature increases one stat by **10%** (multiplied by 1.1) and decreases another by **10%** (multiplied by 0.9). HP can never be modified by a Nature.

In Pokémon Champions, you can toggle a Pokémon's Nature instantly in the Training Menu using Victory Points (VP).

### Master Nature Chart

| Nature | Increased Stat (+10%) | Decreased Stat (-10%) | Best Used For |
| :--- | :--- | :--- | :--- |
| **Adamant** | Attack | Special Attack | Physical attackers who don't need maximum Speed |
| **Jolly** | Speed | Special Attack | Fast physical attackers |
| **Modest** | Special Attack | Attack | Special attackers who don't need maximum Speed |
| **Timid** | Speed | Attack | Fast special attackers |
| **Bold** | Defense | Attack | Defensive walls |
| **Impish** | Defense | Special Attack | Physical walls / utility |
| **Calm** | Special Defense | Attack | Special walls |
| **Careful** | Special Defense | Special Attack | Bulky physical attackers / support |
| **Brave** | Attack | Speed | Trick Room physical attackers |
| **Quiet** | Special Attack | Speed | Trick Room special attackers |
| **Relaxed** | Defense | Speed | Trick Room physical walls / pivots |
| **Sassy** | Special Defense | Speed | Trick Room special walls / pivots |
| **Serious** | *None (Neutral)* | *None (Neutral)* | Almost never used in competitive play |

---

## ⚡ 1.5 Abilities

### Definition
Abilities are passive effects that every Pokémon possesses. A Pokémon species can have one or two standard abilities and one hidden ability, but an individual Pokémon can only have one active at a time. In Pokémon Champions, you can unlock and swap a Pokémon's active ability directly in the Training Menu.

### Why It Matters
Abilities can completely define a Pokémon. They can double damage, neutralize weaknesses, set up weather, or disrupt the opponent's stats on entry.

### Examples of Meta-Defining Abilities

*   **Intimidate** (Incineroar): Upon entering the battle, lowers the Attack stat of all adjacent opponents by 1 stage (-33% damage). This is the single most dominant ability in VGC history.
*   **Defiant / Competitive** (Kingambit / Milotic): If the opponent lowers this Pokémon's stats, its Attack (Defiant) or Special Attack (Competitive) is boosted by 2 stages (+100% damage). This acts as a direct counter to *Intimidate*.
*   **Drizzle / Drought** (Pelipper / Torkoal): Instantly summons Rain or Sun upon switching in.
*   **Multiscale** (Dragonite): Reduces damage taken by 50% when the Pokémon is at full HP.

---

## 🎒 1.6 Held Items & The Omni Ring

### Definition
A Pokémon can hold one item. In competitive play, the **Item Clause** prevents you from having two of the same item on your team. 

In Pokémon Champions, the roster of available items is significantly altered compared to mainline games.

### Roster Exclusions (Items NOT in Pokémon Champions)
*   **Eviolite**: Since only fully evolved Pokémon are allowed in battles, Eviolite has been removed.
*   **Choice Band / Choice Specs / Life Orb**: These raw damage boosters are currently excluded to prioritize tactical play.
*   **Rocky Helmet / Heavy Duty Boots / Black Sludge**: Excluded to prevent passive defensive stagnation.

### Available Held Items Reference

| Item Name | Effect | Drawback / Condition |
| :--- | :--- | :--- |
| **Choice Scarf** | Boosts Speed by 50% | Locks the user into the first move selected |
| **Focus Sash** | Prevents 1-hit KO from full HP (survives at 1 HP) | Only works at 100% HP; single-use |
| **Assault Vest** | Boosts Special Defense by 50% | User cannot select status/utility moves |
| **Sitrus Berry** | Restores 25% max HP | Triggers only when HP drops below 50% |
| **Lum Berry** | Cures any status condition (burn, sleep, paralysis, etc.) | Single-use; triggers automatically |
| **Mega Stone** | Allows the Pokémon to Mega Evolve in battle | Requires the Trainer to have the **Omni Ring** |

### The Omni Ring
The Omni Ring is a mandatory Trainer item. When a Pokémon holds its corresponding Mega Stone (e.g., *Charizardite Y*), the Trainer can activate the Omni Ring to trigger **Mega Evolution** at the start of a turn. This does not take up your move slot and lasts for the duration of the battle.

---

## 💥 1.7 Same Type Attack Bonus (STAB) & Mega Evolution

### Definition
When a Pokémon uses an attack that matches its own typing, the move deals **1.5x damage** (a 50% boost). 

### Mega Evolution Scaling
Unlike Generation 9's Terastallization (which is not in Pokémon Champions), the game features **Mega Evolution**. When a Pokémon Mega Evolves:
*   It gains a flat **+100 boost** to its Base Stat Total (except HP).
*   Its typing may change. If its typing changes, its STAB changes accordingly.
*   Its Ability often changes to a more powerful one.

### Examples
Let's look at the math for a **Charizard** (Fire/Flying) using **Dragon Claw** (Dragon-type, 80 base power):
*   **Base Form**: Charizard is not Dragon-type. It gets no STAB. 
    $$\text{Damage Power} = 80$$
*   **Mega Charizard X**: Charizard Mega Evolves into Mega Charizard X, changing its typing to Fire/Dragon and its ability to Tough Claws (boosts contact moves by 30%).
    *   It now gets Dragon STAB:
        $$\text{STAB Multiplier} = 1.5x$$
    *   Tough Claws boost:
        $$\text{Tough Claws} = 1.3x$$
    *   Net Base Power of Dragon Claw:
        $$80 \times 1.5 \times 1.3 = \mathbf{156}$$

---

## 📐 1.8 Type Matchups & Dual Typing

### Definition
Type matchups are the rock-paper-scissors system of Pokémon. There are 18 types. Attacks can be:
*   **Super Effective (2x)**: Deals double damage.
*   **Neutral (1x)**: Deals standard damage.
*   **Not Very Effective (0.5x)**: Deals half damage.
*   **Immune (0x)**: Deals zero damage.

### Dual-Type Calculations
When a Pokémon has two types, the defensive multipliers multiply together:
*   If both types resist a move: $0.5 \times 0.5 = \mathbf{0.25x}$ damage taken (double resistance).
*   If one type is weak and the other is resistant: $2 \times 0.5 = \mathbf{1x}$ damage taken (neutralized).
*   If both types are weak to a move: $2 \times 2 = \mathbf{4x}$ damage taken (double weakness).

---

## 🕒 1.9 Priority Moves & Bracket Mechanics

### Definition
Priority determines which moves execute first, bypassing Speed stats. Moves are divided into priority brackets ranging from **+5 to -7**. 
*   If two moves have different priority, the move with the higher priority bracket goes first.
*   If two moves have the same priority, the Pokémon with the higher **Speed** stat goes first.
*   Standard attacks are in the **0** priority bracket.

### Priority Brackets Table

| Bracket | Key Moves | Explanation |
| :---: | :--- | :--- |
| **+5** | *Helping Hand* | Boosts partner's attack in doubles |
| **+4** | *Protect, Detect, Spiky Shield* | Absolute defense for one turn |
| **+3** | *Fake Out, Quick Guard, Wide Guard* | First-turn flinch or shielding moves |
| **+1** | *Extreme Speed, Sucker Punch, Mach Punch, Aqua Jet* | Fast attacks to clean up weak targets |
| **0** | *Close Combat, Thunderbolt, Surf, etc.* | Standard physical and special moves |
| **-6** | *Roar, Whirlwind* | Phasing moves (forces switches) |
| **-7** | *Trick Room* | Reverses Speed order (always goes last) |

### Blocking Priority
*   **Psychic Terrain**: Grounded Pokémon are completely immune to priority moves initiated by opponents.
*   **Abilities**: *Armor Tail* (Farigiraf), *Queenly Majesty* (Tsareena), and *Dazzling* (Bruxish) prevent opponents from using priority moves against your team.

---

## 🥊 1.10 Physical vs. Special Damage

### Definition
Damage is split into two tracks:
$$\text{Physical Attack} \longrightarrow \text{Physical Defense}$$
$$\text{Special Attack} \longrightarrow \text{Special Defense}$$

In Pokémon Champions, **Rocky Helmet has been removed**. However, contact moves still trigger passive contact abilities like:
*   **Rough Skin / Iron Barbs**: Attacker loses 1/8th of their max HP.
*   **Static / Effect Spore**: Inflicts paralysis/sleep on the attacker.

### Special Anomalies
*   **Body Press**: A physical move that calculates damage using the user's **Defense** stat instead of their Attack stat.
*   **Psyshock / Psystrike**: Special moves that use the user's Special Attack stat but hit the target's **Physical Defense** stat.

---

## 🤢 1.11 Status Conditions

### Definition
Status conditions are persistent effects that alter a Pokémon's stats, damage them over time, or prevent them from acting. They are divided into **Non-Volatile** (only one can be active at a time; persists even if switched out) and **Volatile** (multiple can be active; cleared upon switching out).

### Non-Volatile Status Conditions

| Status | Effect | Competitive Impact |
| :--- | :--- | :--- |
| **Burn (BRN)** | Pokémon loses 1/16th max HP every turn. **Cuts physical Attack stat in half.** | Instantly neutralizes physical sweepers. Fire-types are immune. |
| **Paralysis (PAR)** | 25% chance to be "fully paralyzed" (cannot move). **Cuts Speed stat in half.** | Ruinous for fast attackers. Electric-types are immune. |
| **Sleep (SLP)** | Pokémon cannot act for 1 to 3 turns. | Completely stops a threat. Grass-types are immune to spore-based sleep. |
| **Poison (PSN)** | Regular: Loses 1/8th HP per turn. Badly Poisoned (Toxic): Damage increases exponentially ($1/16 \rightarrow 2/16 \rightarrow 3/16 \dots$). | Toxic is used to break down defensive walls in singles. Steel and Poison-types are immune. |
| **Freeze (FRZ)** | Pokémon cannot act. 20% chance to thaw out each turn. | Pure RNG, often game-deciding. Ice-types are immune. |

---

## 🏃 1.12 Speed Tiers

### Definition
Speed Tiers represent the ranked hierarchy of Speed stats in the competitive meta. Because speed determines who moves first, knowing the exact numbers is critical.

### Speed Tier Table (Example Pokémon Champions Level 50 Benchmarks)
*Note: Speed values below represent maximum Speed alignment (Jolly/Timid nature + 32 SP invested).*

| Actual Speed | Pokémon Species | Nature / SP Investment | Key Utility / Notes |
| :---: | :--- | :--- | :--- |
| **222** | Regieleki | Timid (+Spe), 32 SP | Natural speed demon |
| **220** | Mega Gengar | Timid (+Spe), 32 SP | Trapping and sweeping powerhouse |
| **205** | Dragapult | Jolly (+Spe), 32 SP | Outspeeds almost all unboosted meta |
| **200** | Chien-Pao / Flutter Mane | Timid/Jolly (+Spe), 32 SP | Common offensive baseline speed |
| **184** | Urshifu (Rapid/Single) | Jolly (+Spe), 32 SP | Standard fast threat |
| **167** | Mega Kangaskhan | Jolly (+Spe), 32 SP | Powerhouse attacker |
| **102** | Gholdengo | Modest (+SpA), 0 SP Speed | Bulky attacker tier |
| **81** | Kingambit | Brave (-Spe), 0 SP Speed | Slow speed alignment |
| **22** | Torkoal | Quiet (-Spe), 0 SP Speed | Guaranteed slow sun setter |

---

## 📝 Practice Exercises & Quizzes

### Question 1 (Stats & SPs)
You are training a Rotom-Wash in Pokémon Champions. You want to maximize its Special Attack. You invest **32 SP** in Special Attack. 
*   Did you waste any stat points? 
*   What is the exact stat increase that Rotom-Wash receives from this investment at Level 50?

### Question 2 (Type Matchups & Items)
Your opponent's Charizard holds *Charizardite X*. On Turn 1, they activate their **Omni Ring** to Mega Evolve into Mega Charizard X (Fire/Dragon) and use *Dragon Claw* against your Sylveon (Fairy-type). 
*   How much damage does the move deal? Explain why.

### Question 3 (Held Items Roster)
You are building a team and want to equip a physical wall like Ferrothorn with a **Rocky Helmet** to punish contact moves, and a bulky pivot like Scizor with an **Eviolite** to boost its defenses. 
*   Will this team structure pass the competitive validation in Pokémon Champions? Why or why not?

### Question 4 (Priority & Terrain)
A Flutter Mane (Speed: 200) is on the field under **Psychic Terrain**. An opposing Kingambit (Speed: 81) uses **Sucker Punch** (+1 Priority) against Flutter Mane. 
*   Does the move succeed? Explain the interaction.

---

## 🔑 Answers and Explanations

1.  **Answer**: No, you did not waste any points. 
    *   *Explanation*: In the Pokémon Champions SP system, the EV scaling math is gone. 1 SP equals exactly 1 stat point. Investing 32 SP provides a flat **+32 increase** to Rotom-Wash's Special Attack stat. It is fully optimized.

2.  **Answer**: **0 Damage** (Immune).
    *   *Explanation*: Mega Charizard X's Dragon Claw is a Dragon-type attack. Fairy-type Pokémon (like Sylveon) are completely immune to Dragon-type attacks. Even with Mega Evolution, STAB, and Tough Claws active, the attack deals 0 damage due to type immunity.

3.  **Answer**: **No, it will fail validation.**
    *   *Explanation*: Neither Rocky Helmet nor Eviolite exists in Pokémon Champions. Furthermore, Scizor is a fully evolved Pokémon, so it could not use Eviolite even if the item existed. You must equip them with active items like Sitrus Berry or Assault Vest.

4.  **Answer**: **No, the move fails.**
    *   *Explanation*: Under Psychic Terrain, grounded Pokémon (like Flutter Mane) are immune to priority attacks initiated by opponents. Sucker Punch is a priority move (+1), so it is blocked by the terrain and fails.
