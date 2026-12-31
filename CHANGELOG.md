# Changelog

All notable changes to this unofficial Marrow port of Exposure are documented here.

## 2026-12-31 v0.0.2

### Lightroom

#### Improvements

- The dyes that each kind of print needs can be set in the config, as upstream: black and white, color, and chromatic red, green and blue. The defaults are unchanged. ([#9](https://github.com/MarrowMC/exposure/pull/9))

**Full Changelog**: https://github.com/MarrowMC/exposure/compare/v0.0.1...v0.0.2

## 2026-12-26 v0.0.1

### Highlights
- Complete standalone Marrow port of `mortuusars/Exposure` `v1.9.21` (`6b757575c097165fd7526185c86c8b4ba71b6391`) for Minecraft `26.4.1` (Marrow SDK `^0.3.9`, Blood `0.0.22`), with the full live capture, develop, print, display, album, lectern, and PNG export loop.

### Photography, Camera & Rendering
#### Improvements
- Wired async pre-HUD Renderpearl framebuffer capture (`Gpu.capture_world_request` / `capture_world_poll`) for handheld cameras, mounted `Camera Stand`s (operator and redstone-triggered), `/exposure expose`, and `/exposure debug expose_rgb`.
- Added upstream-accurate single-channel R/G/B extraction for true-color trichrome (`Chromatic Sheet` and `expose_rgb`) and an exact 24-bit 4096-entry RGB cache in Floyd-Steinberg dithering.
- Wired detached `Camera Stand` viewfinder with captured mouse look (`Input.take_captured_look`), handheld selfie mode (`F5` and `Selfie` button, wall-clamped), waist-level viewfinder, zoom mouse-sensitivity scaling, and full vanilla HUD/crosshair suppression.
- Added temporary `Gpu.set_lightmap_brightness` boost for slow shutter speeds, high-sensitivity film, and flash without modifying `options.txt` `gamma`.
- Wired dynamic RGBA8 rendering in 2D screens (`Ui.draw_gpu_tex`, including negative previews) and hover tooltips (`TOOLTIP_CMD_BLIT_GPU_TEX` for photographs, aged photographs, and stacked photographs).
- Wired first-person map-style held photographs (`Gpu.set_held_canvas`, 2-hand, dual 1-hand, and up to 3 peeking backing cards for `Stacked Photographs`) and optional vanilla `Item Frame` / fullbright `Glow Item Frame` rendering (`Gpu.set_item_frame_canvas`).
- Added distinct `mundane`, `awkward`, and `thick` developing-potion tints (`Ui.set_potion_color_override`), re-applied automatically on world swap and respawn.
- Tightened `viewfinder.png` opening alignment to integer multiples of 16 using the inner `240x240` recessed bezel so all four edges blend cleanly into the matte.

### Entities, Blocks, UI & Exports
#### Improvements
- Restored `ENT_NON_LIVING` on all 3 entities (`photograph_frame`, `glass_photograph_frame`, `camera_stand`) and added `HOOK_COMBAT_DAMAGE` (punch to pop photo then break frame; wobble then break stand, zero dupe), synced 6-way thin `1x1`/`2x2`/`3x3` AABBs, `getPickResult()`, and `camera_stand` gravity + boat riding (`ENT_CAN_RIDE_BOAT`).
- Added vanilla `Lectern` support for `album` and `signed_album` (`MITX_FLAG_LECTERN_BOOK`, `marrow:page_count` 2-page spreads, synced page turns, comparator output, and `Take Book`).
- Added `MIT2` `max_anvil_name_len = 150` on `interplanar_projector`, `broken_interplanar_projector`, `photograph`, and `aged_photograph`.
- Wired sandboxed `Files.write_export` under `<gameDir>/exports/exposure/` for auto-exporting viewed photos, `/exposure export id|all|stop`, and `/exposure palette export` (JSON/PNG, greedy path arg, traversal refusal), plus an `Exports` folder button in `Exposure Settings`.
- Added `Photos in item frames`, `Auto-export viewed PNGs`, and `Tint developing potions` toggles in `Exposure Settings`, and `include_c_tags: true` in `marrow.blood`.

#### Bug fixes
- Saved `Exposure Settings` changes immediately and guarded `on_config_reload` from overwriting unsaved edits.
- Fixed upstream Fabric's `photograph_copying_black_and_white` recipe ingredient typo (`minecraft:potion` -> `exposure:photograph`) to match upstream NeoForge.
