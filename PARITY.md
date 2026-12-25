# Exposure Parity Matrix

- **Upstream:** [`mortuusars/Exposure`](https://github.com/mortuusars/Exposure) `v1.9.21` (commit `6b757575c097165fd7526185c86c8b4ba71b6391`, MIT)
- **Target:** Standalone Marrow (`sdk: "^0.3.8"`, `blood 0.0.22`), unmodified vanilla Minecraft `26.4.1`
- **Verified snapshot:** `snap-40b25370` (`marrow 0.3.8`/`v0.3.9`, `SDK_SCHEMA_HASH = 0x4300B5E946B6B30F`); `marrow fuzz` also verified on `snap-22ea7d81` (`marrow 0.3.9`, `0xCFFF218DBBE7C501`)
- **Mod-side implementation:** **100% complete** (all 9 prior core gaps `GAP-EXP-00..08` are wired and verified live)
- **Release status:** **`BLOCKED_ON_CORE`** (untagged; held solely on `GAP-EXP-09`, a 3-line zero-ABI host fix in `Mc264HeldCanvas.onAnvilSlotChanged` for taking `> ~68`-char anvil-renamed items without crashing `EditBox.updateTextPosition`)

Status tags:
- `done` - Implemented in Blood/assets and verified live on Minecraft `26.4.1`.
- `blocked:GAP-EXP-09` - Mod-side `MIT2` `max_anvil_name_len = 150` is wired and server-side 113-char rename is verified; waiting on the 3-line host `EditBox.moveCursorToStart(false)` fix in `Mc264HeldCanvas.java:579`.
- `n/a-security` - Intentionally omitted for security (no arbitrary external URL fetching, no remote telemetry/queries, no path traversal).
- `n/a-compat` - Third-party loader/mod integration outside standalone Marrow (Forge/NeoForge/Fabric/Create/JEI/EMI/KubeJS/Bugger).

---

## 1. Blocks & Block Entities (2 / 2)

| Upstream ID | Status | Notes |
|---|---|---|
| `exposure:lightroom` | `done` | 16 explicit blockstate variants (`facing` x `printing` x `refracted`), wood sound, hardness `2.5`, axe-mineable, 7-slot inventory, B&W / color / chromatic printing, light-level check, `PortBus` hopper I/O, comparator output, save/reload persistence, `marrow fuzz` clean. |
| `exposure:flash` | `done` | Invisible, replaceable, non-colliding, waterloggable, light level `15`, unbreakable, 8-tick server lifetime, `marrow fuzz` clean. |

## 2. Items (19 / 19; 16 in `exposure:exposure` tab, 3 hidden)

| Upstream ID | In Tab | Status | Notes |
|---|---|---|---|
| `exposure:camera` | yes | `done` | 3D `minecraft:select` + `minecraft:composite` item model (`custom_model_data`, incl. visible flash/lens/filter parts), `MITX_FLAG_NO_REEQUIP_ANIM`, optional `MITD` film bar, 4 attachment slots, real async pre-HUD capture, selfie mode, self-timer, shutter speeds, cooldown, SFX, flash. |
| `exposure:black_and_white_film` | yes | `done` | `MITD` exposure progress bar, `MCP1` frame list, easy rename screen, single-channel RGB separation with R/G/B glass panes. |
| `exposure:color_film` | yes | `done` | `MITD` exposure progress bar, `MCP1` frame list, easy rename screen. |
| `exposure:high_sensitivity_black_and_white_film` | yes | `done` | `MITD` bar + temporary `Gpu.set_lightmap_brightness` boost (leaves `options.txt` `gamma` untouched). |
| `exposure:high_sensitivity_color_film` | yes | `done` | `MITD` bar + temporary `Gpu.set_lightmap_brightness` boost (leaves `options.txt` `gamma` untouched). |
| `exposure:developed_black_and_white_film` | yes | `done` | Lightroom B&W and chromatic printing with live 2D preview. |
| `exposure:developed_color_film` | yes | `done` | Lightroom color printing with live 2D preview. |
| `exposure:photograph` | yes | `done` | Live 2D `Ui.draw_gpu_tex`, hover tooltip `TOOLTIP_CMD_BLIT_GPU_TEX`, 1-hand/2-hand held map canvas (`Gpu.set_held_canvas`), 3D frames, vanilla `ItemFrame`/`GlowItemFrame` (`Gpu.set_item_frame_canvas`), and `MIT2` `max_anvil_name_len = 150` (see `GAP-EXP-09` for anvil take). |
| `exposure:aged_photograph` | yes | `done` | Crafted via `photograph_aging` (`marrow:custom_crafting`), aged paper border/overlay, 2D/tooltip/held/frame rendering, `max_anvil_name_len = 150`. |
| `exposure:stacked_photographs` | yes | `done` | Configurable stack cap (default `16`), stack/unstack/view, 2-hand/1-hand held canvas with up to 3 peeking backing cards, tooltip thumbnail of top photo. |
| `exposure:chromatic_sheet` | no | `done` | Hidden intermediate for 3-channel (R/G/B) chromatic Lightroom printing; right-click combines into a true-color trichrome `exposure:photograph`. |
| `exposure:album` | yes | `done` | Editable 2-page spread, live dynamic photos + notes, signing, `MITX_FLAG_NO_REEQUIP_ANIM`, `MITX_FLAG_LECTERN_BOOK` + `marrow:page_count` (2-page spreads) on vanilla `Lectern`. |
| `exposure:signed_album` | no | `done` | Read-only signed album, dynamic glint (`BAR_FLAG_FOIL_WHEN_POSITIVE`), `MITX_FLAG_LECTERN_BOOK` + `marrow:page_count`, comparator output, page turn, `Take Book`, save/reload persistence. |
| `exposure:interplanar_projector` | yes | `blocked:GAP-EXP-09` (URL `n/a-security`) | Sandboxed local PNGs under `config/exposure/` via `Files.read` (rejects URLs and traversal). `MIT2` `max_anvil_name_len = 150` wired; taking `> ~68`-char anvil output waits on host `GAP-EXP-09`. |
| `exposure:broken_interplanar_projector` | no | `blocked:GAP-EXP-09` | BSOD filter/overlay + `broken_interplanar_projector_fixing` recipe. `MIT2` `max_anvil_name_len = 150` wired; waits on host `GAP-EXP-09`. |
| `exposure:photograph_frame` | yes | `done` | Places 1x1 / 2x2 / 3x3 wooden frame (6 facings, 4-way rotation, glowing). |
| `exposure:glass_photograph_frame` | yes | `done` | Places 1x1 / 2x2 / 3x3 borderless-when-filled glass frame (6 facings, 4-way rotation, glowing). |
| `exposure:camera_stand` | yes | `done` | Places 3D tripod stand; mounts/removes 3D `exposure:camera` (with visible attachments); detached viewfinder, look capture, redstone trigger, gravity, boat riding. |
| `exposure:lightroom` | yes | `done` | Block item for `exposure:lightroom`. |

## 3. Entities (3 / 3, all `ENT_NON_LIVING`)

| Upstream ID | Status | Notes |
|---|---|---|
| `exposure:photograph_frame` | `done` | `ENT_NON_LIVING`, synced 6-way thin `1x1`/`2x2`/`3x3` AABB (`entity_set_aabb`), `getPickResult()` (`entity_set_pick_item`), `HOOK_COMBAT_DAMAGE` (1st punch pops photo, 2nd breaks frame, zero dupe), support check, 64-entry LRU RGBA8 cache, 1:1 `SAVE_KEY_WORLD` respawn. |
| `exposure:glass_photograph_frame` | `done` | Same as `photograph_frame` with `ENT_NON_LIVING` restored and borderless photo display when filled. |
| `exposure:camera_stand` | `done` | `ENT_NON_LIVING \| ENT_SUMMONABLE \| ENT_PUSHABLE \| ENT_CAN_RIDE_BOAT` (gravity enabled), live position sync for falling/boat riding, `getPickResult()`, `HOOK_COMBAT_DAMAGE` (wobble then break dropping mounted camera + stand with zero dupe), detached viewfinder + `Input.take_captured_look`, rising-edge redstone capture. |

## 4. Capture, Imaging, Rendering & Shaders

| Feature | Status | Notes |
|---|---|---|
| Pre-HUD world framebuffer capture | `done` | Async fence-polled `Gpu.capture_world_request` / `capture_world_poll` (`CAPTURE_STAGE_WORLD_POST`, `CAPTURE_CROP_CENTER_SQUARE`), center-cropped to `VIEWFINDER_APERTURE_FRAC` (`0.6825`) in viewfinder, box-averaged to `frame_size` (default `320x320`), opaque alpha. |
| 19 post-effect filters | `done` | Single clean-room GLSL 450 `shaders/exposure_filter.frag` compiled to Vulkan 1.1 SPIR-V (`Gpu.post_pass`). Mounted 3D camera (`Gpu.world_item_draw`) flushes before `post_pass` and is tinted consistently (verified with red filter and `exposure:bsod`). |
| Lenses & focal-length FOV | `done` | `spyglass` (`55-200mm`), default `18-55mm`, scroll zoom, FOV scaling, 10 shutter speeds (`1/500`..`1"`). |
| Color palettes (`map_colors`, `map_colors_plus`, 256 colors) | `done` | Exact lookup, hex parsing, JSON roundtrip, `16x16` PNG swatch export. |
| Image pipeline & true-color trichrome | `done` | Pure Blood: pixel effects, Floyd-Steinberg dithering (with exact 24-bit 4096-slot RGB cache), single-channel R/G/B extraction (`extract_single_channel_rgba8`) + `trichrome_combine_rgba8`, censor, RLE codec (bomb-guarded), PNG decode/encode. |
| Chunked C2S/S2C exposure transfer | `done` | Out-of-order reassembly, duplicate drop, per-player quota, rate limit (`64` data chunks/s), server-side `ExpectedUpload` whitelist. |
| 3D dynamic RGBA8 photo rendering | `done` | `Gpu.texture_upload_rgba8` with bounded 64-entry LRU cache (`render.blood`). |
| 2D dynamic RGBA8 photo rendering & tooltips | `done` | `Ui.draw_gpu_tex` (including negative previews) and `TOOLTIP_CMD_BLIT_GPU_TEX` (photographs, aged photographs, and stacked photographs). |
| Selfie mode, waist-level offset, `CameraStand` detached camera | `done` | `Gpu.set_detached_camera` (`CAM_DETACH_SHOW_LOCAL_PLAYER`, `CAM_DETACH_LOCK_FIRST_PERSON`, wall-clamped selfie distance, `F5` and `Selfie` button, hides viewed stand's own camera mesh). |
| Zoom mouse sensitivity & stand look capture | `done` | `Gpu.set_look_sensitivity_scale` (`viewfinder_zoom_sensitivity`) + `InputWrite.set_player_input_capture` + `Input.take_captured_look` -> `C2S_STAND_TURN`. |
| Viewfinder HUD & crosshair suppression | `done` | `HUD_SUPPRESS_ALL_VANILLA \| HUD_SUPPRESS_CROSSHAIR \| HUD_SUPPRESS_HOTBAR` in viewfinder; `HUD_SUPPRESS_CROSSHAIR` when looking down (`pitch > 40`) at a held photograph. |
| First-person held photograph & vanilla `ItemFrame`/`GlowItemFrame` | `done` | `Gpu.set_held_canvas` (2-hand, 1-hand dual, `stack_count` `1..=3` peeking cards, paper frame) and `Gpu.set_item_frame_canvas` (config-gated `photograph_renders_in_item_frame`, default `false` matching upstream, toggleable in `Exposure Settings`, fullbright on `GlowItemFrame`, re-bound on world swap/relaunch). |
| Capture-time lightmap brightness boost | `done` | `Gpu.set_lightmap_brightness` for slow shutter, high-sensitivity film, and flash; auto-cleared, `options.txt` `gamma` stays untouched (`0.5`). |
| Distinct `mundane`/`awkward`/`thick` potion colors | `done` | `Ui.set_potion_color_override` (`0xFF424D8F` / `0xFF653594` / `0xFF3E7782`), bound once in-world and re-applied on world swap/respawn/config change. |
| Extended anvil rename limit (`150` chars) | `blocked:GAP-EXP-09` | `MIT2` `max_anvil_name_len = 150` registered on `interplanar_projector`, `broken_interplanar_projector`, `photograph`, and `aged_photograph` (additive for photograph captions). Typing and server-side 113-char rename work; taking output when `EditBox.displayPos > 50` crashes in `Mc264HeldCanvas.java:579`. |
| Local PNG projection (`InterplanarProjector`, `/exposure load`) | `done` | Sandboxed to `<gameDir>/config/exposure/` via `Files.read` (`1 MiB` max). |
| Disk export (`export_viewed_photographs`, `/exposure export`, `/exposure palette export`) | `done` | Sandboxed `Files.write_export` under `<gameDir>/exports/exposure/` (throttled `<= 10/s`, PNG magic check, traversal/reserved-name refusal) + `KNOWN_FOLDER_MOD_EXPORTS` `Exports` button in `Exposure Settings`. |
| External URL capture (`UrlCaptureTask`) | `n/a-security` | Intentionally omitted (no arbitrary outbound HTTP fetching). |
| Remote supporters lookup (`Supporters.query()`) | `n/a-security` | Intentionally omitted (no outbound network calls). |

## 5. GUIs, HUD & Tooltips (8 / 8)

All panels are rebuilt natively with `kit_vanilla` pixel-art bevels (integer-snapped, zero rounded corners).

| Screen / Overlay | Status | Notes |
|---|---|---|
| `ViewfinderOverlay` | `done` | Integer-16-snapped opening, inner `240x240` `viewfinder.png` recessed bezel flush with `#1F1D1B` matte (zero overlap seam), composition guides, shutter curtain, `no_film` / frame counter, telemetry, BSOD overlay, vanilla HUD suppressed. |
| `ViewfinderCameraControlsScreen` | `done` | Shutter `< >`, flash mode, composition guide, self-timer, `Selfie` (handheld) / `Attach` (stand), zoom slider, `Release`, `Done`. |
| `CameraAttachmentsScreen` | `done` | 4 attachment slots, preview + focal range + filter swatch, locked camera slot (anti-dupe), also opens for `Camera (Stand)`. |
| `LightroomScreen` | `done` | 7 slots, light readout, live `Ui.draw_gpu_tex` film preview well, `< >`, `Zoom` inspect, `Reg`/`RGB` mode (when refracted), `Print` / `Print (C)`, animated progress arrow, 36-slot inventory. |
| `PhotographScreen` & `FilmFrameInspectScreen` | `done` | Live `Ui.draw_gpu_tex` (and bundled `Ui.sprite`), notched paper frame, negative mode, pager, photographer/custom-name title, auto-export of own viewed photos. |
| `AlbumScreen` & `AlbumViewScreen` | `done` | 2-page parchment spread with live photos, notes, signing modal, read-only signed view, and vanilla `Lectern` integration (`Take Book`, synced page turns, comparator output). |
| `ItemRenameScreen` | `done` | Easy film-roll renaming. |
| `ConfigScreen` | `done` | 4 fused stone tabs (`Client`, `Viewfinder`, `Server`, `Lightroom`), incl. `Photos in item frames`, `Auto-export viewed PNGs`, `Tint developing potions`, and `Exports` folder button; saves immediately without reload clobber. |
| Item tooltips (`tooltip.blood`) | `done` | Camera details, film counts, photographer, album count, dynamic `SignedAlbum` name, and live `64x64` framed GPU-texture thumbnails for `photograph`, `aged_photograph`, and `stacked_photographs`. |

## 6. Recipes, Loot, Advancements, Stats, Sounds, Tags & Data

| Category | Count | Status | Notes |
|---|---|---|---|
| Standard crafting recipes | 11 | `done` | `album` (shapeless) + 10 shaped. |
| Custom crafting recipes (`marrow:custom_crafting`) | 6 | `done` | B&W/color developing, `photograph_aging` (verified live in Crafting Table), B&W/color copying (fixed upstream Fabric `minecraft:potion` typo), `broken_interplanar_projector_fixing`. |
| Vanilla chest loot injections | 5 | `done` | `abandoned_mineshaft`, `shipwreck_map`, `simple_dungeon`, `stronghold_crossing`, `village_plains_house` via `HOOK_LOOT_MODIFY` with real `MCP1` `meta_id`s. |
| Adventure / recipe advancements | 14 / 15 | `done` | 4 `MCRT` triggers (`frame_exposed`, `frame_printed`, `photograph_enderman_eyes`, `successfully_project_image`) wired to live captures & prints (verified live: `Exposure`, `A Moment in Time`). |
| Custom stats / sounds / keybinds / tabs | 3 / 36 (31 `.ogg`) / 1 / 1 | `done` | All registered in `MCNT`; audio verified silently via OpenAL wave output. |
| Tags / `exposure` data / locales | 27 / 22 / 15 | `done` | `include_c_tags: true` (`320` `c:*` tags fused); 15 locales (zero `U+2014`). |
| PNGs / models / item defs | 206 / 54 / 19 | `done` | Includes 40 bundled `56x56` exposure PNGs and `assets/exposure/icon.png`. |

## 7. Commands (Declarative Brigadier in `marrow.blood`)

| Command | Perm | Status | Notes |
|---|---|---|---|
| `/exposure config` | 0 | `done` | Opens `ConfigScreen`. |
| `/exposure show latest [player] [negative]` | 2 | `done` | Opens latest captured exposure (verified live). |
| `/exposure show id <id> [negative]` | 2 | `done` | Opens exposure by ID (with negative support). |
| `/exposure show texture <path> [negative]` | 2 | `done` | Opens bundled texture exposure. |
| `/exposure load <path>` | 2 | `done` | Loads sandboxed PNG from `config/exposure/`. |
| `/exposure expose [bw\|color]` | 2 | `done` | Captures live pre-HUD world frame and gives a `Photograph` (verified live). |
| `/exposure export id\|all\|stop ...` | 3 | `done` | Exports PNGs to `exports/exposure/` (verified live, 8 exposures exported at `x2`). |
| `/exposure palette list` | 2 | `done` | Lists registered palettes. |
| `/exposure palette export <palette> json\|png <file_path>` | 2 | `done` | Greedy path arg; exports JSON/PNG to `exports/exposure/` and rejects traversal (verified live). |
| `/exposure debug clear_rendering_cache\|highlight_entities_in_frame\|expose_rgb\|chromatic_from_last_three_exposures\|develop_film_in_hand [keep_original]` | 2 | `done` | All 5 subcommands active (verified live, incl. true-color trichrome from `expose_rgb`). |
| `/shader apply <targets> <shader_location>` / `/shader remove <targets>` | 2 | `done` | Applies/removes any of the 19 SPIR-V filters (verified live). |

## 8. Third-Party Compat (Omitted by Design)

| Upstream Integration | Status | Notes |
|---|---|---|
| Create spout developing, JEI/EMI/REI plugins, KubeJS, Bugger, Fabric/NeoForge loader mixins | `n/a-compat` | Standalone Marrow; custom recipes expose `marrow:custom_crafting` display metadata for native recipe viewers. |
