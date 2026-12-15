# Anime Realism

A [Gen1Recomp](https://github.com/bryanthaboi/gen1recomp) overhaul mod built for anime-style immersion across **all 11 supported games** — *Red*, *Blue*, *Yellow*, *Gold*, *Silver*, *Crystal*, *FireRed*, *LeafGreen*, *Ruby*, *Sapphire*, and *Emerald*.

**An anime inspired mod, that allows trainers to experience the world of pokemon as defined in the shows.** Numeric levels and classic HP counters give way to live **2.5D real-time field battles** with timed dodges and braces, a deep strategic system, mid-flight clashes, habitat terrain stances, two-layer stamina endurance, and of course a system that allows your party to grow and improve over time as they grow stronger and fight throughout your journey. Also featuring a **2.5D/3D expanded overworld** containing wild expeditions, campfires, and bond-driven Pokémon growth.

> **Need help or found a bug?**  
> [![Discord](https://img.shields.io/badge/discord-blue?logo=discord&logoColor=white)](https://discord.com/channels/1019387038820216882/1536576688526336122)  
> Reach out in the [Anime Realism Discord channel](https://discord.com/channels/1019387038820216882/1536576688526336122).

---

## Importing Game Assets (Required & Optional ROMs)

Distributed releases of **Anime Realism** ship **no copyrighted Nintendo, Creatures, Game Freak, HAL Laboratory, or Spike Chunsoft ROM assets**. Instead, you supply your own legally dumped ROMs once through the **Gen1Recomp Launcher Mod Menu**, and Anime Realism extracts and caches all sprites, portraits, move effects, battlefield grounds/props, HUD art, audio, and 3D overworld models locally on your device.

### Step-by-Step Setup in Gen1Recomp (`v0.3.90+`)

1. **Install the Mod Archive**
   - Open the **Gen1Recomp Launcher** (`v0.3.90` or newer) -> **`MODS`** tab -> click **`Import mod .zip`** (or drag `anime_realism-X.Y.Z.zip` onto the launcher window).
   - The mod card will display **`Import required`** in yellow until the 2 shared core Ranger ROMs (`ranger_gs` and `ranger_soa`) are supplied; then pick the remaining ROMs for **Battles Only**, **Overworld Only**, or **Both** below.
2. **Open `Imported files` for Anime Realism**
   - On the **Anime Realism** row in the **`MODS`** tab, click **`Details`** -> **`Imported files`**.
   - *Note:* Do **not** drag-and-drop these ROMs onto the main launcher window (main-window drops are routed to playable Gen 1–3 base game slots). Always select mod asset ROMs inside **`Details` -> `Imported files`**.
3. **Choose Your ROM Files (Per Platform)**
   - **Windows, macOS & Linux:** Click **`Choose file`** next to each entry and pick your unzipped `.nds` or `.gba` dump. Files over **128 MiB** (*Black 2 / White 2* at 512 MiB) show a `"Large import"` free-space prompt; click **`I understand`** to stream the copy in 4 MiB chunks.
   - **iOS & Android:** Tap **`Choose file`** to select each dump via Files / Storage Access Framework; mobile streams the file directly into `mods/anime_realism/baseroms/`.
   - **Nintendo Switch & PS4:** Copy your unzipped ROMs into `<save_dir>/imports/baseroms/` over **MTP** (Switch) or **FTP** (PS4), then press **`Choose file`** on each row in **`Imported files`** so the launcher claims the matching dump.
4. **Launch Any Game & Extract Assets (Automatic or In-Game Mod Menu Trigger)**
   - Enable **Anime Realism** and boot any supported game. On first launch (or whenever you add an optional ROM later), background workers (`mod.job`) automatically extract all runtime sheets, `.kit` metadata, HUD atlases, and 3D models into `mod_cache/anime_realism/` with a live **`Assets %`** progress bar in the top-right corner.
   - You can also trigger or re-run extraction anytime **live in-game** via **`F10`** -> **`Anime Realism`** -> **`OPTIONS..`** -> **`EXTRACT ASSETS`** (or **`START`** -> **`OPTIONS`** -> **`ANIME REALISM`** -> **`EXTRACT ASSETS`**) — the toggle automatically resets back to **`OFF`** once extraction completes and refreshes Overworld & Battle art without restarting.
   - All subsequent launches across every game and save slot load instantaneously from `mod_cache/anime_realism/`, and updating `anime_realism.zip` preserves your imported `baseroms/` automatically.

### Choose Your Setup: Battles Only, Overworld Only, or Both

You only need to import the Nintendo DS / GBA ROMs for the parts of **Anime Realism** you want to play (no 3DS ROMs required):

- **Battles Only (`FIELD` Real-Time Combat + Vanilla Overworld):**
  - **Required (3 DS ROMs):** **`pmd_sky`** (*PMD: Explorers of Sky*), **`ranger_gs`** (*Pokémon Ranger: Guardian Signs*), and **`ranger_soa`** (*Pokémon Ranger: Shadows of Almia*).
  - **Optional Battle Polish:** **`ranger_1`** (*Pokémon Ranger* 1 — remaining ~40 Ranger combat kits, town battle floors & 3 Gym Arenas), **`hgss`** (*HeartGold / SoulSilver* — nine-slice HUD banners & type/status chips), and **`emerald_gba`** (*Emerald* — Summary Trust frames, auto-reused if Emerald is already imported into Gen1Recomp).
  - *Vanilla Overworld Fallback:* If you do not import the 5-ROM Overworld set below, the game automatically displays the **vanilla overworld** — even if you switch **`OVERWORLD SKIN`** to **`ON`** in the in-game `F10` Mod Manager.

- **Overworld Only (2.5D/3D Expanded Overworld Skin + Vanilla Battles):**
  - **Required for Overworld Skin (5 DS ROMs — all 5 must be imported to activate the skin):** **`bw2`** (*Black 2 / White 2*), **`hgss`** (*HeartGold / SoulSilver*), **`ranger_1`** (*Pokémon Ranger* 1), **`ranger_soa`** (*Pokémon Ranger: Shadows of Almia*), and **`ranger_gs`** (*Pokémon Ranger: Guardian Signs*). If **any** of these 5 is missing, **`OVERWORLD SKIN`** automatically falls back to the **vanilla game overworld** even when toggled **`ON`** in-game.
  - **Optional Overworld Extras:** **`pmd_sky`** (*PMD: Explorers of Sky* — unlocks **`PARTY FOLLOWER`** lead Pokémon walking behind you + UI portraits; safely skipped if you don't need followers) and **`firered_gba`** (*FireRed / LeafGreen* — 21 GBA `240×160` route/cave transition wallpapers, auto-reused if FRLG is already imported into Gen1Recomp).
  - *Vanilla Battle Fallback:* Set **`BATTLE STAGE = AUTO`** in `F10` (or omit `pmd_sky`, which automatically falls back to vanilla turn-based battles).

- **Both Battles & Overworld (Complete Experience):**
  - Import all **6 Nintendo DS ROMs** (**`pmd_sky`**, **`ranger_gs`**, **`ranger_soa`**, **`ranger_1`**, **`bw2`**, **`hgss`**), plus **`firered_gba`** and **`emerald_gba`** if FireRed/LeafGreen and Emerald are not already imported as playable games in Gen1Recomp.

### Complete ROM Reference Table

Because **`ranger_gs`** and **`ranger_soa`** are required by **both** Battles and Overworld, they are marked `Required` in the Launcher; every other ROM is marked `Optional` in the manifest so Battles-only and Overworld-only setups can each boot independently:

| Import Slot | Needed For | Game Title & Platform | Accepted Regions / Codes | Typical Size | Assets Extracted & Fallback Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`ranger_gs`** | **Battles (Req)** & **Overworld (Req)** | ***Pokémon Ranger: Guardian Signs*** (Ranger 3, DS) | USA (`B3RE`), EUR (`B3RP`), JPN (`B3RJ`) `.nds` | 128 MiB | **Battles:** 210 primary Ranger combat kits, 237 move VFX sheets, 12 rock-smash & fallen-log stage props.<br>**Overworld:** Rock/log field props + 28 NPC & Roadside Pincher strips. *(Required by launcher).* |
| **`ranger_soa`** | **Battles (Req)** & **Overworld (Req)** | ***Pokémon Ranger: Shadows of Almia*** (Ranger 2, DS) | USA (`YP2E`), EUR (`YP2P`), JPN (`YP2J`) `.nds` | 64 MiB | **Battles:** ~50 Ranger combat kits, 6 move VFX sheets, 37 battlefield grounds, 39 cover/fire props, dodge wind crescents.<br>**Overworld:** Ranger trees/rocks/campfires + ~30 town & Ranger Union NPCs. *(Required by launcher).* |
| **`pmd_sky`** | **Battles (Req)** / **Overworld (Opt)** | ***Pokémon Mystery Dungeon: Explorers of Sky*** (DS) | USA (`C2SE`), EUR (`C2SP`), JPN (`C2SJ`) `.nds` | 128 MiB | **Battles:** All 386 Gen 1–3 multi-pose combat kits + 40×40 emotion portraits. *(Without it, `BATTLE STAGE` falls back to vanilla battles).*<br>**Overworld:** Lead-party `PARTY FOLLOWER` sprites & expedition portraits. *(Without it, `PARTY FOLLOWER` stays hidden).* |
| **`ranger_1`** | **Overworld (Req)** / **Battles (Opt)** | ***Pokémon Ranger*** (Original / Ranger 1, DS) | USA (`ARGE`), EUR (`ARGP`), JPN (`ARGJ`) `.nds` | 32 MiB | **Overworld:** Lunick player walk/sprint sprites + 7 town NPCs. *(Required for `OVERWORLD SKIN`).*<br>**Battles:** ~40 Ranger combat kits (*Snorlax*, *Dragonite*, *Gyarados*, *Rayquaza*, *Machamp*, etc.), 35 natural/town grounds, 3 Gym Arenas. *(Falls back to `pmd_sky` kits + `ranger_soa` grounds in battles).* |
| **`bw2`** | **Overworld (Req)** | ***Pokémon Black Version 2*** or ***White Version 2*** (DS) | Black 2 (`IREO`/`IREJ`) or White 2 (`IRDO`/`IRDJ`) `.nds` | 512 MiB | **Overworld:** Biome terrain & 3D cliff autotiles, tall grass & ash grass, 103+ Unova props, 3D landmarks/ruins/bridges/islands, wilderness *Strange House* BGM. *(Without it, `OVERWORLD SKIN` falls back to vanilla overworld).* |
| **`hgss`** | **Overworld (Req)** / **Battles (Opt)** | ***Pokémon HeartGold*** or ***SoulSilver*** (DS) | HG (`IPKE`/`IPKP`/`IPKJ`) or SS (`IPGE`/`IPGP`/`IPGJ`) `.nds` | 128 MiB | **Overworld:** 3D `.nsbmd` Centers, Marts, Gyms, lodges, cottages, cabins & Route 37 foliage. *(Without it, `OVERWORLD SKIN` falls back to vanilla overworld).*<br>**Battles:** Battle HUD nine-slice banners & type/status/category chips. *(Falls back to procedural `HudArt.flat` plates/chips).* |
| **`firered_gba`** | **Overworld (Opt)** | ***Pokémon FireRed*** or ***LeafGreen*** (GBA) | USA/EUR `.gba` (`BPRE` / `BPGE`) | 16 MiB | **Overworld:** 21 GBA `240×160` route, forest & cave transition preview wallpapers on non-FRLG boots. *(Auto-reused if FRLG is already imported into Gen1Recomp; falls back to procedural route title cards).* |
| **`emerald_gba`** | **Battles (Opt)** | ***Pokémon Emerald*** (GBA) | USA/EUR `.gba` (`BPEE`) | 16 MiB | **Battles:** Emerald Summary frames (`240×320`) for the 3-page Pokémon Trust & Temperament screen on non-Emerald boots. *(Auto-reused if Emerald is already imported into Gen1Recomp; falls back to procedural GBA panels).* |

---

## Supported Games & Recommended Setup

- **Engine:** Gen1Recomp **`v0.3.90+`** (`v0.3.95` / `dev` recommended).
- **Playable Games (`"games": ["gen1", "gen2", "gen3"]`):**
  - **Gen 1:** *Red*, *Blue*, *Yellow*
  - **Gen 2:** *Gold*, *Silver*, *Crystal* (including roaming legendaries, Battle Tower, and Bug-Catching Contest `PARKBALL` captures)
  - **Gen 3:** *FireRed*, *LeafGreen*, *Ruby*, *Sapphire*, *Emerald*
- **Engine Battle Speed:** Leave Gen1Recomp's `battle speed` at **`1x`** — real-time windups, dodge bullseyes, and animations are tuned for `1x` wall-clock pacing.

---

## Core Features

### 1. Real-Time Overworld `FIELD` Combat

Wild and single trainer battles play directly on a surveyed biome stage (or synthetic Kanto/Johto/Hoenn landmark pad) with tilted 2.5D framing, upright outlined combat kits, oriented 3D bounding boxes (`OBB`), and real-time movement while the host engine remains authoritative over stats, type effectiveness, status, captures, and saves.

- **Real-Time Clock & Move Cross:** Every Pokémon cycles through **idle -> wind-up (tell) -> active -> recover -> idle** with no PP counters — move cadence is governed by power-scaled cooldowns, repeat-use heat pips, and combo links. Fire moves 1–4 immediately with **Up / Right / Left / Down** (or click the 4 Move Cross chips directly with the mouse).
- **Oriented Stance Bounding Boxes & Momentum:** Species-specific 3D OBBs (including wingspans and weapons like Farfetch'd's leek or Marowak's club) land physical strikes flush at the hull edge without sprite overlap. Full-body charges launched from across the arena (`> 84 px`) build **Run-Up Momentum** up to **`1.30x` damage** (`MOMENTUM!` / `TOP SPEED!`) with slipstream streaks, while predicted-miss contact strikes trigger a last-moment defender sidestep into an attacker whiff skid.
- **Timed Answers & Bullseye Counters:** During an incoming tell, a closing ring marks the answer zone and its golden **bullseye**:
  - **`[A]` Dodge:** Slip clear of the blow (`1.5 s` winded cooldown); a bullseye dodge guarantees evasion and opens a **`1.6 s` `1.35x` Counter Window** freeing any attacking move from cooldown.
  - **`[B]` Brace:** Raises a luminous Golden Shield Orb that cuts damage (`~33%` let through at zone edge, `~10%` on the bullseye) and rattles attacker stagger on perfect timing.
  - **Guard & Counter Moves:** Pressing **`Protect`**, **`Detect`**, **`Endure`**, **`Counter`**, or **`Mirror Coat`** during an incoming tell triggers it as an instant defensive answer.
- **Direct Clashes & Distance-Based Impact Zones:** Pressing any damaging move while an enemy projectile, beam, or rush is incoming fires directly into a **Clash** or **Intercept**:
  - **Beam Stand-Offs** (`Flamethrower`, `Ice Beam`, `Thunderbolt`, `Hyper Beam`, `Solar Beam`) lock mid-lane and duel on power × type effectiveness.
  - **Projectile Detonations** explode at the true world collision point `(ix, iy)` — fighters outside the blast radius take **`0` damage**, while fighters inside the outer shockwave take proximity-attenuated splash.
  - **Head-On Melee Clashes** sprint flat to center, crack with dual-type starbursts, and shove both fighters back; ranged shots meeting a melee charge trigger **`RUSH BROKEN`**.
- **`[C]` Tactical Cross & Biology Habitat Stances:** Holding **`L` / `R` / `C`** opens context-sensitive tactical calls:
  - **`C + Up` Habitat / Biology Stance:** Flyers bank into **`SOAR`** (Ground-immune), Water/amphibious dive into **`SUBMERGE`**, Grass/climbers leap into **`CANOPY`** or **`BRUSH`**, diggers tunnel into **`BURROW`**, Ghost/Psychic slip into **`PHASE`**, speedsters **`PROWL`**, and heavy tanks **`FORTIFY`** — enabling **`1.25x` `OPENING!` Ambushes** and elemental flush counters.
  - **`C + Right` Empowered `STRONG:<MOVE>`:** Heavy `1.30x` strike with bonus stagger break and `1.45x` knockback.
  - **`C + Left` `BACKSTEP` / `SPRINGBOARD`:** Grounded retreat or snare vault.
  - **`C + Down` Cover, Pillars & Smoke (`TAKE COVER` / `HIDE:PILLAR` / `INTO SMOKE`):** Dash behind breakable stage trees/rocks/boulders/crates with **Dynamic Cover Auto-Orbit**, shelter behind raised **`ICE_PILLAR` / `ROCK` spires**, or vanish into **`Smokescreen` / `Steam` clouds** to break lock-on.
- **Two-Layer Fight Endurance (`wear` + `breath`), Postures & Moods:**
  - Stamina splits into short-term **`breath`** (settles at safe spacing) and match-long **`wear`** (restored only by healing moves or resting on the bench while switched out).
  - Switch between **Aggressive**, **Kiting**, and **Defensive** postures at rest, while critical survivals, fury moves, and low-HP pinches ignite **`Enraged`** (`+15%` power & speed) or **`Determined`** (`0.60x` stagger taken, `0.90x` incoming damage).
- **Field Craft, Snares & Weather Headwinds:** String Shot / Vine Whip prop-to-prop **tripwires**, lateral **prop-slams**, sticky mud/sludge **mires**, wet-turf **Rime-Frost shackles**, and caster-driven **Weather Storm Headwinds** (`BLIZZARD GALE!`, `SAND GALE!`, `STORM GALE!`) that push exposed non-native foes upwind unless sheltered behind cover.
- **Cinematic Captures, Return Lasers & Slide-In Trainer Cameos:** Poké Balls track into a zooming capture shot with tension rings across all three shakes; fainted and recalled Pokémon lift off the turf in a crimson return laser back to their trainer's Poké Ball; trainers slide in on angled anime cameo cards without pausing combat.
- **Combo Book & 3-Page Trust Summary (`SELECT`):** Press **`SELECT`** on a Pokémon's Summary screen (`240×160` across Gen 1, Gen 2, and Gen 3) to inspect discovered 3-tier **Combo Chains** (`L2` / `L3`) and its 3-page **Trust, Nature & Mastery** profile.

### 2. 2.5D / 3D Expanded Overworld & Wild Expeditions

- **Expanded Towns, Routes & Real-Time 3D Landmarks:** Grown Hoenn/Kanto/Johto towns and routes with perspective Z-buffered 3D buildings, gyms, bridges, ships, fountains, and lighthouses, 47-state biome autotiles, and GBA location preview transition wallpapers.
- **Dedicated-Scale Party Followers:** Your lead Pokémon walks behind you scaled cleanly to trainer height (small, medium, and large tiers, while colossal species remain safely in their Poké Balls).
- **Wild Expeditions, Roadside Bosses & Villages:** Venture off-trail into untamed wilderness with Totem Alphas, Roadside Pincher Commanders, Ace Duelists, campfires, village shops, training clubs, quest journals, and nocturnal apex encounters (-65% night noise rate, +6 Lv evolved night predators).
- **Play Without Level Numbers:** Levels and raw HP digits stay hidden across battle, party, and summary screens (`<NAME> GOT STRONGER!`), paired with effort-based EXP options and non-cancelable **Mystery Evolution** sparks.

---

## Controls Summary (In `FIELD` Combat)

| Input | Context | Action |
| :--- | :--- | :--- |
| **Up / Right / Left / Down** *(or Mouse Click)* | Move Cross | Fire Move 1 / 2 / 3 / 4 immediately (clashes if an enemy attack is incoming) |
| **A** (`Z` / `Enter` / `Space`) | Incoming tell ring | **Dodge** (bullseye opens `1.6 s` `1.35x` Counter Window) |
| **B** (`X` / `Backspace`) | Incoming tell ring | **Brace** with Golden Shield Orb (cuts hit down to `~10%` on bullseye) |
| **B** (`X` / `Backspace`) | Your own wind-up | **Feint / Cancel** wind-up (baits early foe answers) |
| **B** (`X` / `Backspace`) | Neutral / waiting | Pause into **FIGHT / PKMN / ITEM / RUN** menu |
| **L / R / C** | Hold in combat | Open **Tactical Cross** (`Habitat Stance`, `STRONG:<MOVE>`, `BACKSTEP`, `TAKE COVER` / `HIDE:PILLAR` / `INTO SMOKE`) or **Posture Picker** at rest |
| **I / J / K / L** *(or Right Stick)* | Neutral play | Manual Pokémon footwork steering |
| **Select** (`Tab` / `Shift`) | Battle / Summary | Open **Combo Book** or flip **Summary** to the 3-page **Trust & Mastery** screen |

---

## Mod Options (`F10` Mod Manager -> `OPTIONS..` & Launcher Settings)

| Option | Default | Choices / Type | Description |
| :--- | :--- | :--- | :--- |
| **EXTRACT ASSETS** | `Off` | Button Toggle | Triggers a fresh on-device ROM asset extraction into `mod_cache/anime_realism/` with a live top-right progress bar, then auto-resets back to `Off` |
| **BATTLE STAGE** | `FIELD` | `FIELD` / `AUTO` | `FIELD` runs real-time overworld combat across Gen 1–3 (falls back to vanilla stock battles if `pmd_sky` is not imported); `AUTO` yields to stock screens |
| **ANSWER TIMING** | `NORMAL` | `RELAXED` / `NORMAL` / `HARD` / `EXPERT` | Width of the `[A]` Dodge and `[B]` Brace timing zone and bullseye |
| **DOUBLES AS SINGLES** | `Off` | Toggle | Converts double/partner/facility battles to 1v1 queuing so they run on `FIELD` (link battles stay stock) |
| **HIDE LEVELS** | `On` | Toggle | Hides numeric levels across UI and uses anime growth lines (`GOT STRONGER!`) |
| **FLOATING HP** | `Off` | Toggle | Attaches slim proportional world-space HP bars over active battlers |
| **MINI MOVE HUD** | `Off` | Toggle | Compact corner Move Cross layout |
| **BATTLE LOG BOX** | `Off` | Toggle | Classic bottom narration box alongside toast callouts |
| **EXP SYSTEM** | `EFFORT` | `EFFORT` / `HYBRID` / `CLASSIC` | Real-time pad effort EXP, effort + KO bonus, or vanilla KO-only EXP |
| **TRAINER CHALLENGES** | `ANIME RUN` | `ANIME RUN` / `ASK ON SIGHT` / `TALK ONLY` / `CLASSIC` | Controls how roadside NPC trainers initiate challenges |
| **FOE LEVEL SCALING** | `NORMALIZED` | `NORMALIZED` / `VANILLA` / `VARIED` / `HARD` | Scales wild and trainer matchups relative to your party |
| **MYSTERY EVOLUTION** | `On` | Toggle | Anime evolution sparks, trade-evolution progression, and proud refusal moments |
| **OVERWORLD SKIN** | `On` | Toggle | Enables the expanded 2.5D/3D overworld towns, routes, autotiles, and landmarks (automatically falls back to the vanilla game overworld unless all 5 Overworld DS ROMs are imported) |
| **PARTY FOLLOWER** | `On` | Toggle | Renders your lead Pokémon following behind you in the overworld |
| **OVERWORLD MINIMAP** | `On` | Toggle | Live corner minimap and route radar |
| **Live FIELD Boss & Encounter Battles** | `On` | Launcher Setting | Fight Pincher Commanders, Ace Duelists, and 1.28× Totem Alphas in live `FIELD` combat (`Off` = tactical overworld resolve) |
| **Route & Landmark Transition Wallpapers** | `On` | Launcher Setting | Shows GBA `240×160` location illustrations during outdoor route/cave transitions |

---

## License & Asset Notice

Copyright (c) 2026 **businessmachines02**. **All rights reserved.** ([`LICENSE`](LICENSE), [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).  
Official release archives are licensed strictly for personal, non-commercial play inside Gen1Recomp. Copying, extracting, modifying, redistributing, rehosting, or incorporating any code, systems, or original assets from **Anime Realism** into other mods or projects without prior written permission is prohibited.

Game characters, creature designs, music, sprites, and 3D models extracted on-device from user-supplied ROMs remain the property of **Nintendo**, **Creatures Inc.**, **GAME FREAK inc.**, **HAL Laboratory, Inc.**, and **Spike Chunsoft Co., Ltd.** No ROM images or ROM-derived game assets are distributed with this mod.

---

Developed by **businessmachines02**.
