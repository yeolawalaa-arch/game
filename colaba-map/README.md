# Project Mumbai — real Colaba geography pilot

This standalone, offline-capable 3D map viewer demonstrates real-world topology and coordinates. The separate mapped district can now be entered from Mumbai Life V21 through the city Atlas, the Real Colaba phone app or the fictional Colaba Heritage Gateway interaction. The original game pauses and saves without charges; the Return button restores the exact previous life position. The geographic pilot remains standalone at its own path as well. The district pilot is 705 × 689 m around Colaba/Gateway of India, Mumbai. Real roads, coastline and mapped public landmark footprints are imported at approximately real scale, with transparent height/width estimates.

Run locally: `python3 -m http.server 8080` in the repository root; open `http://localhost:8080/colaba-map/`. A self-hosted JavaScript bundle; no map tile service or live API calls needed. Select start and destination, press Plan route and Walk, switch to street view or orbit overview. Actual walking position follows the route graph and panel displays simulated coordinates. Speed 1×, 5× or 20× for preview. Mobile responsive touch controls support drag to orbit and buttons. Free exploration uses WASD/arrow keys (cardinal directions) or holdable north/west/south/east touch buttons. Movement is limited to estimated widths of mapped non-service roads and paths, outside mapped building footprints and sea. V21 adds a bounded vehicle simulation but not building interiors; the route is a game approximation, not real-life travel advice.

Rebuild data and OBJ: `python3 build.py`. The script consumes the sanitized saved source extract and generates local projected road segments, building/sea polygons, connected graph and `mesh/colaba.obj` plus `.mtl`. Import both files together in a separate Godot scene. Y-up metres, X east, Z south; visual geometry only. Use `data/colaba-geo.json` for actual map graph and anchors; create collision/navigation/independent non-map gameplay as a separate layer. Do not overwrite other game versions or invent postal data. A GPU/physical-phone benchmark is not implied by this prototype.

See [DATA-LICENSE.md](DATA-LICENSE.md) for provenance, restrictions and ODbL attribution. Retain downloadable data and notice on public distribution. Test instructions in `qa/`.

## Verification

- Data/graph validation: 130 retained features, 95 mapped ways (304 clipped segments), 26 massed public/commercial footprints, 20 anchors, 253 graph nodes and 289 edges. Taj Palace → Gateway of India nearby mapped network route: 424.49m.
- Godot 4.8 headless import: `ArrayMesh` with 18 material surfaces and measured bounds 704.745×49.52×689.4094m.
- Actual Apple Silicon Chrome desktop 1280×800, 390×844 portrait touch emulation and 844×390 landscape touch emulation: route selection, walk, moving coordinates, pause/reset, alternate destination, arrival, mobile collapse and actual `tap` inputs, all passed. WebGL2 rendering sampled 84 draw calls / 3,509 triangles, no JS/HTTP/request errors. This is not a physical-phone FPS benchmark.
- Re-run browser QA with `python3 -m http.server 8849 --bind 127.0.0.1` and `node qa/browser-test.cjs` (Playwright and Chromium required). On Mac use environment variables `PLAYWRIGHT_CORE` (path to installed playwright-core) and `CHROME` (Chrome executable).

## V21 — mapped driving

Choose **Drive mapped roads** from the district panel, or **Drive nearby** while walking. The car starts on a nearby eligible mapped road, if a valid footprint is available. W accelerates, S/Space brakes, A/D steer, R changes drive/reverse only while stationary, C changes chase/cabin camera, and F parks only at a safe stop. Touch controls provide the same functionality. Wheel motion, a seated skinned driver and the original detailed browser vehicle are retained. Road widths are approximations; building and sea guards constrain the car. This is a game, not a real navigation tool. Return preserves the main city save. Rebuild from the repository root with npm run build.

QA: node scripts/qa-v21-colaba-drive-unit.mjs and node scripts/qa-v21-colaba-drive-browser.cjs from the repository root.

## V22 — surface and avatar pass

Photographic CC0 asphalt, pavement and plaster PBR materials (see ../assets/colaba-v22/PROVENANCE.md), dynamic water normal, local daylight shadows, illustrative procedural facade windows and skinned walk/idle animation (66-bone licensed existing commuter). The facades are illustrative, not photo-verified replicas. The actual OSM footprints, roads and walking/driving boundaries remain unchanged. Existing controls, parent save and offline mode retained.

V25 free exploration: hold W/up to move forward, S/down backward, A/left left, D/right right relative to the independent view; drag on the street scene to turn the view. This supersedes the original compass-cardinal controls.
