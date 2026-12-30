// A handset you can actually hold: iPhone-style or Android-style home screen, an app grid, settings,
// and "Raasta", a maps app with search, a road route, distance/ETA and turn-by-turn directions.
// The game passes in what the phone may use (state, places, the city, app launchers) so this file
// stays free of game internals.

// Road centre-lines of the neighbourhood: the two main roads and the ring road round them.
const NODES = { W: [-96, 0], C: [0, 0], E: [96, 0], N: [0, -76], S: [0, 76], NW: [-96, -76], NE: [96, -76], SW: [-96, 76], SE: [96, 76], HE: [110,0], HB: [186,0], HN: [186,-46], HS: [186,46], HW: [110,46] };
const EDGES = [['W', 'C'], ['C', 'E'], ['N', 'C'], ['C', 'S'], ['NW', 'N'], ['N', 'NE'], ['SW', 'S'], ['S', 'SE'], ['NW', 'W'], ['W', 'SW'], ['NE', 'E'], ['E', 'SE'], ['E','HE'], ['HE','HB'], ['HB','HN'], ['HB','HS'], ['HS','HW'], ['HW','HE']];

function project(px, pz, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz; let t = ((px - a[0]) * dx + (pz - a[1]) * dz) / l2; t = Math.max(0, Math.min(1, t)); const x = a[0] + dx * t, z = a[1] + dz * t; return { x, z, t, d: Math.hypot(px - x, pz - z) }; }
function nearestOnRoad(x, z) { let best = null; for (const [a, b] of EDGES) { const p = project(x, z, NODES[a], NODES[b]); if (!best || p.d < best.d) best = { ...p, a, b }; } return best; }

// Shortest road route from (sx,sz) to (tx,tz): off-road leg, roads, off-road leg.
export function roadRoute(sx, sz, tx, tz) {
  // Coast access is via the physical seawall gap at z=-46, not across the wall.
  const fromBeach=sx<-102.5,toBeach=tx<-102.5;
  if(fromBeach&&toBeach)return [[sx,sz],[tx,tz]];
  if(toBeach)return [...roadRoute(sx,sz,-101.8,-46),[-108,-46],[tx,tz]];
  if(fromBeach)return [[sx,sz],[-108,-46],...roadRoute(-101.8,-46,tx,tz)];
  const s = nearestOnRoad(sx, sz), t = nearestOnRoad(tx, tz);
  if (s.a === t.a && s.b === t.b || Math.hypot(sx - tx, sz - tz) < 12) return [[sx, sz], [s.x, s.z], [t.x, t.z], [tx, tz]].filter((p, i, A) => i === 0 || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > .5);
  const pos = { ...NODES, _s: [s.x, s.z], _t: [t.x, t.z] }, adj = {};
  const link = (a, b) => { const w = Math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1]); (adj[a] ||= []).push([b, w]); (adj[b] ||= []).push([a, w]); };
  for (const [a, b] of EDGES) { if ((a === s.a && b === s.b) || (a === t.a && b === t.b)) continue; link(a, b); }
  for (const [p, key] of [[s, '_s'], [t, '_t']]) { link(key, p.a); link(key, p.b); }
  if (s.a === t.a && s.b === t.b) link('_s', '_t');
  const dist = { _s: 0 }, prev = {}, done = new Set();
  for (;;) { let u = null; for (const k in dist) if (!done.has(k) && (u === null || dist[k] < dist[u])) u = k; if (u === null || u === '_t') break; done.add(u); for (const [v, w] of adj[u] || []) if (dist[u] + w < (dist[v] ?? Infinity)) { dist[v] = dist[u] + w; prev[v] = u; } }
  const path = []; for (let k = '_t'; k; k = prev[k]) path.unshift(pos[k]);
  const pts = [[sx, sz], ...path, [tx, tz]];
  return pts.filter((p, i, A) => i === 0 || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > .5);
}
const segLen = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export function routeLength(r) { let L = 0; for (let i = 1; i < r.length; i++) L += segLen(r[i - 1], r[i]); return L; }

// Where the player is along the route, the next turn and how far it is.
export function guidance(route, x, z) {
  let bi = 0, bp = null; for (let i = 0; i < route.length - 1; i++) { const p = project(x, z, route[i], route[i + 1]); if (!bp || p.d < bp.d) { bp = p; bi = i; } }
  let left = segLen([bp.x, bp.z], route[bi + 1]); for (let i = bi + 1; i < route.length - 1; i++) left += segLen(route[i], route[i + 1]);
  let toTurn = segLen([bp.x, bp.z], route[bi + 1]), turn = null;
  for (let j = bi + 1; j < route.length - 1; j++) {
    const a = route[j - 1], b = route[j], c = route[j + 1]; const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [c[0] - b[0], c[1] - b[1]];
    const cross = d1[0] * d2[1] - d1[1] * d2[0], dot = d1[0] * d2[0] + d1[1] * d2[1], ang = Math.atan2(cross, dot);
    if (Math.abs(ang) > .5) { turn = ang > 0 ? 'right' : 'left'; break; } toTurn += segLen(b, c);
  }
  return { left, toTurn, turn, off: bp.d };
}

const CSS = `
#phone{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(6,10,9,.55);backdrop-filter:blur(2px)}
#phone .ph{position:relative;width:340px;height:700px;max-height:94vh;background:#0b0b0c;box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 0 0 2px #2a2b2e;padding:11px}
#phone .ph.ios{border-radius:52px}#phone .ph.android{border-radius:30px}
#phone .scr{position:relative;width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;font:14px/1.3 -apple-system,system-ui,Segoe UI,Roboto,sans-serif;color:#fff}
#phone .ios .scr{border-radius:42px}#phone .android .scr{border-radius:22px}
#phone .wall-ios{background:radial-gradient(120% 80% at 20% 10%,#ffb36b 0,#e0577c 35%,#5a3fb8 70%,#1d2a6b 100%)}
#phone .wall-android{background:linear-gradient(160deg,#0f5b4f 0,#1d8f74 40%,#d9e7c9 100%)}
#phone .bar{height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 26px 0 30px;font-weight:600;font-size:14px;flex:none;z-index:2}
#phone .android .bar{height:30px;padding:0 16px;font-size:12.5px;font-weight:500}
#phone .island{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:104px;height:30px;border-radius:18px;background:#000;z-index:3}
#phone .punch{position:absolute;top:9px;left:50%;transform:translateX(-50%);width:12px;height:12px;border-radius:50%;background:#000;z-index:3;box-shadow:0 0 0 2px #111}
#phone .body{flex:1;overflow:auto;position:relative}
#phone .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 8px;padding:18px 16px}
#phone .app{display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;background:none;border:0;color:#fff;font:inherit;padding:0}
#phone .ico{width:58px;height:58px;display:flex;align-items:center;justify-content:center;font-size:29px;box-shadow:0 2px 8px rgba(0,0,0,.25)}
#phone .ios .ico{border-radius:14px}#phone .android .ico{border-radius:50%}
#phone .app span{font-size:11.5px;text-shadow:0 1px 2px rgba(0,0,0,.5);max-width:74px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#phone .dock{margin:0 12px 10px;padding:12px 10px;border-radius:30px;background:rgba(255,255,255,.22);backdrop-filter:blur(10px);display:flex;justify-content:space-around;flex:none}
#phone .gsearch{margin:4px 16px 10px;height:44px;border-radius:22px;background:rgba(255,255,255,.92);color:#444;display:flex;align-items:center;padding:0 16px;gap:10px;flex:none;font-size:14px;cursor:pointer}
#phone .homebar{height:22px;flex:none;display:flex;align-items:center;justify-content:center}
#phone .homebar i{width:130px;height:5px;border-radius:3px;background:rgba(255,255,255,.85);cursor:pointer}
#phone .navbar{height:44px;flex:none;display:flex;justify-content:space-around;align-items:center;font-size:18px;color:#fff;background:rgba(0,0,0,.25)}
#phone .navbar b{cursor:pointer;padding:6px 18px;font-weight:400}
#phone .appview{background:#fff;color:#1d1d1f}
#phone .appview .bar{color:#111}
#phone .hdr{display:flex;align-items:center;gap:10px;padding:6px 14px 8px;font-weight:700;font-size:18px}
#phone .hdr button{border:0;background:#eef0f3;border-radius:16px;padding:4px 10px;font:inherit;font-size:13px;cursor:pointer;color:#222}
#phone .search{margin:0 12px 8px;display:flex;align-items:center;gap:8px;background:#f1f3f4;border-radius:22px;padding:9px 14px;color:#555}
#phone .search input{border:0;background:none;outline:none;font:inherit;flex:1;color:#111}
#phone .chips{display:flex;gap:6px;overflow-x:auto;padding:0 12px 8px}
#phone .chips button{flex:none;border:1px solid #dadce0;background:#fff;border-radius:16px;padding:5px 11px;font:inherit;font-size:12.5px;cursor:pointer;color:#202124}
#phone canvas.map{display:block;width:100%;background:#e8eaed}
#phone .list{padding:0 0 10px}
#phone .item{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #f0f0f0;cursor:pointer}
#phone .item:hover{background:#f6f8fa}
#phone .item .em{width:34px;height:34px;border-radius:50%;background:#e8f0fe;display:flex;align-items:center;justify-content:center;font-size:17px;flex:none}
#phone .item small{display:block;color:#666;font-size:12px}
#phone .card{margin:10px 12px;padding:12px 14px;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.12);background:#fff}
#phone .card h3{margin:0 0 4px;font-size:17px}
#phone .card .eta{color:#188038;font-weight:700;font-size:16px}
#phone .row2{display:flex;gap:8px;margin-top:10px}
#phone .row2 button{flex:1;border:0;border-radius:20px;padding:10px;font:inherit;font-weight:600;cursor:pointer}
#phone .go{background:#1a73e8;color:#fff}#phone .sec{background:#e8f0fe;color:#1a73e8}
#phone .set{padding:4px 0}
#phone .set label{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid #eee;cursor:pointer}
#navBanner{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:20;background:#0b6b4f;color:#fff;border-radius:14px;padding:10px 16px;display:flex;align-items:center;gap:12px;font:600 15px/1.25 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);pointer-events:none}
#navBanner .arr{font-size:30px;line-height:1}
#navBanner small{display:block;font-weight:500;opacity:.85;font-size:12.5px}
`;

export function createPhone(api) {
  let el = null, styleKey = () => api.state().phoneStyle || 'ios', nav = null, navEl = null, navT = 0;
  function css() { if (!document.getElementById('phoneCss')) { const s = document.createElement('style'); s.id = 'phoneCss'; s.textContent = CSS; document.head.appendChild(s); } }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function clock() { const t = api.state().time || 0; const h = Math.floor(t / 60) % 24, m = Math.floor(t % 60); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }
  function frame(inner, opts = {}) {
    const ios = styleKey() === 'ios', light = opts.light;
    const bar = `<div class="bar" style="${light ? 'color:#111' : ''}"><span>${clock()}</span><span>${ios ? '▂▄▆ 5G ▮▮▮' : '5G ▾ ▮ 78%'}</span></div>`;
    const bottom = ios ? `<div class="homebar"><i data-home style="${light ? 'background:#111' : ''}"></i></div>` : `<div class="navbar" style="${light ? 'background:#f2f2f2;color:#333' : ''}"><b data-back>◁</b><b data-home>○</b><b data-close>□</b></div>`;
    return `<div class="ph ${ios ? 'ios' : 'android'}"><div class="scr ${opts.light ? 'appview' : ios ? 'wall-ios' : 'wall-android'}">${ios ? '<div class="island"></div>' : '<div class="punch"></div>'}${bar}<div class="body">${inner}</div>${bottom}</div></div>`;
  }
  function mount(html, onBack) {
    if (!el) { el = document.createElement('div'); el.id = 'phone'; document.body.appendChild(el); el.addEventListener('pointerdown', e => { if (e.target === el) close(); }); }
    el.innerHTML = html;
    el.querySelectorAll('[data-home]').forEach(b => b.onclick = home);
    el.querySelectorAll('[data-back]').forEach(b => b.onclick = onBack || home);
    el.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  }
  function open() { css(); api.pause(true); home(); }
  function close() { el?.remove(); el = null; api.pause(false); }
  const isOpen = () => !!el;
  function launch(fn) { close(); fn(); }

  function home() {
    const ios = styleKey() === 'ios';
    const apps = [{ id: 'maps', name: 'Raasta', em: '🗺️', bg: '#fff', run: () => maps() }, ...api.apps(), { id: 'settings', name: 'Settings', em: '⚙️', bg: ios ? '#8e8e93' : '#5f6368', run: () => settings() }];
    const tile = a => a.url ? `<a class="app" href="${a.url}" target="_blank" rel="noopener noreferrer" aria-label="NAAW official website" style="text-decoration:none;color:inherit"><div class="ico" style="background:${a.bg}">${a.em}</div><span>${esc(a.name)}</span></a>` : `<button class="app" data-app="${a.id}"><div class="ico" style="background:${a.bg}">${a.em}</div><span>${esc(a.name)}</span></button>`;
    const dockIds = ['maps', 'ride', 'food0', 'money'];
    const grid = apps.filter(a => !ios || !dockIds.includes(a.id));
    const inner = (ios ? '' : `<div style="padding:22px 20px 0;font-size:46px;font-weight:300">${clock()}</div><div style="padding:0 22px 6px;opacity:.85">Mumbai · ${api.weatherText()}</div>`) + `<div class="grid">${grid.map(tile).join('')}</div>`;
    let html = frame(inner);
    if (ios) html = html.replace('<div class="homebar">', `<div class="dock">${apps.filter(a => dockIds.includes(a.id)).map(tile).join('')}</div><div class="homebar">`);
    else html = html.replace('<div class="navbar"', `<div class="gsearch" data-app="maps">🔍 <span>Search a place</span></div><div class="navbar"`);
    mount(html);
    el.querySelectorAll('[data-app]').forEach(b => b.onclick = () => { const a = apps.find(x => x.id === b.dataset.app); if (!a) return; if (a.id === 'maps' || a.id === 'settings') a.run(); else launch(a.run); });
  }

  function settings() {
    const s = styleKey();
    mount(frame(`<div class="hdr"><button data-back>‹ Back</button>Settings</div><div class="set">
      <label data-style="ios"><span>📱 iPhone style</span><b>${s === 'ios' ? '✓' : ''}</b></label>
      <label data-style="android"><span>🤖 Android style</span><b>${s === 'android' ? '✓' : ''}</b></label>
      <label><span>🔋 Battery</span><span>78%</span></label><label><span>📶 Network</span><span>Mumbai 5G</span></label></div>`, { light: true }), home);
    el.querySelectorAll('[data-style]').forEach(b => b.onclick = () => { api.state().phoneStyle = b.dataset.style; settings(); });
  }

  // ---- Raasta (maps) ----
  let picked = null, query = '';
  const EM = { home: '🏠', work: '💼', store: '🛍️', travel: '🚉', food: '🍽️', cafe: '☕', mall: '🏬', shoe: '👟', experience: '👟', park: '🌳' };
  function places() { const p = api.player(); return api.places().map(s => ({ ...s, dist: Math.round(Math.hypot(s.x - p.x, s.z - p.z)) })).sort((a, b) => a.dist - b.dist); }
  function maps() {
    const all = places(), q = query.toLowerCase(), list = q ? all.filter(s => (s.label + ' ' + (s.sub || '') + ' ' + (s.district || '')).toLowerCase().includes(q)) : all;
    const chips = [['🏠 Ghar', 'home'], ['💼 Kaam', 'work'], ['🚉 Station', 'travel'], ['🛍️ Dukaan', 'store']];
    const sel = picked && all.find(s => s.id === picked);
    let route = null, info = '';
    if (sel) { const p = api.player(); route = roadRoute(p.x, p.z, sel.x, sel.z); const L = routeLength(route); info = `<div class="card"><h3>${esc(sel.label)}</h3><div style="color:#555;font-size:13px">${esc(sel.sub || sel.district || '')}</div><div style="margin-top:6px"><span class="eta">🚶 ${Math.max(1, Math.round(L / 1.35 / 60 * 10) / 10)} min</span> · 🚗 ${Math.max(1, Math.round(L / 9))} s · ${Math.round(L)} m</div><div class="row2"><button class="go" data-go>▶ Start</button><button class="sec" data-clear>✕</button></div></div>`; }
    const inner = `<div class="search">🔍<input placeholder="Kahan jaana hai?" value="${esc(query)}"></div><div class="chips">${chips.map(([t, k]) => `<button data-kind="${k}">${t}</button>`).join('')}</div><canvas class="map" width="636" height="520"></canvas>${info}<div class="list">${(sel ? [] : list.slice(0, 30)).map(s => `<div class="item" data-id="${s.id}"><div class="em">${EM[s.kind] || EM[s.type] || '📍'}</div><div>${esc(s.label)}<small>${esc(s.district || s.sub || '')} · ${s.dist} m</small></div></div>`).join('')}</div>`;
    mount(frame(`<div class="hdr"><button data-back>‹</button>Raasta</div>` + inner, { light: true }), home);
    const inp = el.querySelector('input'); inp.oninput = () => { query = inp.value; const pos = inp.selectionStart; maps(); const n = el.querySelector('input'); n.focus(); n.setSelectionRange(pos, pos); };
    inp.onkeydown = e => e.stopPropagation();
    el.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => { const s = places().find(x => x.kind === b.dataset.kind || (b.dataset.kind === 'home' && x.id === api.homeId()) || (b.dataset.kind === 'work' && x.id === api.workId())); const want = b.dataset.kind === 'home' ? api.homeId() : b.dataset.kind === 'work' ? api.workId() : s?.id; if (want) { picked = want; maps(); } });
    el.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { picked = b.dataset.id; maps(); });
    el.querySelector('[data-go]')?.addEventListener('click', () => { startNav(sel); close(); });
    el.querySelector('[data-clear]')?.addEventListener('click', () => { picked = null; stopNav(); maps(); });
    drawMap(el.querySelector('canvas'), route, sel);
  }
  function drawMap(cv, route, dest) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, p = api.player(), heading = api.heading();
    const sc = Math.min(W / 350, H / 190), px = x => W / 2 + (x-30) * sc, pz = z => H / 2 + z * sc;
    c.fillStyle = '#eef0eb'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#9fc9e8'; c.fillRect(0, 0, px(-104), H); c.fillStyle='#e1cda1';c.fillRect(px(-137),pz(-66),34*sc,37*sc);
    c.fillStyle = '#c9e7c3'; for (const [x, z, w, d] of [[-36.5, -14, 6, 5], [42, 14, 6, 5], [-12.7, 14, 6, 5], [42, -14, 6, 5], [14, -40, 18, 14]]) c.fillRect(px(x - w / 2), pz(z - d / 2), w * sc, d * sc);
    c.fillStyle = '#dcdad5'; for (const r of api.buildings()) c.fillRect(px(r.x - r.w / 2), pz(r.z - r.d / 2), r.w * sc, r.d * sc);
    const road = (x0, z0, x1, z1, wd) => { c.lineCap = 'butt'; c.strokeStyle = '#c4c7cc'; c.lineWidth = (wd + 1.4) * sc; c.beginPath(); c.moveTo(px(x0), pz(z0)); c.lineTo(px(x1), pz(z1)); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = wd * sc; c.stroke(); };
    for (const [a, b] of EDGES) road(NODES[a][0], NODES[a][1], NODES[b][0], NODES[b][1], (a === 'C' || b === 'C') ? 14.8 : 12);
    c.strokeStyle = '#fbbc04'; c.lineWidth = 1.2 * sc; c.setLineDash([3 * sc, 3 * sc]); c.beginPath(); c.moveTo(px(0), pz(-101)); c.lineTo(px(0), pz(101)); c.stroke(); c.setLineDash([]);
    c.font = `${Math.round(10 * sc / 2.7)}px system-ui`; c.textAlign = 'center';
    for (const s of api.places()) { if (s.kind === 'home' && s.id !== api.homeId()) continue; c.fillStyle = s.kind === 'home' ? '#e8710a' : s.kind === 'work' ? '#188038' : s.kind === 'travel' ? '#5f6368' : '#a142f4'; c.beginPath(); c.arc(px(s.x), pz(s.z), 2.4 * sc / 2.7 * 2, 0, Math.PI * 2); c.fill(); if (sc > 2) { c.fillStyle = '#3c4043'; c.fillText(s.label.length > 18 ? s.label.slice(0, 17) + '…' : s.label, px(s.x), pz(s.z) - 7); } }
    if (route) { c.strokeStyle = '#1a73e8'; c.lineWidth = 3.2 * sc / 2.7 * 2; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); route.forEach((q, i) => i ? c.lineTo(px(q[0]), pz(q[1])) : c.moveTo(px(q[0]), pz(q[1]))); c.stroke(); }
    if (dest) { const x = px(dest.x), y = pz(dest.z); c.fillStyle = '#ea4335'; c.beginPath(); c.arc(x, y - 14, 9, Math.PI, 0); c.lineTo(x, y); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 14, 3.5, 0, 7); c.fill(); }
    const x = px(p.x), y = pz(p.z); c.fillStyle = 'rgba(26,115,232,.18)';
    c.save(); c.translate(x, y); c.rotate(-heading); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 26, Math.PI / 2 - .45, Math.PI / 2 + .45); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); c.fillStyle = '#1a73e8'; c.beginPath(); c.arc(x, y, 5.5, 0, 7); c.fill();
  }

  // ---- turn-by-turn navigation shown on the game screen ----
  function startNav(dest) { if (!dest) return; nav = { id: dest.id, label: dest.label, x: dest.x, z: dest.z, route: null, t: 0 }; api.setWaypoint(dest.id); api.toast('Raasta: ' + dest.label + ' ke liye route shuru'); }
  function stopNav() { nav = null; navEl?.remove(); navEl = null; }
  function step(dt) {
    if (!nav) return; navT -= dt; if (navT > 0) return; navT = .25;
    if (api.waypoint() !== nav.id) { stopNav(); return; }
    const p = api.player(); if (!nav.route || (nav.t -= .25) <= 0) { nav.route = roadRoute(p.x, p.z, nav.x, nav.z); nav.t = 2; }
    const g = guidance(nav.route, p.x, p.z);
    if (!navEl) { navEl = document.createElement('div'); navEl.id = 'navBanner'; document.body.appendChild(navEl); }
    navEl.style.display = api.hidden() ? 'none' : 'flex';
    if (g.left < 7) { api.toast('Pahunch gaye: ' + nav.label); api.setWaypoint(null); stopNav(); return; }
    const m = Math.round(g.toTurn / 5) * 5, arr = g.turn === 'right' ? '↱' : g.turn === 'left' ? '↰' : '↑';
    const txt = g.turn ? `${m} m mein ${g.turn === 'right' ? 'daayen' : 'baayen'} mudo` : `Seedha chalo · ${Math.round(g.left)} m`;
    const mins = Math.max(1, Math.round(g.left / (api.driving() ? 9 : 1.35) / 6) / 10);
    navEl.innerHTML = `<span class="arr">${arr}</span><span>${txt}<small>${esc(nav.label)} · ${Math.round(g.left)} m · ~${mins} min</small></span>`;
  }
  return { open, close, isOpen, step, stopNav };
}
