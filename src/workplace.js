// The place you work during a shift: you sit at your own desk in the office
// (or stand behind the counter in a shop), with colleagues and customers around you.
import * as THREE from 'three';
import {human} from './world.js';

const KIND = {lotus: 'desk', kalpana: 'desk', rafiq: 'counter', chai: 'counter', naaw: 'counter'};
const LOOK = {
  lotus: {name: 'LOTUS LEDGER', sub: 'Chartered Accountants', wall: 0xe9e4da, accent: 0x2e6b57, floor: 0x8a6a4c, screen: 'sheet'},
  kalpana: {name: 'KALPANA BRAND WORKS', sub: 'Advertising studio', wall: 0x2f2c3a, accent: 0xe0553a, floor: 0x5a5a5e, screen: 'design'},
  rafiq: {name: 'RAFIQ GENERAL STORE', sub: 'Kirana · Daily needs', wall: 0xe8d7b0, accent: 0x2f6b3a, floor: 0x9a8f7e, goods: 'kirana'},
  chai: {name: 'ANITA TAI KI CHAI', sub: 'Cutting · Vada pav · Poha', wall: 0xf0d29a, accent: 0xb5361e, floor: 0x7c6a58, goods: 'chai'},
  naaw: {name: 'NAAW SNEAKERS', sub: 'Shop floor', wall: 0xf3eee8, accent: 0x1f1f1f, floor: 0xcfc6bb, goods: 'shoes'},
};

const mats = new Map();
const M = (c, r = .8, m = 0, extra) => { const k = c + '|' + r + '|' + m + (extra ? JSON.stringify(Object.keys(extra)) : ''); if (!extra && mats.has(k)) return mats.get(k); const x = new THREE.MeshStandardMaterial({color: c, roughness: r, metalness: m, ...extra}); if (!extra) mats.set(k, x); return x; };
function add(parent, geo, mat, x, y, z, cast = true) { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o; }
const B = (p, w, h, d, mat, x, y, z, cast) => add(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z, cast);
const C = (p, rt, rb, h, mat, x, y, z, seg = 18) => add(p, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function skyline(day) {
  return canvasTex(1024, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (day) { gr.addColorStop(0, '#8fb7d8'); gr.addColorStop(1, '#e6e1d2'); } else { gr.addColorStop(0, '#0c1424'); gr.addColorStop(1, '#2c3346'); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let x = 0, s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    while (x < w) {
      const bw = 40 + r() * 90, bh = 90 + r() * 230;
      g.fillStyle = day ? `rgb(${120 + r() * 40},${125 + r() * 40},${135 + r() * 40})` : '#141a26';
      g.fillRect(x, h - bh, bw, bh);
      for (let y = h - bh + 10; y < h - 10; y += 14) for (let wx = x + 6; wx < x + bw - 8; wx += 12) {
        if (r() < (day ? .5 : .35)) { g.fillStyle = day ? 'rgba(40,55,70,.55)' : `rgba(255,${200 + r() * 40},${120 + r() * 60},.9)`; g.fillRect(wx, y, 6, 8); }
      }
      x += bw + 2;
    }
  });
}
function screenTex(kind) {
  return canvasTex(512, 320, (g, w, h) => {
    if (kind === 'design') {
      g.fillStyle = '#1e1e24'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#2c2c34'; g.fillRect(0, 0, 60, h); g.fillRect(w - 110, 0, 110, h);
      const art = g.createLinearGradient(80, 40, 380, 280); art.addColorStop(0, '#e0553a'); art.addColorStop(1, '#f2b23a');
      g.fillStyle = art; g.fillRect(80, 40, 300, 240);
      g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.fillText('Har kadam,', 100, 140); g.fillText('ek kahani', 100, 180);
      g.fillStyle = '#7d7d8a'; for (let i = 0; i < 9; i++) g.fillRect(w - 98, 20 + i * 30, 80, 14);
    } else {
      g.fillStyle = '#f7f9fa'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1f6b4a'; g.fillRect(0, 0, w, 26);
      g.fillStyle = '#fff'; g.font = 'bold 14px sans-serif'; g.fillText('Ledger · Dec', 10, 18);
      g.strokeStyle = '#d5dbdf'; g.lineWidth = 1;
      for (let y = 40; y < h; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      for (let x = 0; x < w; x += 85) { g.beginPath(); g.moveTo(x, 26); g.lineTo(x, h); g.stroke(); }
      g.fillStyle = '#39424a'; g.font = '11px monospace';
      for (let y = 53, i = 0; y < h; y += 18, i++) { g.fillText(['Patel Traders', 'Sai Elect.', 'Mehta & Sons', 'Kumar Print', 'Shree Log.', 'Joshi Cater.'][i % 6], 6, y); g.fillText('₹' + (12000 + i * 3137 % 80000).toLocaleString('en-IN'), 92, y); g.fillText('GST 18%', 180, y); }
    }
  });
}
function signTex(name, sub, bg, fg) {
  return canvasTex(1024, 256, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.textAlign = 'center'; g.font = '800 92px Inter, Arial, sans-serif'; g.fillText(name, w / 2, 130);
    g.font = '500 40px Inter, Arial, sans-serif'; g.globalAlpha = .8; g.fillText(sub, w / 2, 200);
  });
}

function seat(p, k = 1) {
  p.legs.forEach(l => { l.thigh.rotation.x = -1.5 * k; l.knee.rotation.x = 1.45 * k; });
  p.arms.forEach(a => { a.shoulder.rotation.x = -.42 * k; a.shoulder.rotation.z = 0; if (a.elbow) a.elbow.rotation.x = -1.12 * k; });
}
function stand(p) {
  p.legs.forEach(l => { l.thigh.rotation.x = 0; l.knee.rotation.x = 0; });
  p.arms.forEach(a => { a.shoulder.rotation.x = 0; if (a.elbow) a.elbow.rotation.x = 0; });
}

function chair(p, x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  const dark = M(0x23262b, .55, .2), metal = M(0x8d9298, .35, .8);
  C(g, .03, .03, .42, metal, 0, .22, 0, 8);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, leg = B(g, .03, .03, .3, metal, Math.sin(a) * .14, .04, Math.cos(a) * .14); leg.rotation.y = a; }
  B(g, .5, .07, .48, dark, 0, .46, 0);
  const back = B(g, .48, .55, .06, dark, 0, .8, -.25); back.rotation.x = -.1;
  return g;
}
function deskSet(p, x, z, screen, mine) {
  const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g);
  const top = M(0xd9cfc0, .45), leg = M(0x3a3d42, .4, .6), black = M(0x16181b, .4, .3);
  B(g, 1.5, .04, .75, top, 0, .74, 0);
  for (const sx of [-.7, .7]) B(g, .04, .72, .66, leg, sx, .36, 0);
  B(g, .06, .36, .05, black, 0, .92, -.3);
  B(g, .22, .02, .16, black, 0, .76, -.28);
  const scr = new THREE.MeshStandardMaterial({color: 0x000000, emissive: 0xffffff, emissiveMap: screen, emissiveIntensity: mine ? .62 : .55, roughness: .3});
  B(g, .64, .4, .025, black, 0, 1.12, -.25);
  const face = add(g, new THREE.PlaneGeometry(.6, .36), scr, 0, 1.12, -.235, false);
  void face;
  B(g, .42, .018, .14, M(0x2b2e33, .5), 0, .76, .08);
  B(g, .06, .02, .1, M(0x2b2e33, .5), .3, .76, .1);
  const mug = C(g, .04, .036, .1, M(0xf2efe8, .35), -.5, .81, .05, 14); void mug;
  if (mine) {
    C(g, .07, .06, .13, M(0xa45a3a, .8), .6, .81, -.22, 12);
    const leaf = M(0x3f7a3a, .8);
    for (let i = 0; i < 6; i++) { const l = add(g, new THREE.SphereGeometry(.07, 8, 6), leaf, .6 + Math.sin(i) * .05, .93 + (i % 3) * .04, -.22 + Math.cos(i) * .05); l.scale.set(1, 1.5, .5); l.rotation.z = i; }
    for (let i = 0; i < 3; i++) B(g, .21, .012, .29, M([0xf4f1ea, 0xe8e2d2, 0xfaf8f2][i], .9), -.45 + i * .01, .765 + i * .012, -.15 + i * .02);
  }
  return g;
}

function buildDesk(c) {
  const s = new THREE.Scene(), L = LOOK[c];
  const room = new THREE.Group(); s.add(room);
  const wall = M(L.wall, .9), floor = M(L.floor, .55);
  B(room, 16, .1, 12, floor, 0, -.05, 0, false);
  B(room, 16, .1, 12, M(0xf2f2ee, .95), 0, 3.1, 0, false);
  B(room, .2, 3.2, 12, wall, -8, 1.55, 0, false); B(room, .2, 3.2, 12, wall, 8, 1.55, 0, false);
  B(room, 16, 3.2, .2, wall, 0, 1.55, 6, false);
  // window wall with the city outside
  const frame = M(0x2c3034, .4, .6);
  B(room, 16, .8, .2, wall, 0, .4, -6, false); B(room, 16, .3, .2, wall, 0, 2.95, -6, false);
  for (let x = -8; x <= 8; x += 2) B(room, .08, 2.1, .14, frame, x, 1.85, -6, false);
  const city = new THREE.Mesh(new THREE.PlaneGeometry(40, 15), new THREE.MeshBasicMaterial({map: skyline(true), fog: false}));
  city.position.set(0, 3.2, -14); s.add(city);
  // ceiling panels
  const panel = new THREE.MeshStandardMaterial({color: 0xffffff, emissive: 0xfff6e8, emissiveIntensity: 1.8});
  for (const x of [-4.5, 0, 4.5]) for (const z of [-2.5, 1.5]) add(room, new THREE.PlaneGeometry(1.6, .6), panel, x, 3.04, z, false).rotation.x = Math.PI / 2;
  // company sign
  const sm = new THREE.MeshStandardMaterial({map: signTex(L.name, L.sub, '#' + new THREE.Color(L.accent).getHexString(), '#ffffff'), roughness: .5});
  add(room, new THREE.PlaneGeometry(3.6, .9), sm, -7.88, 2.1, 0, false).rotation.y = Math.PI / 2;
  // desks: your desk, colleagues left and right, a second row ahead
  const scr = screenTex(L.screen), scr2 = scr;
  deskSet(room, 0, 0, scr, true); chair(room, 0, .7, Math.PI);
  const seats = [];
  for (const [x, z] of [[-1.7, 0], [1.7, 0], [-1.7, -2.4], [0, -2.4], [1.7, -2.4]]) { deskSet(room, x, z, scr2, false); chair(room, x, z + .7, Math.PI); seats.push([x, z + .62]); }
  // partition and shelves
  B(room, 5, 1.1, .05, M(0x9aa5a3, .9), 0, .55, -1.2);
  for (let i = 0; i < 4; i++) B(room, 1.6, .03, .35, M(0x6a5a48, .6), 7.7, .6 + i * .45, 3, true).rotation.y = Math.PI / 2;
  for (let i = 0; i < 14; i++) B(room, .05, .3, .22, M([0x2e6b57, 0xb5361e, 0x2b4a7a, 0xd9b44a][i % 4], .7), 7.7, .78 + (i % 4) * .45, 2.3 + (i % 7) * .2);
  // a water cooler and a plant
  C(room, .17, .17, .9, M(0xe8e8e8, .4), -6.8, .45, 4.8); C(room, .14, .14, .35, new THREE.MeshPhysicalMaterial({color: 0x9fd0ff, roughness: .05, transmission: .6, transparent: true, opacity: .6}), -6.8, 1.08, 4.8);
  C(room, .3, .24, .5, M(0xd8d1c4, .8), 6.8, .25, -5.2);
  for (let i = 0; i < 10; i++) { const l = add(room, new THREE.SphereGeometry(.28, 8, 6), M(0x3e7a3a, .85), 6.8 + Math.sin(i * 2) * .25, .8 + i * .09, -5.2 + Math.cos(i * 2) * .25); l.scale.set(.6, 1.4, .6); }
  // light
  s.add(new THREE.HemisphereLight(0xf6f2ea, 0x6b5e52, 1.15));
  const sunL = new THREE.DirectionalLight(0xfff0dc, 2.3); sunL.position.set(-4, 7, -10); sunL.target.position.set(0, 0, 0);
  sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); Object.assign(sunL.shadow.camera, {left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30}); sunL.shadow.bias = -.0004; sunL.shadow.normalBias = .02;
  s.add(sunL, sunL.target);
  const fill = new THREE.PointLight(0xffe8c8, 6, 9, 2); fill.position.set(0, 2.8, 1.2); s.add(fill);
  s.fog = new THREE.Fog(0xdedad2, 18, 40);
  return {scene: s, seats, mine: [0, .62], kind: 'desk', cam: {p: new THREE.Vector3(.55, 1.42, 1.95), t: new THREE.Vector3(-.05, 1.0, -.45)}, sunL};
}

function goods(room, L) {
  const shelfM = M(0x7a5c3e, .7);
  const colours = L.goods === 'shoes' ? [0xf2f2f2, 0x1f1f1f, 0xb5361e, 0x2b4a7a, 0xd9b44a, 0x6b4fa0] : L.goods === 'chai' ? [0xc98b4a, 0xe8c26a, 0xf2efe8, 0x9a3a2a] : [0xd9b44a, 0xb5361e, 0x2f6b3a, 0x2b4a7a, 0xf0e6d2, 0xe07a2a, 0x7a3a8a];
  for (const sx of [-1, 1]) {
    const x = sx * 3.7;
    for (let i = 0; i < 5; i++) {
      B(room, .5, .04, 4.4, shelfM, x, .35 + i * .45, .2);
      for (let k = 0; k < 11; k++) {
        const c = colours[(i * 3 + k + (sx > 0 ? 2 : 0)) % colours.length];
        if (L.goods === 'shoes') { const sh = B(room, .28, .12, .14, M(c, .55), x, .43 + i * .45, -1.7 + k * .38); sh.rotation.y = Math.PI / 2; }
        else B(room, .3, .16 + ((k * 7 + i) % 4) * .05, .26, M(c, .7), x, .45 + i * .45 + ((k * 7 + i) % 4) * .025, -1.75 + k * .38);
      }
    }
  }
}
function buildCounter(c) {
  const s = new THREE.Scene(), L = LOOK[c];
  const room = new THREE.Group(); s.add(room);
  const wall = M(L.wall, .9);
  B(room, 8.4, .1, 9, M(L.floor, .6), 0, -.05, 0, false);
  B(room, 8.4, .1, 9, M(0xefece6, .95), 0, 3.0, 0, false);
  B(room, .2, 3, 9, wall, -4.2, 1.5, 0, false); B(room, .2, 3, 9, wall, 4.2, 1.5, 0, false);
  B(room, 8.4, 3, .2, wall, 0, 1.5, 4.5, false);
  // shop front open to the street
  B(room, 1.6, 3, .2, wall, -3.4, 1.5, -4.5, false); B(room, 1.6, 3, .2, wall, 3.4, 1.5, -4.5, false); B(room, 8.4, .6, .2, wall, 0, 2.7, -4.5, false);
  const street = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshBasicMaterial({map: skyline(true), fog: false}));
  street.position.set(0, 3, -12); s.add(street);
  B(room, 30, .05, 10, M(0x6d6a66, .9), 0, -.02, -10, false);
  // counter
  const top = L.goods === 'shoes' ? M(0xdedad3, .6) : M(0xc9b48c, .55);
  B(room, 3.4, .95, .7, M(L.goods === 'shoes' ? 0x1f1f1f : 0x8a6a4a, .6), 0, .48, -.6);
  B(room, 3.6, .05, .82, top, 0, .98, -.6);
  // things on the counter
  if (L.goods === 'chai') {
    C(room, .13, .14, .1, M(0x1c1c1c, .6, .4), -1.2, 1.05, -.75);
    C(room, .1, .11, .17, M(0xc8ccd0, .25, .9), -1.2, 1.19, -.75);
    add(room, new THREE.ConeGeometry(.07, .08, 10), new THREE.MeshBasicMaterial({color: 0xff7a1a}), -1.2, 1.07, -.75, false);
    for (let i = 0; i < 6; i++) { C(room, .04, .033, .11, new THREE.MeshPhysicalMaterial({color: 0xffffff, roughness: .05, transmission: .5, transparent: true, opacity: .5}), .2 + i * .12, 1.06, -.5, 10); C(room, .036, .03, .07, M(0xb77a3e, .4), .2 + i * .12, 1.04, -.5, 10); }
    for (let i = 0; i < 5; i++) add(room, new THREE.SphereGeometry(.07, 10, 8), M(0xc98b3a, .7), .9 + (i % 3) * .14, 1.05, -.75 + Math.floor(i / 3) * .14);
  } else if (L.goods === 'shoes') {
    for (let i = 0; i < 3; i++) { const sh = B(room, .3, .12, .12, M([0xb5361e, 0x2b4a7a, 0xf2f2f2][i], .5), -.8 + i * .55, 1.07, -.6); sh.rotation.y = .3; }
    B(room, .35, .22, .02, M(0x111111, .3), 1.2, 1.12, -.75);
  } else {
    B(room, .4, .1, .3, M(0x30343a, .4, .4), 1.0, 1.05, -.6);
    for (let i = 0; i < 4; i++) B(room, .14, .2, .14, M([0xd9b44a, 0xb5361e, 0x2f6b3a, 0xf0e6d2][i], .7), -1 + i * .2, 1.1, -.65);
  }
  goods(room, L);
  const sm = new THREE.MeshStandardMaterial({map: signTex(L.name, L.sub, '#' + new THREE.Color(L.accent).getHexString(), '#ffffff'), emissive: 0xffffff, emissiveIntensity: .25, roughness: .5});
  sm.emissiveMap = sm.map;
  add(room, new THREE.PlaneGeometry(3.4, .85), sm, 0, 2.55, -4.35, false);
  const tube = new THREE.MeshStandardMaterial({color: 0xffffff, emissive: 0xfffaf0, emissiveIntensity: 2.2});
  for (const x of [-2, 0, 2]) add(room, new THREE.BoxGeometry(1.2, .05, .08), tube, x, 2.96, .5, false);
  s.add(new THREE.HemisphereLight(0xfff6ea, 0x6b5e52, 1.25));
  const sunL = new THREE.DirectionalLight(0xfff0dc, 2.0); sunL.position.set(3, 7, -9); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024);
  Object.assign(sunL.shadow.camera, {left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30}); sunL.shadow.bias = -.0004; sunL.shadow.normalBias = .02; s.add(sunL, sunL.target);
  const fill = new THREE.PointLight(0xffe2b8, 3.2, 8, 2); fill.position.set(0, 2.7, .9); s.add(fill);
  s.fog = new THREE.Fog(0xdedad2, 14, 34);
  return {scene: s, seats: [], mine: [0, .15], kind: 'counter', cam: {p: new THREE.Vector3(.65, 1.75, 1.8), t: new THREE.Vector3(-.1, 1.25, -1.6)}, sunL};
}

const SHIRTS = [0x3d6fb8, 0xd8467a, 0x2f8f6a, 0xf2f0ea, 0x6b4fa0, 0x8a2a2a, 0x34465c, 0xe0a040];
export function makeWorkplace() {
  const camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, .05, 80);
  const built = {};
  let cur = null, t = 0, people = [];
  function open(company, player) {
    const kind = KIND[company] || 'desk';
    if (!built[company]) built[company] = kind === 'desk' ? buildDesk(company) : buildCounter(company);
    cur = built[company]; t = 0;
    // clear people from a previous visit and seat today's
    for (const p of people) { p.g.removeFromParent(); p.dispose?.(); }
    people = [];
    const sc = cur.scene;
    const me = human(sc, {shirt: player?.shirt || 0xf2f0ea, pants: player?.pants || 0x2b3440, skin: player?.skin || 0xb47751, hairLong: !!player?.hairLong});
    me.role = 'me';
    if (cur.kind === 'desk') { me.g.position.set(cur.mine[0], -.43, cur.mine[1]); me.g.rotation.y = Math.PI; seat(me); }
    else { me.g.position.set(cur.mine[0], 0, cur.mine[1]); me.g.rotation.y = Math.PI; stand(me); }
    people.push(me);
    if (cur.kind === 'desk') {
      cur.seats.forEach(([x, z], i) => { const p = human(sc, {shirt: SHIRTS[(i * 3 + 1) % SHIRTS.length], pants: 0x2a2f3a, hairLong: i % 2 === 1}); p.g.position.set(x, -.43, z); p.g.rotation.y = Math.PI; seat(p); p.role = 'typing'; p.phase = i * 1.3; people.push(p); });
      const boss = human(sc, {shirt: 0xf2f0ea, pants: 0x1f2328}); boss.role = 'walker'; boss.g.position.set(-5, 0, 2.6); people.push(boss);
    } else {
      const cust = human(sc, {shirt: SHIRTS[Math.floor(Math.random() * SHIRTS.length)], pants: 0x2a2f3a, hairLong: Math.random() < .5});
      cust.g.position.set(.1, 0, -1.55); cust.g.rotation.y = 0; cust.role = 'customer'; people.push(cust);
      const other = human(sc, {shirt: SHIRTS[5], pants: 0x3a3a3a}); other.g.position.set(-2.6, 0, -2.4); other.g.rotation.y = .6; other.role = 'browse'; people.push(other);
    }
    for (const p of people) { if (p.bagAnchor && p.role !== 'browse') p.bagAnchor.clear(); p.g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }
    return cur;
  }
  function close() { cur = null; }
  function step(dt) {
    if (!cur) return;
    t += dt;
    for (const p of people) {
      if (p.role === 'me' || p.role === 'typing') {
        if (cur.kind === 'desk') {
          // typing: small alternating forearm moves, an occasional look at the screen
          const k = (p.phase || 0) + t;
          p.arms.forEach((a, i) => { if (a.elbow) a.elbow.rotation.x = -1.12 + Math.sin(k * 9 + i * 2.1) * .06 * (Math.sin(k * .7) > -.3 ? 1 : 0); });
          if (p.head) p.head.rotation.y = Math.sin(k * .4) * .06;
        } else {
          const k = t; p.arms.forEach((a, i) => { a.shoulder.rotation.x = -.35 + Math.sin(k * 1.3 + i) * .05; if (a.elbow) a.elbow.rotation.x = -.5; });
          if (p.hip) p.hip.position.y = .92 + Math.sin(t * 1.6) * .004;
        }
      } else if (p.role === 'walker') {
        const span = 10, period = 14, u = (t % (period * 2)) / period, dir = u < 1 ? 1 : -1, x = -5 + (u < 1 ? u : 2 - u) * span;
        p.g.position.x = x; p.g.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        const ph = t * 5.2, sw = Math.sin(ph) * .45;
        p.legs[0].thigh.rotation.x = sw; p.legs[1].thigh.rotation.x = -sw;
        p.legs[0].knee.rotation.x = Math.max(0, -Math.sin(ph)) * .5; p.legs[1].knee.rotation.x = Math.max(0, Math.sin(ph)) * .5;
        p.arms[0].shoulder.rotation.x = -sw * .7; p.arms[1].shoulder.rotation.x = sw * .7;
        if (p.hip) p.hip.position.y = .92 + Math.abs(Math.cos(ph)) * .02;
      } else {
        // customers shift their weight and glance around
        if (p.head) p.head.rotation.y = Math.sin(t * .5 + (p.role === 'browse' ? 2 : 0)) * .35;
        p.arms.forEach((a, i) => { a.shoulder.rotation.x = Math.sin(t * .9 + i) * .04; });
        if (p.hip) p.hip.position.y = .92 + Math.sin(t * 1.2) * .006;
      }
    }
    // slow, gentle camera drift so it never feels frozen
    camera.position.copy(cur.cam.p).add(new THREE.Vector3(Math.sin(t * .25) * .05, Math.sin(t * .31) * .025, 0));
    camera.lookAt(cur.cam.t);
  }
  function setSize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); }
  return {open, close, step, setSize, camera, get scene() { return cur?.scene; }, get active() { return !!cur; }, get people() { return people; }};
}
