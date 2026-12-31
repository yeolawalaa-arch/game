# Project Mumbai — real Colaba geography pilot

This standalone, offline-capable 3D map viewer demonstrates real-world topology and coordinates. It is **not yet merged into the current V18/V19 or native V8/V9 game**. The district pilot is 705 × 689 m around Colaba/Gateway of India, Mumbai. Real roads, coastline and mapped public landmark footprints are imported at approximately real scale, with transparent height/width estimates.

Run locally: `python3 -m http.server 8080` in this folder; open `http://localhost:8080/`. One self-hosted Three.js module; no map tile service or live API calls needed. Select start and destination, press Plan route and Walk, switch to street view or orbit overview. Actual walking position follows the route graph and panel displays simulated coordinates. Speed 1×, 5× or 20× for preview. Mobile responsive touch controls support drag to orbit and buttons. A collision/vehicle simulation has not been implemented in this isolated pilot; the route is a game approximation, not real-life travel advice.

Rebuild data and OBJ: `python3 build.py`. The script consumes the sanitized saved source extract and generates local projected road segments, building/sea polygons, connected graph and `mesh/colaba.obj` plus `.mtl`. Import both files together in a separate Godot scene. Y-up metres, X east, Z south; visual geometry only. Use `data/colaba-geo.json` for actual map graph and anchors; create collision/navigation/independent non-map gameplay as a separate layer. Do not overwrite other game versions or invent postal data. A GPU/physical-phone benchmark is not implied by this prototype.

See [DATA-LICENSE.md](DATA-LICENSE.md) for provenance, restrictions and ODbL attribution. Retain downloadable data and notice on public distribution. Test instructions in `qa/`.

## Verification

- Data/graph validation: 130 retained features, 95 mapped ways (304 clipped segments), 26 massed public/commercial footprints, 20 anchors, 253 graph nodes and 289 edges. Taj Palace → Gateway of India nearby mapped network route: 424.49m.
- Godot 4.8 headless import: `ArrayMesh` with 18 material surfaces and measured bounds 704.745×49.52×689.4094m.
- Actual Apple Silicon Chrome desktop 1280×800, 390×844 portrait touch emulation and 844×390 landscape touch emulation: route selection, walk, moving coordinates, pause/reset, alternate destination, arrival, mobile collapse and actual `tap` inputs, all passed. WebGL2 rendering sampled 84 draw calls / 3,509 triangles, no JS/HTTP/request errors. This is not a physical-phone FPS benchmark.
- Re-run browser QA with `python3 -m http.server 8849 --bind 127.0.0.1` and `node qa/browser-test.cjs` (Playwright and Chromium required). On Mac use environment variables `PLAYWRIGHT_CORE` (path to installed playwright-core) and `CHROME` (Chrome executable).
