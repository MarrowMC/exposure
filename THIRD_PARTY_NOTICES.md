# Third-Party Notices and Attribution

This repository is an **unofficial Marrow port** of **Exposure**. It is not made by, endorsed by, or affiliated with `mortuusars` or the upstream Exposure contributors.

## Upstream Project

- **Name:** Exposure
- **Author:** `mortuusars` and upstream contributors
- **Repository:** https://github.com/mortuusars/Exposure
- **Branch / Version:** `1.21.1` (`mod_version=1.9.21`, 2026-11-09)
- **Pinned Commit SHA:** `6b757575c097165fd7526185c86c8b4ba71b6391`
- **License:** MIT (`Copyright (c) 2025 mortuusars`)
- **Upstream License Blob SHA:** `1177eaaf99127408d2eaa2f53e9cfa7ea2f76165` (preserved verbatim in `LICENSE-UPSTREAM`)
- **Modrinth:** https://modrinth.com/mod/exposure (`hB899VmG`)
- **CurseForge:** https://www.curseforge.com/minecraft/mc-mods/exposure (`871755`)

## Imported Upstream Assets and Data

All imported static assets and data files come from `mortuusars/Exposure` at commit `6b757575c097165fd7526185c86c8b4ba71b6391` under the MIT License. A recursive scan confirmed zero nested `LICENSE*`, `CREDITS*`, `NOTICE*`, or non-permissive asset notices, and zero copyright/CC-BY tags in PNG chunks or Ogg Vorbis stream headers.

- `assets/exposure/icon.png` (from `common/src/main/resources/icon.png`)
- `assets/exposure/textures/block/*`, `textures/item/*` (including `interplanar_projector_active.png.mcmeta`), `textures/photograph/*`, `textures/exposure/*` (40 bundled `56x56` exposure PNGs)
- `assets/exposure/textures/gui/viewfinder/*`, `textures/gui/filter/*`, `textures/gui/sprites/*`, `textures/gui/lightroom_film_overlays.png`, `textures/gui/film_frame_inspect.png`
- `assets/exposure/models/block/*`, `models/item/*` (legacy `1.21.1` `overrides` and `render_type` keys removed for Minecraft `26.4.1`)
- `assets/exposure/blockstates/{lightroom,flash}.json`
- `assets/exposure/sounds.json` and 31 `.ogg` sound files under `assets/exposure/sounds/` (note: `misc/bsod.ogg` carries `TXXX=online-audio-converter.com` in its Vorbis header and is shipped under the upstream MIT repository license)
- `assets/exposure/lang/*.json` (15 locales; `U+2014` em dashes normalized to ASCII `-` to satisfy repository style rules, plus `block.exposure.flash` and `key.category.exposure.exposure` keys added)
- `data/exposure/exposure/{color_palette,filter,lens}/*.json`, `data/exposure/tags/**`, `data/minecraft/tags/**`, `data/exposure/loot_table/blocks/lightroom.json`, `data/exposure/recipe/*.json` (migrated to `26.4.1` and `marrow:custom_crafting`), `data/exposure/advancement/**` (migrated to `26.4.1` and Marrow `MCRT` triggers)

## Excluded Upstream Files

- All Java source files, Gradle wrappers/scripts, Mixin configs, access wideners, and Fabric/NeoForge/Create/KubeJS/JEI/Jade/Easy Anvils/Shoulder Surfing/RealCamera integration files (all Blood code in this repository is written clean-room for standalone Marrow).
- `assets/exposure/textures/gui/{album,camera_attachments,item_list,item_rename,lightroom}.png` and `textures/gui/jei/*` (container panels are rendered natively with Marrow `kit_vanilla` and integer-pixel 9-slice bevels to avoid bundling Mojang-derived container sheets).
- `assets/exposure/blockstates/{photograph_frame,glass_photograph_frame}_{small,medium,large}.json` (entity-only models, not registered blocks in `26.4.1`).
- `assets/minecraft/shaders/program/exposure_color_processor.{fsh,json}` and `assets/exposure/shaders/post/*.json` (replaced by the clean-room GLSL 450 `shaders/exposure_filter.frag` compiled to SPIR-V for Renderpearl `Gpu.post_pass`, using the exact upstream filter uniform values).
- Upstream `Supporters` remote GitHub UUID fetch and `UrlCaptureTask` arbitrary HTTP(S) image fetching (intentionally excluded for security and offline safety).

## Additional Credits

- `hsluv-java` (MIT) and `MapMipMapMod` by Jalvaviel / `bravely-beep` are credited in upstream `mortuusars/Exposure` comments; this port does not copy their code and implements its color math, Floyd-Steinberg dithering, and highlight redistribution clean-room in Blood.
