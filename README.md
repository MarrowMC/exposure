# Exposure (Unofficial Marrow Port)

![Exposure gallery on standalone Marrow (Minecraft 26.4.1)](docs/cover.webp)

An **unofficial** standalone [Marrow](https://marrowmc.com) port of [Exposure](https://github.com/mortuusars/Exposure) (`v1.9.21`, MIT) by **mortuusars**, written in Blood for unmodified vanilla Minecraft `26.4.1`.

This project is **not** made by, endorsed by, or affiliated with mortuusars or upstream Exposure contributors. Original design, art, sounds, and translations belong to mortuusars and upstream contributors under the MIT License (see [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).

## Status

All Exposure gameplay systems (`GAP-EXP-00` through `GAP-EXP-08`) are implemented and verified live on standalone Minecraft `26.4.1` (`sdk: "^0.3.8"`). The `v0.0.1` release tag is held briefly pending one 3-line zero-ABI Marrow host fix (`GAP-EXP-09` in `Mc264HeldCanvas.onAnvilSlotChanged`, which throws `StringIndexOutOfBoundsException` when taking a `> ~68`-character renamed item out of a vanilla anvil while the text box is scrolled past index 50).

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
- `marrow test .`: `18/18` passed on `snap-40b25370` (includes `SimHost` live capture, export sandbox, respawn potion-tint re-sync, plain-entity combat damage, detached stand look, lectern album, 2,000-op slot-click conservation, RLE fuzz, and chunked-net anti-exploit).
- `marrow fuzz` (on `snap-22ea7d81`, `marrow 0.3.9`): `0` traps, `0` violations across `40,000` total steps (`0x6D6172726F77` at `--fault-rate 0.05` and `0x4558504F` at `--fault-rate 0.25`, `200 x 100` each, `2/2` blocks fuzzed).
- `tests/e2e/01_full_loop_720p.json`: `851/851` passed with `relaunch=true` on `snap-40b25370` in a scratch probe pressing `Home` before taking the 113-char anvil output (verifying all 113 chars on the server, 10 exported PNGs, survival break zero-dupe, pick-block, and full relaunch persistence; the committed scenario omits `Home` and reproduces `GAP-EXP-09` until the host fix lands).
- `tests/e2e/02_ultrawide_3440x1440.json`: `221/221` passed at `3440x1440` (`guiScale: 3`), including palette JSON/PNG export, traversal refusal, and `Camera Stand` boat riding.
- `tests/e2e/03_audio_sfx.json`: `61/61` passed (silent OpenAL wave capture, `17.37 s`, mean `-41.2 dB`, max `-7.8 dB`).
- `marrow check exposure-0.0.1.marrow --sandbox --allow-input-write`: reports only the policy denial on `.Files` (`cli/sandbox.blood:1287` currently denies `.Files` unconditionally with no `--allow-files` flag); zero code or archive violations.

## Build & Test

```sh
marrow check . --strict-wiring
marrow test . --sdk <path-to-marrow-sdk> --db <temp-db>
marrow fuse --compile . -o exposure.clot --mc 26.4.1 --sdk <path-to-marrow-sdk> --db <temp-fuse-db> --release
```

## License

MIT License. See [`LICENSE`](LICENSE), [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM), and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
