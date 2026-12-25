# Changelog

All notable changes to this unofficial Marrow port of Exposure are documented here.

## Unreleased

Not yet tagged or released (`BLOCKED_ON_CORE` pending `GAP-EXP-00` through `GAP-EXP-08`).

### Highlights
- Initial standalone Marrow working slice of `mortuusars/Exposure` `v1.9.21` (`6b757575c097165fd7526185c86c8b4ba71b6391`) for Minecraft `26.4.1` (Marrow SDK `^0.3.7`, Blood `0.0.22`).

### Content & Gameplay
#### Improvements
- Added `lightroom` (16 blockstate variants, `PortBus` I/O, comparator output, save/reload) and `flash` (light level 15, 8-tick lifetime).
- Added all 19 items (16 in the `exposure:exposure` creative tab, 3 hidden), including the 3D composite `camera` model, `MITD` film bars, and `MITX_FLAG_NO_REEQUIP_ANIM`.
- Added `photograph_frame`, `glass_photograph_frame` (1x1, 2x2, 3x3, 6 facings, 4-way rotation, glowing, 32-entry LRU dynamic RGBA8 texture cache), and `camera_stand` (3D tripod with mounted 3D camera and attachments GUI).
- Migrated 17 recipes (6 `marrow:custom_crafting` with display metadata), 5 vanilla chest loot injections, 14 adventure and 15 recipe advancements, 4 `MCRT` triggers, 3 custom stats, 36 sound events (31 `.ogg`), 27 tags, 22 `exposure` data files, and 15 locales.
- Added declarative Brigadier `/exposure` and `/shader` commands and a 4-tab native config screen.

#### Bug fixes
- Fixed upstream Fabric's `photograph_copying_black_and_white` recipe ingredient typo (`minecraft:potion` -> `exposure:photograph`) to match upstream NeoForge.

### Rendering, UI & Security
#### Improvements
- Implemented all 19 post-effect filters in one clean-room Vulkan 1.1 SPIR-V shader (`shaders/exposure_filter.frag`).
- Rebuilt all 8 GUIs and HUD overlays natively with `kit_vanilla` pixel-art bevels.
- Implemented pure-Blood palettes, dithering, trichrome compositing, RLE codec, PNG decode/encode, and quota-limited chunked networking.
- Omitted upstream `UrlCaptureTask` and `Supporters.query()`; restricted local PNG loading to `<gameDir>/config/exposure/` with traversal and reserved-name rejection.
