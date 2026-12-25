# Exposure Parity Matrix

- **Upstream:** [`mortuusars/Exposure`](https://github.com/mortuusars/Exposure) `v1.9.21` (commit `6b757575c097165fd7526185c86c8b4ba71b6391`, MIT)
- **Target:** Standalone Marrow (`sdk: "^0.3.7"`, `blood 0.0.22`), unmodified vanilla Minecraft `26.4.1`
- **Verified snapshot:** `snap-bb690a97` (`SDK_SCHEMA_HASH = 0xEFD215AE648041DD`)
- **Release status:** **`BLOCKED_ON_CORE`** (untagged; `v0.0.1` will not be tagged until `GAP-EXP-00..08` are resolved and re-verified end to end)

Status tags:
- `done` - Implemented in Blood/assets and verified on `snap-bb690a97`.
- `blocked:GAP-EXP-XX` - Blocked on a missing Marrow core primitive or host bug (fails closed honestly; zero fake stubs).
- `n/a-security` - Intentionally omitted for security (no arbitrary external URL fetching, no remote telemetry/queries, no path traversal).
- `n/a-compat` - Third-party loader/mod integration outside standalone Marrow (Forge/NeoForge/Fabric/Create/JEI/EMI/KubeJS/Bugger).

---

## 1. Blocks & Block Entities (2 / 2)

| Upstream ID | Status | Notes |
|---|---|---|
| `exposure:lightroom` | `done` | 16 explicit blockstate variants (`facing` x `printing` x `refracted`), wood sound, hardness `2.5`, axe-mineable, 7-slot inventory, B&W / color / chromatic printing, light-level check, `PortBus` hopper I/O, comparator output, save/reload persistence. |
| `exposure:flash` | `done` | Invisible, replaceable, non-colliding, waterloggable, light level `15`, unbreakable, 8-tick server lifetime. |

## 2. Items (19 / 19; 16 in `exposure:exposure` tab, 3 hidden)

| Upstream ID | In Tab | Status | Notes |
|---|---|---|---|
| `exposure:camera` | yes | `done` (capture `blocked:GAP-EXP-01`) | 3D `minecraft:select` + `minecraft:composite` item model (`custom_model_data`), `MITX_FLAG_NO_REEQUIP_ANIM`, optional `MITD` film bar, 4 attachment slots, settings, self-timer, cooldown, SFX, flash. |
| `exposure:black_and_white_film` | yes | `done` | `MITD` exposure progress bar, `MCP1` frame list, easy rename screen. |
| `exposure:color_film` | yes | `done` | `MITD` exposure progress bar, `MCP1` frame list, easy rename screen. |
| `exposure:high_sensitivity_black_and_white_film` | yes | `done` | `MITD` bar; capture-time gamma boost `blocked:GAP-EXP-08`. |
| `exposure:high_sensitivity_color_film` | yes | `done` | `MITD` bar; capture-time gamma boost `blocked:GAP-EXP-08`. |
| `exposure:developed_black_and_white_film` | yes | `done` | Ready for Lightroom B&W and chromatic printing; easy rename screen. |
| `exposure:developed_color_film` | yes | `done` | Ready for Lightroom color printing; easy rename screen. |
| `exposure:photograph` | yes | `done` (2D dynamic `blocked:GAP-EXP-02`, held `blocked:GAP-EXP-06`) | 40 bundled texture exposures render in 2D and 3D; dynamic `ExposureData` renders in 3D frames. |
| `exposure:aged_photograph` | yes | `done` (2D dynamic `blocked:GAP-EXP-02`, held `blocked:GAP-EXP-06`) | Aged frame/tint + `photograph_aging` recipe. |
| `exposure:stacked_photographs` | yes | `done` (2D dynamic `blocked:GAP-EXP-02`, held `blocked:GAP-EXP-06`) | Configurable stack cap (default `16`), stack/unstack/cycle/view. |
| `exposure:chromatic_sheet` | no | `done` | Hidden intermediate for 3-channel (R/G/B -> C/M/Y) chromatic Lightroom printing. |
| `exposure:album` | yes | `done` (lectern `blocked:GAP-EXP-07`, 2D dynamic `blocked:GAP-EXP-02`) | Editable 2-page spread, photos + notes, signing, `MITX_FLAG_NO_REEQUIP_ANIM`. |
| `exposure:signed_album` | no | `done` (lectern `blocked:GAP-EXP-07`, 2D dynamic `blocked:GAP-EXP-02`) | Read-only signed album; dynamic glint via `MITD` `BAR_FLAG_FOIL_WHEN_POSITIVE` (`signed_album_glint`). |
| `exposure:interplanar_projector` | yes | `done` (anvil 150-char `blocked:GAP-EXP-08`, URL `n/a-security`) | Reads sandboxed local PNGs under `config/exposure/` via `Files.read`; rejects URLs and traversal. |
| `exposure:broken_interplanar_projector` | no | `done` | BSOD filter/overlay + `broken_interplanar_projector_fixing` recipe. |
| `exposure:photograph_frame` | yes | `done` (entity `blocked:GAP-EXP-05`) | Places 1x1 / 2x2 / 3x3 wooden frame (6 facings, 4-way rotation, glowing). |
| `exposure:glass_photograph_frame` | yes | `done` (entity `blocked:GAP-EXP-00`, `GAP-EXP-05`) | Places 1x1 / 2x2 / 3x3 glass frame (6 facings, 4-way rotation, glowing). |
| `exposure:camera_stand` | yes | `done` (entity `blocked:GAP-EXP-00`, `GAP-EXP-03`, `GAP-EXP-05`) | Places 3D tripod stand; mounts/removes 3D `exposure:camera`; opens stand attachments. |
| `exposure:lightroom` | yes | `done` | Block item for `exposure:lightroom`. |

## 3. Entities (3 / 3)

| Upstream ID | Status | Notes |
|---|---|---|
| `exposure:photograph_frame` | `blocked:GAP-EXP-05` | Registered with `ENT_NON_LIVING`; 3D MRHI mesh + dynamic RGBA8 photo quad (32-entry LRU) and `SAVE_KEY_WORLD` 1:1 respawn work. Needs `hurtServer` -> `HOOK_COMBAT_DAMAGE`, dynamic 6-way thin `1x1`/`2x2`/`3x3` AABB, `survives()`, and `getPickResult()`. |
| `exposure:glass_photograph_frame` | `blocked:GAP-EXP-00`, `blocked:GAP-EXP-05` | 3D rendering and persistence work; temporarily omits `ENT_NON_LIVING` in `defs.blood` to avoid `Mc264FluidsClient.java:125` duplicate `NoopRenderer::new` crash. |
| `exposure:camera_stand` | `blocked:GAP-EXP-00`, `blocked:GAP-EXP-03`, `blocked:GAP-EXP-05` | 3D tripod mesh + mounted 3D camera (`Gpu.world_item_draw`) + `Camera (Stand)` attachments screen + persistence work. Temporarily omits `ENT_NON_LIVING` (`GAP-EXP-00`); needs detached camera/look capture (`GAP-EXP-03`) and `hurtServer`/gravity/boat-ride (`GAP-EXP-05`). |

## 4. Capture, Imaging, Rendering & Shaders

| Feature | Status | Notes |
|---|---|---|
| Pre-HUD world framebuffer capture | `blocked:GAP-EXP-01` | Shutter fires SFX, flash, animation, and cooldown; does not fabricate pixels or consume film. |
| 19 post-effect filters (16 stained glass panes, clear glass pane, `interplanar_projector`, `broken_interplanar_projector` / `bsod`) | `done` | Single clean-room GLSL 450 `shaders/exposure_filter.frag` compiled to Vulkan 1.1 SPIR-V (3,284 B, `spirv-val` clean, 48 B push constants, `Gpu.post_pass`). Note: `Gpu.world_item_draw` currently flushes after `post_pass` (logged in `GAP-EXP-01`). |
| Lenses (`spyglass` `55-200mm`, default `18-55mm`) & focal-length FOV | `done` | `data/exposure/exposure/lens/spyglass.json`, scroll zoom, FOV scaling, shutter speeds (`1/500`..`1/4` etc.). |
| Color palettes (`map_colors`, `map_colors_plus`, 256 colors) | `done` | Exact lookup, hex parsing, JSON roundtrip, PNG encoding in `palette.blood`. |
| Image pipeline (effects, dithering, trichrome, censor, RLE, PNG decode/encode) | `done` | Pure Blood in `imaging.blood` and `codec.blood`; RLE decompression-bomb guarded. |
| Chunked C2S/S2C exposure transfer | `done` | Out-of-order reassembly, duplicate drop, per-player quota, rate limit, unsolicited-upload rejection in `net_proto.blood`. |
| 3D dynamic RGBA8 photo rendering (frames) | `done` | `Gpu.texture_upload_rgba8` with bounded 32-entry LRU cache (`render.blood`). |
| 2D dynamic RGBA8 photo rendering (GUIs & tooltips) | `blocked:GAP-EXP-02` | All 40 bundled `56x56` PNG exposures render via `Ui.sprite`; dynamic `ExposureData` shows `"Needs GAP-EXP-02 / View in 3D Frame"`. |
| Selfie mode, waist-level offset, `CameraType` lock | `blocked:GAP-EXP-03` | Needs `Gpu.set_camera` (`0x0605`) wired in `mc264` (shared with `freecam` `GAP-FC-01..02`). |
| Zoom mouse-sensitivity scaling & stand look capture | `blocked:GAP-EXP-03` | Needs `MouseHandler.turnPlayer` scaling/capture (shared with `freecam` `GAP-FC-04`). |
| Viewfinder crosshair & vanilla HUD suppression | `blocked:GAP-EXP-03` | Needs `HUD_SUPPRESS_CROSSHAIR` / `HUD_SUPPRESS_ALL_VANILLA`. |
| First-person map-style held photograph & vanilla `ItemFrame` | `blocked:GAP-EXP-06` | Needs `FirstPersonHandsAndItemsRenderer` and `ItemFrameRenderer` dynamic-texture hooks. |
| Capture-time lightmap gamma offset | `blocked:GAP-EXP-08` | Needs `Lightmap.render` bounded gamma offset (shared with `freecam` `GAP-FC-03`). |
| Distinct `mundane`/`awkward`/`thick` potion colors | `blocked:GAP-EXP-08` | Needs `PotionContents.getColorOr` override (`0xFF424D8F` / `0xFF653594` / `0xFF3E7782`). |
| Local PNG projection (`InterplanarProjector`, `/exposure load`) | `done` | Sandboxed to `config/exposure/` via `Files.read` (`1 MiB` max). |
| External URL capture (`UrlCaptureTask`) | `n/a-security` | Intentionally omitted (no arbitrary outbound HTTP fetching). |
| Remote supporters lookup (`Supporters.query()`) | `n/a-security` | Intentionally omitted (no outbound network calls). |
| Disk export (`export_viewed_photographs`, `/exposure export`, `/exposure palette export`) | `blocked:GAP-EXP-04` | PNG/JSON encoders are `done`; disk write waits on sandboxed `Files.write_export`. |

## 5. GUIs, HUD & Tooltips (8 / 8)

All panels are rebuilt natively with `kit_vanilla` pixel-art bevels (integer-snapped, zero rounded corners, no Mojang-style copied GUI sheets).

| Screen / Overlay | Status | Notes |
|---|---|---|
| `ViewfinderOverlay` | `done` (HUD suppress `blocked:GAP-EXP-03`) | Matte letterbox, `viewfinder.png`, composition guides (thirds/crosshair/etc.), shutter blink, `no_film` / frame counter, telemetry, BSOD overlay. |
| `ViewfinderCameraControlsScreen` | `done` | Shutter speed `< >`, flash mode, composition guide, self-timer, zoom slider, `Release`, `Done`. |
| `CameraAttachmentsScreen` | `done` | 4 attachment slots, live preview + focal range + filter swatch, locked camera slot (anti-dupe), also opens for `Camera (Stand)`. |
| `LightroomScreen` | `done` (dynamic preview `blocked:GAP-EXP-02`) | 7 slots (film, paper, CMYK dyes, output), light readout, preview well, prev/next, mode, `Print`, 36-slot inventory. |
| `PhotographScreen` & `FilmFrameInspectScreen` | `done` (dynamic `blocked:GAP-EXP-02`) | Notched pixel-art paper frame, pager, metadata, bundled `56x56` exposures verified live. |
| `AlbumScreen` & `AlbumViewScreen` | `done` (dynamic `blocked:GAP-EXP-02`, lectern `blocked:GAP-EXP-07`) | 2-page parchment spread, add/remove photo, notes, signing dialog, read-only signed view. |
| `ItemRenameScreen` | `done` | Easy film-roll renaming. |
| `ConfigScreen` | `done` | 4 fused stone tabs (`Client`, `Viewfinder`, `Server`, `Lightroom`), `has_config_screen: true`, `/exposure config`, `Reset`/`Done`. |
| Item tooltips (`tooltip.blood`) | `done` (image preview `blocked:GAP-EXP-02`) | Camera details, film frame counts, photographer, album photo count, generation/notes. |

## 6. Recipes, Loot, Advancements, Stats, Sounds, Tags & Data

| Category | Count | Status | Notes |
|---|---|---|---|
| Standard crafting recipes | 11 | `done` | `album` (shapeless) + 10 shaped (`camera`, `camera_stand`, `lightroom`, 4 films, 2 frames, `interplanar_projector`). |
| Custom crafting recipes (`marrow:custom_crafting`) | 6 | `done` | `black_and_white_film_developing`, `color_film_developing`, `photograph_aging`, `photograph_copying_black_and_white` (fixed upstream Fabric `minecraft:potion` typo to match NeoForge `exposure:photograph`), `photograph_copying_color`, `broken_interplanar_projector_fixing`; includes display metadata, remainders, generation cap, and brush wear. |
| Vanilla chest loot injections | 5 | `done` | `abandoned_mineshaft`, `shipwreck_map` (incl. both `56x56` chromatic B&W rolls), `simple_dungeon`, `stronghold_crossing`, `village_plains_house` via `HOOK_LOOT_MODIFY` (`LOOT_EDIT_ADD`) with real `MCP1` `meta_id`s; plus `lightroom` block drop. |
| Adventure advancements | 14 | `done` | Migrated to 4 `MCRT` triggers (`frame_exposed`, `frame_printed`, `enderman_eyes`, `project_image`) + `minecraft:impossible` for `spooky_silly_skeletons`; live capture-driven triggers fire once `GAP-EXP-01` lands. |
| Recipe advancements | 15 | `done` | All 15 migrated under `data/exposure/advancement/recipes/`. |
| Custom statistics | 3 | `done` | `interact_with_lightroom`, `film_frames_exposed`, `flashes_triggered`. |
| Sound events / `.ogg` files | 36 / 31 | `done` | All 36 registered in `MCNT` and `assets/exposure/sounds.json`; verified silently via OpenAL wave output. |
| Keybinds | 1 | `done` | `exposure:camera_controls` (default unbound; falls back to Sneak in viewfinder). |
| Creative tabs | 1 | `done` | `exposure:exposure` (icon `exposure:camera`, linked by `id_hash`). |
| Tags | 27 | `done` | 18 `exposure`, 4 `minecraft`, 5 `c`. |
| `data/exposure/exposure/*` | 22 | `done` | 19 filters, 2 color palettes, 1 lens. |
| Locales | 15 | `done` | `de_de`, `en_us`, `es_ar`, `es_es`, `es_mx`, `fr_fr`, `ja_jp`, `ko_kr`, `pl_pl`, `pt_br`, `ru_ru`, `tr_tr`, `uk_ua`, `zh_cn`, `zh_tw` (25 upstream `U+2014` normalized to `-`). |
| Textures / models / item defs | 205 / 54 / 19 | `done` | Includes 40 bundled `56x56` exposure PNGs (plus `assets/exposure/icon.png` = 206 total PNGs). |

## 7. Commands (Declarative Brigadier in `marrow.blood`)

| Command | Perm | Status | Notes |
|---|---|---|---|
| `/exposure config` | 0 | `done` | Opens `ConfigScreen`. |
| `/exposure show latest [player] [negative]` | 2 | `done` (dynamic `blocked:GAP-EXP-02`) | Opens latest exposure. |
| `/exposure show id <id> [negative]` | 2 | `done` (dynamic `blocked:GAP-EXP-02`) | Opens exposure by ID. |
| `/exposure show texture <path> [negative]` | 2 | `done` | Opens bundled texture exposure (verified live with `village_1.png`). |
| `/exposure load <path>` | 2 | `done` | Loads sandboxed PNG from `config/exposure/` via `Files.read`. |
| `/exposure expose [capture_properties]` | 2 | `blocked:GAP-EXP-01` | Reports `GAP-EXP-01` cleanly. |
| `/exposure export id\|all\|stop ...` | 3 | `blocked:GAP-EXP-04` | Reports `GAP-EXP-04` cleanly. |
| `/exposure palette list` | 2 | `done` | Lists registered palettes. |
| `/exposure palette export <palette> json\|png <file_path>` | 2 | `blocked:GAP-EXP-04` | Reports `GAP-EXP-04` cleanly. |
| `/exposure debug clear_rendering_cache\|highlight_entities_in_frame\|expose_rgb\|chromatic_from_last_three_exposures\|develop_film_in_hand [keep_original]` | 2 | `done` (`expose_rgb` `blocked:GAP-EXP-01`) | All non-capture debug subcommands active. |
| `/shader apply <targets> <shader_location>` / `/shader remove <targets>` | 2 | `done` | Applies/removes any of the 19 SPIR-V filters (verified live with `exposure:bsod` and `exposure:cyan_tint`). |

## 8. Third-Party Compat (Omitted by Design)

| Upstream Integration | Status | Notes |
|---|---|---|
| Create spout developing (`FillingBySpoutMixin`, `SpoutDevelopingMixin`, `CreateEmiPluginMixin`) | `n/a-compat` | Standalone Marrow has no Create/Fabric/NeoForge dependency. |
| JEI / EMI / REI plugins | `n/a-compat` | Custom recipes expose `marrow:custom_crafting` display metadata for Marrow's native recipe viewers. |
| KubeJS (`KubeJSGameClientEventHandlerMixin`) | `n/a-compat` | External loader mod. |
| Bugger (`BuggerKeyboardHandlerMixin`, `BuggerScreenOverlayMixin`) | `n/a-compat` | External debug mod. |
| Fabric/NeoForge loader mixins (`AlbumItem*Mixin`, `CameraItemNeoForgeMixin`, `KeyMappingExtensionNeoForgeMixin`) | `n/a-compat` | Replaced by native Marrow `MCNT`/`MITX`/SDK primitives. |

## 9. Pre-`v0.0.1` Checklist (Once `GAP-EXP-00..08` Land)

1. Restore `ENT_NON_LIVING` on `glass_photograph_frame` and `camera_stand` in `defs.blood` (`GAP-EXP-00`).
2. Remove `ENT_INVULNERABLE`, re-add `.CombatDamage`, wire `HOOK_COMBAT_DAMAGE`, dynamic 6-way `1x1`/`2x2`/`3x3` AABBs, `getPickResult()`, and `camera_stand` gravity/boat-ride (`GAP-EXP-05`).
3. Wire `Gpu.capture_world_request`/`poll` into shutter release, `/exposure expose`, and `/exposure debug expose_rgb` (`GAP-EXP-01`).
4. Replace the 2D dynamic-exposure notice with `Ui.draw_gpu_tex` and add `TOOLTIP_CMD_BLIT_GPU_TEX` hover previews (`GAP-EXP-02`).
5. Wire `Gpu.set_camera` (selfie, waist-level, `CameraStand`), zoom sensitivity scaling, stand look capture, and `HUD_SUPPRESS_CROSSHAIR`/`HUD_SUPPRESS_ALL_VANILLA` (`GAP-EXP-03`).
6. Wire `Files.write_export` for `export_viewed_photographs`, `/exposure export`, and `/exposure palette export` (`GAP-EXP-04`).
7. Wire first-person held photograph & vanilla `ItemFrame` rendering (`GAP-EXP-06`), vanilla `Lectern` album support (`GAP-EXP-07`), and anvil 150-char limit / potion tints / capture gamma offset (`GAP-EXP-08`).
8. Tighten `viewfinder.png` right/bottom aperture matte alignment in `gui.blood` (small translucent strip visible along the right edge of the `256x256` overlay frame) and re-record a full live-capture demo video before tagging `v0.0.1`.
