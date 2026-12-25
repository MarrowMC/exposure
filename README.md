# Exposure (Unofficial Marrow Port)

![Exposure on standalone Marrow (Minecraft 26.4.1)](docs/cover.webp)

An **unofficial** standalone [Marrow](https://marrowmc.com) port of [Exposure](https://github.com/mortuusars/Exposure) (`v1.9.21`, MIT) by **mortuusars**, written in Blood for unmodified vanilla Minecraft `26.4.1`.

This project is **not** made by, endorsed by, or affiliated with mortuusars or upstream Exposure contributors. Original design, art, sounds, and translations belong to mortuusars and upstream contributors under the MIT License (see [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).

## Status: Blocked on Marrow Core (Unreleased)

This repository holds a verified, **untagged** working slice targeting Marrow SDK `^0.3.7` (`snap-bb690a97`). It is **not** yet released as `v0.0.1` because several Marrow core primitives are still missing (`GAP-EXP-00` through `GAP-EXP-08`). Missing features fail closed honestly with no fake pixels or silent item loss.

See [`PARITY.md`](PARITY.md) for the full item-by-item parity matrix.

### Working Today
- **Blocks & items:** `lightroom` (16 blockstates, `PortBus` I/O, comparator, save/reload), `flash` (light 15, 8-tick lifetime), and all 19 items (16 in the `Exposure` creative tab, 3 hidden), including the 3D composite `camera` model and `MITD` film progress bars.
- **3D entities:** `photograph_frame` and `glass_photograph_frame` (1x1, 2x2, 3x3, 6 facings, 4-way rotation, glowing, dynamic RGBA8 photo quads via `Gpu.texture_upload_rgba8`), and `camera_stand` (3D tripod with mounted 3D camera and `Camera (Stand)` attachments GUI).
- **19 SPIR-V filters:** All 19 upstream post-effect filters run through one clean-room Vulkan 1.1 SPIR-V shader (`shaders/exposure_filter.frag`) via `Gpu.post_pass`.
- **Imaging & networking:** Pure-Blood 256-color palettes (`map_colors`, `map_colors_plus`), pixel effects, dithering, trichrome compositing, RLE codec with bomb rejection, PNG decode/encode, and chunked C2S/S2C transfer with quota and rate limits.
- **8 native pixel-art GUIs/HUDs:** Viewfinder overlay, camera controls, camera attachments, lightroom, photograph/frame inspector (renders all 40 bundled `56x56` exposures), 2-page album (edit/sign/view), film-roll rename, and 4-tab config screen (`/exposure config` and Mod Menu).
- **Data & audio:** 17 recipes (6 `marrow:custom_crafting` with display metadata), 5 vanilla chest loot injections, 29 advancements (14 adventure + 15 recipe), 4 `MCRT` triggers, 3 stats, 36 sound events (31 `.ogg`), 27 tags, and 15 locales.
- **Commands:** Declarative Brigadier `/exposure` and `/shader` trees.

### Waiting on Marrow Core
- **`GAP-EXP-00`:** Host `Mc264FluidsClient` duplicate `NoopRenderer::new` singleton crash when registering 2 or more `ENT_NON_LIVING` entities (temporary boot guard in `defs.blood`).
- **`GAP-EXP-01`:** Client pre-HUD world framebuffer RGBA8 readback (shutter currently fires SFX, flash, animation, and cooldown without fabricating pixels or consuming film).
- **`GAP-EXP-02`:** Dynamic RGBA8 texture drawing in 2D `Ui` and item tooltips (dynamic photos currently render in 3D frames; 2D shows the 40 bundled textures).
- **`GAP-EXP-03`:** Live `Gpu.set_camera` (selfie, waist-level, camera stand), zoom mouse-sensitivity scaling, stand look capture, and vanilla crosshair/HUD suppression.
- **`GAP-EXP-04`:** Sandboxed client export writes for PNG/JSON (`/exposure export`, `/exposure palette export`, auto-export).
- **`GAP-EXP-05`:** `MarrowPlainEntity` `hurtServer` forwarding to `HOOK_COMBAT_DAMAGE`, dynamic 6-way thin `1x1`/`2x2`/`3x3` AABBs, pick-block result, and stand gravity/boat riding.
- **`GAP-EXP-06`:** First-person map-style held photograph rendering and vanilla `ItemFrame` rendering.
- **`GAP-EXP-07`:** Vanilla `Lectern` custom book support for `album` and `signed_album`.
- **`GAP-EXP-08`:** Extended anvil rename limit (`150` chars) for `interplanar_projector`, distinct `mundane`/`awkward`/`thick` potion tints, and capture-time lightmap gamma offset.

## Security Notes
- **No external URL fetching:** Upstream `UrlCaptureTask` and `Supporters.query()` are intentionally omitted.
- **Sandboxed local images only:** `interplanar_projector` and `/exposure load` read local PNGs strictly under `<gameDir>/config/exposure/` via Marrow's `Files.read` capability, rejecting URLs, path traversal, and reserved filenames.

## Verification (on `snap-bb690a97`, MC `26.4.1`)
- `marrow check . --strict-wiring`: passed (0 violations)
- `marrow test .`: `16/16` passed (including `SimHost`, 2,000-op randomized slot-click conservation, locked-camera anti-dupe, RLE fuzz, and chunked-net anti-exploit checks)
- `tests/e2e/01_working_slice_720p.json`: `316/316` passed (`relaunch=true`)
- `tests/e2e/02_ultrawide_3440x1440.json`: `112/112` passed
- `tests/e2e/03_audio_sfx.json`: `59/59` passed (silent OpenAL wave capture, mean `-41.6 dB`, max `-6.6 dB`)

## Build & Test

```sh
marrow check . --strict-wiring
marrow test . --sdk <path-to-marrow-sdk> --db <temp-db>
marrow fuse --compile . -o exposure.clot --mc 26.4.1 --sdk <path-to-marrow-sdk> --db <temp-fuse-db> --release
```

## License

MIT License. See [`LICENSE`](LICENSE), [`LICENSE-UPSTREAM`](LICENSE-UPSTREAM), and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
