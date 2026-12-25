# Exposure (Unofficial Marrow Port)

![Exposure gallery on standalone Marrow (Minecraft 26.4.1)](docs/cover.webp)

An **unofficial** standalone [Marrow](https://marrowmc.com) port of [Exposure](https://github.com/mortuusars/Exposure) (`v1.9.21`, MIT) by **mortuusars**, written in Blood for unmodified vanilla Minecraft `26.4.1`.

This project is **not** made by, endorsed by, or affiliated with mortuusars or upstream Exposure contributors. Original design, art, sounds, and translations belong to mortuusars and upstream contributors under the MIT License (see [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).

## Status

Released as **`v0.0.1`** (pre-release) for standalone Minecraft `26.4.1` (`sdk: "^0.3.9"`, requires Marrow `v0.3.10+` / post-`v0.3.9` `e2623128+` for `MarrowMC/marrow#858`). All Exposure gameplay systems are implemented and verified live with 100% standalone parity (excluding intentionally omitted external URL fetching and third-party loader integrations).

See [`PARITY.md`](PARITY.md) for the full item-by-item parity matrix.

## Features
- **Full live film photography loop:** Load B&W, Color, or High-Sensitivity film, flash, spyglass lens (`55-200mm`), and 19 glass-pane/projector filters into the 3D composite `Camera`. Frame shots through the viewfinder (vanilla HUD and crosshair hidden, zoom sensitivity scaling, composition guides, shutter speeds `1/500` to `1"`, self-timer, and temporary lightmap brightness boost that leaves `options.txt` `gamma` untouched).
- **Real pre-HUD capture & imaging:** Async Renderpearl framebuffer readback (`Gpu.capture_world_request`/`poll`), pure-Blood film pipeline, Floyd-Steinberg dithering to `map_colors` / `map_colors_plus`, true-color 3-channel RGB trichrome (`Chromatic Sheet` and `/exposure debug expose_rgb`), RLE compression, and quota-limited chunked multiplayer sync.
- **Selfies & Camera Stands:** Handheld selfie mode (`F5` or `Selfie` button) and 3D `Camera Stand` with detached viewfinder, captured mouse look, redstone triggering, gravity, boat riding, and `Camera (Stand)` attachments.
- **Developing, Lightroom & aging:** All 17 recipes (6 `marrow:custom_crafting`, including film developing, copying, and `photograph_aging`), distinct `mundane`/`awkward`/`thick` potion tints, and `Lightroom` with live 2D film preview, `PortBus` I/O, comparator output, and chromatic printing under tinted glass.
- **Viewing & display everywhere:** `PhotographScreen` and `FilmFrameInspectScreen` (with negative mode), live `64x64` hover tooltip thumbnails, first-person map-style held photographs (2-hand, dual 1-hand, and `Stacked Photographs` with peeking backing cards), `1x1`/`2x2`/`3x3` `Photograph Frame` and `Glass Photograph Frame` (synced 6-way thin hitboxes, pick-block, punch-to-pop/break with zero dupe), and optional vanilla `Item Frame` / fullbright `Glow Item Frame` rendering (toggle `Photos in item frames` in `Exposure Settings`).
- **Albums & vanilla Lecterns:** Editable 2-page parchment `Photo Album` with notes and signing (`Signed Album` with glint), placeable on vanilla `Lectern` blocks with synced page turns, comparator output, and `Take Book`.
- **Sandboxed PNG & palette exports:** Auto-export viewed photographs, `/exposure export id|all|stop`, and `/exposure palette export <palette> json|png <path>` write strictly inside `<gameDir>/exports/exposure/` with an `Exports` folder button in `Exposure Settings`.
- **Data, audio & localization:** 5 vanilla chest loot injections, 29 advancements (14 adventure + 15 recipe, 4 `MCRT` triggers), 3 custom stats, 36 sound events (31 `.ogg`), 27 tags (`include_c_tags: true`), and 15 locales.

## Security Notes
- **No external URL fetching:** Upstream `UrlCaptureTask` and `Supporters.query()` are intentionally omitted.
- **Sandboxed local files only:** `Interplanar Projector` and `/exposure load` read local PNGs strictly under `<gameDir>/config/exposure/`. Exports write strictly under `<gameDir>/exports/exposure/` (`.png` with magic-byte check, `.json`), rejecting path traversal, URLs, symlinks, and reserved filenames.

## Verification (Minecraft `26.4.1`)
- `marrow check . --strict-wiring`: passed (`0` violations, 1 package, 12 edges).
- `marrow test .`: `18/18` passed on `snap-e2623128` (includes `SimHost` live capture, export sandbox, respawn potion-tint re-sync, plain-entity combat damage, detached stand look, lectern album, 2,000-op slot-click conservation, RLE fuzz, and chunked-net anti-exploit).
- `marrow fuzz` (`snap-e2623128`, `marrow 0.3.9`): `0` traps, `0` violations on seed `0x6D6172726F77` (`--fault-rate 0.05`, `200 x 100 = 20,000` steps, `2/2` blocks fuzzed); also passed seed `0x4558504F` (`--fault-rate 0.25`, `20,000` steps) on `snap-22ea7d81`.
- `tests/e2e/01_full_loop_720p.json`: `853/853` passed unmodified with `relaunch=true` on `snap-e2623128` (direct 113-char anvil rename take with no workaround, 12 exported files, traversal refusal, survival break zero-dupe, pick-block, `Camera Stand` boat riding, `options.txt` `gamma:0.5` untouched, and full relaunch persistence; one earlier attempt exited `139` before world load on relaunch and passed cleanly on rerun).
- `tests/e2e/02_ultrawide_3440x1440.json`: `221/221` passed at `3440x1440` (`guiScale: 3`, `snap-40b25370`), including palette JSON/PNG export, traversal refusal, and `Camera Stand` boat riding.
- `tests/e2e/03_audio_sfx.json`: `61/61` passed (silent OpenAL wave capture, `17.37 s`, mean `-41.2 dB`, max `-7.8 dB`, `snap-40b25370`).
- `marrow check exposure-0.0.1.marrow --sandbox --allow-files --allow-input-write`: passed (`0` violations on `snap-e2623128`, `MarrowMC/marrow#861`).

## Build & Test

```sh
marrow check . --strict-wiring
marrow test . --sdk <path-to-marrow-sdk> --db <temp-db>
marrow fuse --compile . -o exposure.clot --mc 26.4.1 --sdk <path-to-marrow-sdk> --db <temp-fuse-db> --release
```

## License

MIT License. See [`LICENSE`](LICENSE), [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM), and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
