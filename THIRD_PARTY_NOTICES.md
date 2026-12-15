# Third-Party Notices & Asset Provenance

## 1. Original Mod Source Code & Systems

Original Lua code, combat/overworld/importer systems, and documentation in **Anime Realism** are copyright (c) 2026 `businessmachines02`. **All rights reserved.** See [`LICENSE`](LICENSE) for personal-use terms; copying, redistribution, rehosting, or derivative mods are prohibited without prior written permission.

## 2. User-Supplied Game Assets (Never Distributed)

Distributed archives (`anime_realism-X.Y.Z.zip`) contain **zero** ROM images and **zero** ROM-derived sprites, portraits, battlefield floors, props, HUD sheets, 3D models, or soundtrack audio.

All game assets from the following titles are extracted locally on the player's own device into their private `mod_cache/anime_realism/` directory from legally obtained, already-decrypted cartridge dumps supplied via Gen1Recomp's **Mod Menu -> `Details` -> `Imported files`**:

- *Pokémon Mystery Dungeon: Explorers of Sky* (Nintendo DS) — (c) Nintendo / Creatures Inc. / GAME FREAK inc. / Spike Chunsoft Co., Ltd.
- *Pokémon Ranger*, *Pokémon Ranger: Shadows of Almia*, and *Pokémon Ranger: Guardian Signs* (Nintendo DS) — (c) Nintendo / Creatures Inc. / GAME FREAK inc. / HAL Laboratory, Inc.
- *Pokémon Black Version 2* and *Pokémon White Version 2* (Nintendo DS) — (c) Nintendo / Creatures Inc. / GAME FREAK inc.
- *Pokémon HeartGold Version* and *Pokémon SoulSilver Version* (Nintendo DS) — (c) Nintendo / Creatures Inc. / GAME FREAK inc.
- *Pokémon FireRed Version*, *Pokémon LeafGreen Version*, and *Pokémon Emerald Version* (Game Boy Advance) — (c) Nintendo / Creatures Inc. / GAME FREAK inc.

No console cryptographic keys or DRM-circumvention routines are included in this repository or its release archives.

## 3. Packaged Non-ROM Visual Effects & UI Graphics

The production archive ships only the following non-Nintendo runtime sprite sheets:

- **2D Action & Elemental VFX Sprite Sheets** (`assets/animations/baked/{slash*,water*,flame*,elec*,smoke*,poisonsmoke*,windslashes*,ultimateslash*}.png` and `assets/general/dust/VFX{1..4}/sprite-sheet.png`): Baked runtime flipbook sheets derived from licensed commercial 2D game VFX packs. Raw source files (`.psd`, `.moho`, `.spine`, `.ai`, `.eps`, `.aseprite`) are excluded from distribution and may not be extracted or redistributed standalone outside packaged builds of this mod.
- **Fight Notification Icons & Procedural Props** (`assets/general/notify/notify.png`, `assets/general/shield/1..5.png`, and procedural pixel furniture in `assets/general/overworld/props/ccc_{center_counter,center_pc,lounge_sofa,lounge_bookshelf}.png`): Authored/generated for Anime Realism.
- **HUD Bitmap Fonts & Synthesized Audio Cues** (`field/gen3/pixfont.lua`, `field/gen3/answers_fx.lua`): Original pure-Lua glyph tables and procedural waveform synthesis.
