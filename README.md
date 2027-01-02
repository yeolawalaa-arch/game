# Mumbai Life 3D — Living Mumbai

Original free-roaming browser life game, with a compact **fictional Mumbai-inspired neighbourhood**. Walk connected roads and narrow lanes, meet people following independent daily schedules, drive original premium cars, and explore walkable retail interiors.

## Play

GitHub Pages serves the static game from the main branch at its root. Local development:

```bash
npm ci
npm run build
npm run serve
```

- WASD / arrow keys: walk
- Shift: run
- Drag mouse: camera
- E: talk, enter/exit stores, interact with displays and checkout
- F: enter / exit nearby premium vehicle, W/S accelerator/brake and A/D steering
- V: first-person / third-person view
- M: map and destination directory
- Menu: real Mumbai (IST) clock or 90× accelerated gameplay time

## Living world

NPCs have homes, occupations, commuting paths, meal breaks, shopping and evening destinations. The game uses the actual Mumbai clock, or an accelerated clock on request; store opening hours follow game time. Life costs, job shifts, inventory and purchases are simulated using in-game rupees.

Explore NAAW Sneakers and the separate NAAW Experience Centre, three cafes, two malls and Dadar Shopping Centre. Browse modelled interiors, meet staff/customers, try sample sneakers, purchase items, and see your inventory. These are original fictional interiors, featuring the official public catalog photos for 10 NAAW products and 78 product-gallery photographs. The Experience Centre links to [wearnaaw.com](https://wearnaaw.com/) and [@naaw_official](https://www.instagram.com/naaw_official/). No real purchases or external accounts are involved.

## Limitations

This is a playable stylized WebGL prototype, not a photoreal AAA game or an accurate map of Mumbai. Buildings and store interiors use real geometry and procedural materials, not static scene images. Local contextual dialogue is rule-based; speech uses only suitable installed natural-quality Indian voices where available. There are no human-recorded lines yet. Real time follows IST; routine transitions are simulated locally and resume from the current clock after reopening. It is not a continuously-running multiplayer server.

Three.js is MIT licensed (see THREE-LICENSE.txt). Game values are illustrative.

### Realism update
- Original 3D Mumbai-inspired local train with Dadar / Andheri platform stops, animated doors and an in-carriage journey. Board from the Dadar marker and select a district; after the simulated railway ride the destination is reached on the compact game map.
- Auto-rickshaws, red city bus, signal-controlled road traffic, pedestrian personal space, sequential NPC conversations and animated birds.
- Environment-reflected PBR materials, dynamic IST lighting, simulated wet-weather mode, and optional synthesized traffic / horn / bird / train / café ambience. Weather is a game simulation, not a weather forecast. Voice uses local device speech synthesis only; human recordings are not included.
- NAAW sample inspection in 3D: articulated stylized hands, mesh, stitching, laces and outsole; drag, zoom, examine sole and try on. These are original demonstration models, not verified official product models. Official product thumbnails and galleries come from wearnaaw.com; source URLs are recorded in `src/catalog.js`. The sneaker meshes are approximations, not official product scans. No physical address is displayed.
- Responsive touch joystick, mobile render budget and static mesh instancing. The world remains a stylized browser simulation rather than a photogrammetric or full-scale digital twin.

### Blender release
- Original modular assets are generated using Blender 4.x and its Python API: `blender -b -t 2 -P scripts/build_models.py`. Packed glTF materials include albedo, tiled normal textures and roughness/metalness.
- A spatial collision index and swept camera boom constrain third-person movement against geometry. First-person fallback, safe start/exit positions and vehicle obstacle checks are included.
- The browser QA harness in `scripts/qa-playable.cjs` checks the GLB load, camera collision sweep, train, catalog, inspection, mobile viewport and vehicle controls. It needs Playwright and a compatible Chromium executable (the local QA environment used @sparticuz/chromium).

### Visual & daily-life update (Dec 26)
- Continuous atmospheric sky, sun/cloud cycle and city-shaped environment reflections; weathered facades, outside AC units and improved asphalt detail.
- Articulated rolling wheels, clear-coated automotive finishes, and smooth stride/weight shifts with subtle fabric and skin shading on rigged people.
- Two fictional Metro entrances (BKC and Andheri) on the compact map with a separate animated service and ₹20 in-game fare. This is an illustrative game route, not a real Mumbai Metro service or timetable.
- Open Journal → Daily life missions to earn in-game rewards for a rail trip, work shift, food break and meeting neighbours. Missions reset on each game day, with one reward per completed task. Existing saves and gameplay remain compatible.

### Harbour Extension
An expanded playable eastern neighbourhood has mixed-income housing, a fictional hospital, a garden date venue and a non-explicit adults-only nightlife lounge. Original sports-bike and supercar variants are available in-game. Adult NPC relationships require friendly interaction and mutual agreement; dates, optional accompanying walks, private fade-to-black time and family milestones are handled without explicit imagery. Hospital visits and community assistance use in-game currency only. Jobs and business simulation remain intact. This remains a compact fictional Mumbai-inspired map, not a real city scan or exact replica.

### Geometry and simulation upgrade (Dec 26, v3)
- Distinct original sedan, hatchback, SUV, coupe, supercar, taxi, rickshaw, scooter and sports motorcycle models, proportioned bodywork, real wheel openings, PBR lacquer, cabin furniture, transparent windows and animated door.
- Woven detailed backpacks, fitted rider poses, visible shopping/food interaction, seated rail passengers, metro styling and animated Arabian Sea.
- Oriented vehicle collision footprints with short-step sweep; removed deliberate traffic ghosting, and parked vehicles now participate in collision tests. Road traffic may queue instead of clipping.
- Phone NAAW links directly to the official external website while Missions remains an independent in-game app. This remains a stylized browser game, not a full photoreal Mumbai replica.
- Mobile optimization: sector-based static geometry culling, responsive touch-safe HUD, Auto/High/Smooth graphics settings and adaptive resolution, with reduced detail on distant wheel meshes. Actual phone FPS varies by hardware.

### V11 — Living City
- The compact original Mumbai-inspired city has a searchable, interactive atlas with district and category filters, real playable pins and destination bearings. It is **not** a 1:1 map of the real city.
- Four city bus shelters and two route buses: wait at the stop, board an actual simulated bus, travel on its road route and exit safely at a stop. The game reserves curbside bus bays at startup to avoid parking obstruction.
- Enter furnished office/reception, general-store, hospital, police-station and court interiors. Work at the correct job site, buy goods and obtain fictional health services. Public apartment lobbies are accessible; your private home remains resident-only.
- Airport terminal with game-cash check-in, gate/lounge and separate 3D jet/helicopter sightseeing passenger rides. No real bookings or real-world piloting.
- Simulated traffic incident reports, police desk, lawyer and court hearing with recorded game-cash fines/instalments. These are fictional and not an accurate representation of Indian law. No new violent attack mechanics.
- Additional daily objectives for getting ready at home, errands, household management, leisure and sleep. The existing five-stage guided day and old save format remain compatible.
- Nine sandbox cheat codes are discoverable in the menu; usage is recorded locally. Detailed vehicle bodywork, wheels, cabin and lower-detail distant vehicles; balcony props and storm drain details.
- Adaptive frame-budget controller reduces resolution and shadow update frequency during sustained rendering slowdown; single render-side updates per frame and cached visible labels reduce avoidable DOM churn. Physics and gameplay use the same collision logic. Device FPS depends on GPU; high quality is selectable.

### V12 — Waterfront, sports and personal style
- Colaba-inspired heritage arch, coastal pedestrian plaza, chai kiosk and a scheduled sightseeing ferry with a game-cash ticket, real looping boat motion and safe dry-land disembarkation.
- Community Sports Centre: walkable gym and accessible football, cricket and badminton practice rooms. Original skill/timing activities track scores, fitness, time and cash. Not full team-sports simulations.
- NAAW design studio: game-only custom uppers, soles and stitching, interactive 3D preview and purchase/equip, wardrobe presets and persistent owned sneakers. No real checkout or physical product order.
- Citizen conversation language preference (Hinglish, Hindi, Marathi, English), localized everyday small talk and bounded local topic memory. Existing job/shop/task dialogue remains authoritative; Marathi speech depends on installed voices. No external model, recorded voice actors or storage of raw messages.
- This is a staged original browser simulation. Full geographic replication, motion capture, UE5/Nanite/Lumen, real online multiplayer, all major accessible buildings and native mobile performance remain separate work; this release does not claim these capabilities.

### V13 — City systems
- Securely separated fictional wallet/savings transfers, transfer history and current-day income/expense dashboard. No real bank account or payments; existing jobs and business progression preserved.
- Fictional property directory with unique property IDs, structured game addresses and game-coordinate search. Linked interior entries navigate to actual accessible street entrances. Unverified real-world PIN and geographic coordinates stay absent.
- Original driver instruments, energy use, game-only petrol/EV charging, service and condition, headlights/indicators/hazards and braking/reverse lights. No real vehicle models/brand marks, no real service payments.
- Adaptive Low/Medium/High/Ultra and Auto web profiles with device caps and conservative 30/60 target pacing, touch sensitivity/size/opacity settings and standard Gamepad API compatibility. Physical device FPS, thermal and battery benchmarks remain unverified.
- Separate commercial platform local prototype is not bundled into this public static game. External business data, admin accounts, contracts, payments and analytics require their own secured backend, deployment and verified businesses. Fictional property directory is not a real commercial property registry.

### V14 — Mobile commute & offline life
- Open Phone → City Transit or Menu → Travel planner for the four real simulated bus stops, two local and two metro entrances and the Colaba sightseeing ferry. Rows are sorted by game-coordinate distance. Estimated bus arrivals follow the actual route vehicles; selecting a destination sets the existing GPS waypoint without teleporting or paying. Mission-locked navigation cannot be overwritten.
- Touch users can hold Sprint while steering the joystick, tap Jump and land with the existing jump physics, or hold Accelerate / Brake while steering a car. Driver exit now requires stopping first. Optional local haptics are best-effort on browsers with Vibration API; physical-device support varies.
- Explicit Offline play downloads a complete versioned local pack (about 12 MB) on HTTPS/localhost. It never caches user/account data or external websites; no offline checkout/real-time multiplayer, and external official NAAW gallery images or links can still require network access. Online requests are network-first; offline reload restores locally saved game progress. Remove offline pack frees the release cache without deleting a saved life. Installable web app manifest and original icons are included; installation varies by browser. Native phone export and physical-device FPS, battery/thermal performance remain unverified.
- This compact fictional city remains stylized, not a full or photo-real map of Mumbai.

Run `node scripts/qa-v14-offline-transit.cjs` with local Chrome (or set CHROME_PATH). The test starts an isolated localhost server and temporary browser context; it does not mutate user browser data.

### V15 — Integrated city marketplace directory
Open the in-game phone → Marketplace (also in Menu) to search the existing playable fictional retail, food, sports, entertainment and work venues by business name, game property ID, category or locality. View venue catalogue and set a waypoint to a real **in-game** exterior entrance. At Mumbai Central Plaza's interior browsing point, use the Marketplace catalogue desk. Original NAAW founding showroom and retail links remain; virtual shoe purchases still use existing gameplay. No actual business registrations, leases, payments, geographic addresses or third-party live data on GitHub Pages.

On an explicitly launched dedicated local gateway at http://localhost:8790/game/, select Connect local approved catalogue. It retrieves only the reviewed public directory from the local marketplace through a credential-free same-origin GET. The public hosted game never tries localhost. Proposed units not physically built are explicitly labeled, cannot be routed to as stores, and can instead route to the separate existing Central Plaza information desk. Reviewed external websites open only following player clicks; no auto-loaded remote photos, ad analytics, owner accounts or private contact details. No local API response is exported to GitHub or saved in the game cache.

## V16 — Collection permit & smoother city

**Game-only licensed display shop:** Phone → Game permit → mark the Police station. Walk to the real station entrance, press E/Interact, and use the fictional collection permit desk. The in-game ₹350 permit lasts seven game days; pending game incidents block issue and purchase. Then route to the licensed prop shop in Bandra West, explore the furnished room and buy sealed, non-functional display collectibles with game cash only. The permit and owned collection persist locally, and duplicate purchases/fees and expired or invalid game permits are rejected. This is an invented game rule, not any real firearms licence, transaction or acquisition service. No usable weapons, combat mechanics or real procurement are included.

**City Share:** A driver of an eligible fully stopped City Share traffic car may offer a voluntary fictional rental (₹180 game cash). Stand by a clear boarding side away from junctions, wait for the stopped-car prompt, then F / Drive and accept. The existing car physically transfers from AI traffic to the player's driveable fleet; moving cars and buses cannot be transferred. The driver steps out to the validated clear position, and existing driving collision/service/exit controls apply. Shared cars are session-only; ordinary player rentals and vehicle records retain existing behavior.

**Performance:** NPC personal-space loops reject distant neighbors using squared distances before computing roots and skip redundant collision queries for stationary bodies. Collision checks for actual NPC displacement and gameplay remain enabled. Graphics menu displays render scale and adaptive detail tier as diagnostics, not guaranteed FPS. Mobile still uses device-adaptive resolution/shadow/frame targets. The game is a stylized compact simulation, not a full-scale verified Mumbai digital twin; actual phone thermal performance is not measured.

**Regression tests:** `node scripts/qa-v16-licensed-unit.cjs`, `node scripts/qa-v16-licensed-browser.cjs`, `node scripts/qa-v16-shared-browser.cjs`, `node scripts/qa-v15-bus-boarding.cjs`, `node scripts/qa-v14-vehicle-touch.cjs`, `node scripts/qa-v15-commerce-browser.cjs`, `node scripts/qa-v14-offline-transit.cjs` and `node scripts/qa-v16-profile.cjs`. Browser tests accept CHROME_PATH for local Chromium. Profiling is a manual fixed-step CPU sample, not a physical-device FPS or battery benchmark.

**Struggle Story:** Phone → Life Story or Journal → Struggle Story opens four optional chapters. Freshen up and eat; commute and complete actual work; save ₹500 in the game bank and handle a household task; then meet neighbours, run an errand and either complete three distinct workdays or start an existing in-game business. Milestones complete automatically, in story order, and remain saved across game days; no free cash claim, extra reward, real payment or invented biography. Story verification: `node scripts/qa-v16-story-unit.cjs` and `node scripts/qa-v16-story-full-day.cjs`.

## V17 — Companion city & real home mirrors
Visit **Community Pet Care** in Community Park (Andheri) or open Phone → Pets & animals. Three original animated low-poly park dogs/cat patrol only walkable ground. Approach a community animal to meet it. Rescue adoption is free; choose Moti (dog) or Mishti (cat), one companion per save. Companion follows player on foot outside, waits away from vehicles, transport and indoor scenes, and can stay at the care park. Feed for ₹60 virtual game cash and play once per game day, with persistent bond and care status, no reward exploitation. No real pet, purchase or external data.

At each home washbasin the framed mirror is an actual planar reflection of the rendered scene/avatar, including in first person. Only the active nearby, facing mirror updates; reduced render targets (224 × 280 desktop, 144 × 180 coarse/mobile) and throttled refresh avoid continuous large extra render passes. This is a lightweight stylized scene, not photorealistic or measured on a physical smartphone.

Tests: `node scripts/qa-v17-pets-unit.cjs`; `node scripts/qa-v17-pets-browser.cjs` (Chrome path override via CHROME_PATH). The browser test exercises desktop/390×844 touch care, state persistence, actual joystick/keyboard walking and companion movement, home access and actual changed reflection pixels, with collision-camera sweep.

### Fictional Juhu coast & heritage hotel expansion
* Explore the pedestrian-only Juhu-inspired dry sand and promenade through the marked seawall crossing. Original sea, sand, shade, palms and staffed chaat kiosk; dry-land collision boundary prevents walking into the water. Phone route uses the seawall gate; atlas and maps include the coast. This is a compact fictional district, not a survey of the real beach.
* Sagar Palace is an original fictional five-star heritage-style game hotel, not associated with a real hotel or booking service. Reach the exterior door, then walk to reception. One game night costs ₹2,500 in **game cash** (through 11:00 next game day); no duplicate charge. Walk to the guest suite door to enter your private furnished room, rest once or sleep until next morning. The fitness club includes one meaningful workout per game day for checked-in guests. A suite can be left even after expiry. The paid stay persists in the local save.
* Desktop and 390×844 emulated touch keyboard/joystick approaches, sand boundary, vendor purchase, atlas route, hotel check-in and duplicate guard, guest-door gate, gym time/stamina, bed recovery and overnight sleep, save/reload and street return passed. The full camera sweep passed 7,872 probes on each viewport. Physical-device frame rate, heat and AAA photorealism remain unverified.

## V18 — Safer reverse gear
- **Desktop:** W moves forward; S brakes a moving forward car, then engages reverse after a stopped simulation frame. W likewise stops a reversing car before moving forward. A/D steer normally, with the steering reversal appropriate to backwards movement; Space brakes without changing direction. F only exits a fully stopped car.
- **Touch:** Stop, choose R · Reverse in the dashboard, hold the Reverse accelerator, steer with the joystick, Brake to stop, and select D · Forward for ordinary acceleration. Joystick down still reverses. Moving gear changes are refused; the selected indicator stays D/R even at rest. Reverse lamps remain lit whenever R is selected. Motorcycles cannot select reverse.
- Existing road collision, vehicle running costs, mobile controls, native V6 and all V17 city activities are retained. Normal gameplay is stylized; desktop browser and simulated mobile controls do not establish performance on physical phones.
- Regression tests: `node scripts/qa-v17-reverse-unit.cjs` and `node scripts/qa-v17-reverse-browser.cjs`. Baseline recording: `GAME_ROOT=/path/to/original-v17 node scripts/qa-v17-reverse-baseline.cjs`.

## V19 — Shared Mumbai auto-rickshaw passenger rides
- Find six fictional auto stands on the main-road pavements via Phone → City Transit → Auto or the city's transport atlas. Walk to the flagged curb, press E / Interact (F also works at the stand), choose a destination, and wait for the actual driver-controlled shared auto. Only board a stopped auto with a clear open-side approach. Estimated arrival can be delayed by traffic.
- The rear bench is physically seated, with an open-side step animation, sky/cabin view from the exterior and a switchable rear-seat camera (V / Seat view). The driver remains in front and drives the normal collision-checked road loop. No driving or teleporting the passenger.
- Pay ₹35 game cash once at actual boarding. Cancel waiting free, request the next safe stand while moving (F / E / Escape or Alight at next stop); exits require a stopped auto and clear pavement. Arrivals count toward the existing commute objective once daily. If the page reloads during a paid ride, the save returns to the last safe curb, retaining the fare. No real fares, payment, or real Mumbai route claims.


## V20 — Unified Mumbai Life, skinned humans, real-map Colaba and City Bus cabin
- One entry point: launch the normal life simulation at `index.html` and continue the existing save. The real-map district is accessible through Phone → Real Colaba, city atlas, or the Gateway-inspired waterfront interaction. Your prior game position, money, inventory and story state are retained while a bounded mapped district opens. It is a separate in-game travel scene, not a seamless replacement of the entire fictional Mumbai world.
- Real Colaba: about 705 × 689 m of real OpenStreetMap road/path and coastline geometry with approximate public building massing, mapped landmarks, free walk and guided routes. Keyboard/pointer and touch movement are bounded by the walkable mapped network. Not live GPS, real-world access guidance, verified interiors or a survey. Source dataset/conversion/ODbL attribution remain downloadable in `colaba-map/`.
- New 66-joint skinned commuter from licensed Ara/MakeHuman assets: real embedded walk, run, jump, idle, seated motion; nearby male and female citizens have idle/walk/talk gestures. Existing avatar collision and game-specific steering, eating and interaction gestures remain authoritative. Replace default shoes with the actual fitted in-game NAAW or custom pair; preserve wardrobe colors. Mobile lower mesh, bounded nearby actor budget, texture-size optimization and capped inactive actor cache. Fall back safely if an optional model is unavailable. See `assets/people-v9/ASSET-PROVENANCE.md` and `LICENSE.txt`. No claim of photo-real humans, real voice lip sync or native AAA device performance.
- Physical City Bus: approach stop, open route menu, wait for the actual fully stopped bus with an open door; pay ₹12 virtual money once then step from the curb through the door, walk the aisle and sit at a real seat with the new no-backpack model. V / Seat view switches interior/exterior. E/F/Escape or the Alight button requests a safe next stop; no moving alight. Physical aisle and door exit to clear pavement, commute credit once. Interrupted paid rides restore the last safe curb without duplicate charges. Existing auto passenger rides remain: ₹35 one charge, six stops and actual rear bench, now upgraded seated visual.
- Entire life simulation and local real-map assets are included in the explicit offline download. Existing V19 reverse gear, NAAW catalog, story, pets, hotel, marketplace and daily activities remain. This is browser gameplay with original stylized city plus a real-geography pilot; native Godot version remains separate and unchanged by this release.

### V21: mapped Colaba driving (Jan 1)
- Existing playable city and NAAW retain the detailed browser assets. Enter the bounded real Colaba area from the Atlas, phone or Gateway, then choose Drive mapped roads. Forward/reverse, steering, brake, wheel animation, cockpit/chase view, skinned seated driver and safe parking are integrated; controls work with keyboard and emulated touch. The full city is not a 1:1 reconstruction or a photoreal Unreal build.

### V22: Colaba streets
- Reuses licensed photographic PBR road/pavement/plaster textures, animated water, nearby daylight shadows, illustrative building facade details and existing skinned commuter with actual walking/idle animation. Preserves OSM-mapped footprint and road geometry; architectural façades are still illustrative, not verified building scans.

### V23: NAAW 24/7
- Both NAAW venues remain open at every simulated and live IST hour. Actual shop entry, interactive catalog and existing game prices remain unchanged. Other venues retain their scheduled opening hours. These are virtual hours, not real-world retail hours.

### V24: Marine Drive–Churchgate mapped expansion
- Actual OSM public road/coastline extract for a bounded 915×967 m district (155 mapped roads/paths, 569 segments, 27 public/commercial footprints, 12 landmarks, 465 graph nodes, 512 edges), including Churchgate railway station, Eros Cinema and Marine Drive public street. Source and ODbL data in marine-map. Drive and walk from the existing atlas/phone; exact parent save retained, no new fare or real navigation. Approximate geometry and illustrative facades, not station interiors or the full Mumbai map. Colaba and NAAW 24/7 retained.

### V25: corrected direction controls
- Right and left now match the camera screen for keyboard arrows, A/D and touch joystick. Mapped-district free-walk controls are camera-relative (drag to turn the view), and steering has the correct sign for forward and reverse. Existing gear safeguards, world boundaries, NAAW store hours and save persistence retained.

### V26: NAAW virtual studio
- Official NAAW photo reference and catalog gallery, neutral product light and view-adaptive framing, side/top/heel/outsole and optional hand pose, separate on-feet visualization using licensed commuter lower-leg clothing geometry, explicit virtual checkout or free equip of owned pair. Samples never mutate worn shoes or inventory. Real catalog photos are genuine; 3D shoe models and on-feet fit are illustrative photo-referenced approximations, not official scans or fit guarantees.

### V27 mapped street citizens
Colaba and Marine Drive now include licensed skinned animated citizens on validated mapped surface footpaths, excluding motor-road corridors and named underground links. Local bounded density is 9 desktop / 5 mobile, with idle/walk routines and distance-based reuse. These are simulated local routines, not real people, traffic counts or full-city population. All V26 NAAW features, route navigation, driving and offline saves are retained.

### V28 mapped district transfer (2 Jan 2027)
The existing city portal now allows free direct transfer between the two real mapped districts without resuming the parent game. Both directions are accessible on desktop and simulated touch; the player must park and leave the car before changing districts. This is not a continuous geographic road or real transport service. Main wallet, clock, save, and location are unchanged. Same-origin validated messages and fresh per-district tokens reject stale/forged events. Desktop/mobile transfer and parking tests, exact parent-state restoration, 118-file offline cache, plus NAAW showroom desktop and portrait/landscape purchase/try-on/save regression all passed.

### V29 optical lighting and imported sports coupe (2 Jan 2027)
A 1K CC0 Poly Haven photographic HDRI from Wide Street 02 is used for indirect daylight and paint/glass reflections, not as a photograph of Mumbai. Original dynamic evening, weather, night and interior lighting remain. Actual Mumbai mapped footprints retain their prior geometry; illustrative mullions, lintels, window sills, cornices, upper-floor balconies, and bounded street furniture enrich the streets. Furniture is outside mapped road/path corridors, footprints and sea. The street route uses a single instanced narrow dotted guide instead of a turquoise carpet. Both mapped districts now offer a separate drivable high-detail imported blue sports coupe, with conservative mapped-road collision dimensions, original four independently articulated wheels, front steering, animated seated character, actual speed/gear/distance texture updates, cockpit and chase views, forward/reverse/braking and safe parking. No replacement of the existing fictional-city cars, physical phone performance, vehicle brand endorsement or 1:1 photorealistic city claim.
- **Mid-Engine Sports Coupe by [Vinish.Dev](https://vinish.dev/free-3d-models/sports-cars), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**, adapted scale, steering/spin pivots, animated driver and live digital dashboard.
- **Wide Street 02 by Sergej Majboroda / [Poly Haven](https://polyhaven.com/a/wide_street_02), CC0**, photographic indirect light only. Exact sources, checksums and licenses: assets/visual-v29/PROVENANCE.md.
- Tested desktop and simulated portrait/landscape touch, actual imported model drive, reverse, parking and camera, mapped footpaths/citizen regressions, direct transfer and exact state return, 121-entry offline cache including sports coupe/HDR in both districts, and NAAW try-on/checkout/save regressions.
