// The finishing layer on top of the sky in visuals.js: ambient occlusion in corners,
// soft glow on bright lights, a gentle colour grade, stars at night and street lamps
// that really light the road. Quality steps down by itself when frames get slow.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {lampSpots, lampMats} from './world.js';

const LEVELS = ['low', 'medium', 'high'];

const GradeShader = {
  uniforms: {
    tDiffuse: {value: null}, uTime: {value: 0}, uVig: {value: .24}, uSat: {value: 1.07},
    uContrast: {value: 1.05}, uWarm: {value: .02}, uGrain: {value: .01}, uRes: {value: new THREE.Vector2(1, 1)}
  },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uTime,uVig,uSat,uContrast,uWarm,uGrain;uniform vec2 uRes;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 col=c.rgb;
float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uSat);
col=(col-.5)*uContrast+.5;
col*=vec3(1.+uWarm,1.+uWarm*.35,1.-uWarm);
vec2 q=vUv-.5;q.x*=uRes.x/uRes.y;float v=smoothstep(.95,.25,length(q)*1.05);col*=mix(1.-uVig,1.,v);
col+=(h(vUv*uRes+uTime)-.5)*uGrain;
gl_FragColor=vec4(clamp(col,0.,1.),c.a);}`
};

export function makeGraphics(renderer, scene, camera, {phone = false} = {}) {
  // ---------- stars
  const starGeo = new THREE.BufferGeometry(); {
    const a = [];
    for (let i = 0; i < 1600; i++) {
      const u = Math.random() * .9 + .1, t = Math.random() * Math.PI * 2, r = 150, s = Math.sqrt(1 - u * u);
      a.push(Math.cos(t) * s * r, u * r, Math.sin(t) * s * r);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
  }
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({color: 0xdfe8ff, size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false}));
  stars.frustumCulled = false; stars.renderOrder = -99;
  scene.add(stars);

  // ---------- street lights: the nearest lamps really light the street at night
  const lampLights = [];
  for (let i = 0; i < (phone ? 2 : 4); i++) {
    const L = new THREE.PointLight(0xffc98a, 0, 22, 1.4);
    L.castShadow = false; scene.add(L); lampLights.push(L);
  }
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,220,170,.5)'); r.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glowMat = new THREE.SpriteMaterial({map: glowTex, color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true});
  const glows = [];
  let refreshHide = () => {};
  function placeGlows() {
    if (glows.length || !lampSpots.length) return;
    for (const s of lampSpots) { const sp = new THREE.Sprite(glowMat); sp.position.set(s.hx, s.hy, s.hz); sp.scale.setScalar(1.8); sp.visible = false; scene.add(sp); glows.push(sp); }
    refreshHide();
  }
  let lampT = 99;
  function stepLamps(dt, night) {
    placeGlows();
    for (const m of lampMats) m.emissiveIntensity = m.userData.lamp * (1 - night) + Math.max(m.userData.lamp, 2.6) * night;
    glowMat.opacity = night * .5;
    for (const g of glows) g.visible = night > .02;
    lampT += dt;
    if (lampT > .5) {
      lampT = 0;
      const c = camera.position, near = lampSpots.map(s => [s, (s.hx - c.x) ** 2 + (s.hz - c.z) ** 2]).sort((a, b) => a[1] - b[1]);
      lampLights.forEach((L, i) => { const s = near[i]?.[0]; if (s) L.position.set(s.hx, s.hy - .3, s.hz); });
    }
    for (const L of lampLights) L.intensity = night * 110;
  }

  // ---------- post-processing
  const size = new THREE.Vector2();
  renderer.getDrawingBufferSize(size);
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, {type: THREE.HalfFloatType, samples: renderer.getPixelRatio() >= 1.5 ? 2 : 4});
  const composer = new EffectComposer(renderer, rt);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  let ao = null;
  try {
    ao = new GTAOPass(scene, camera, size.x, size.y);
    ao.output = GTAOPass.OUTPUT.Default;
    ao.blendIntensity = .8;
    ao.updateGtaoMaterial({radius: .45, distanceExponent: 1.4, thickness: 1.2, scale: 1, samples: 12, distanceFallOff: 1, screenSpaceRadius: false});
    ao.updatePdMaterial({lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12});
    // skip sprites, points and lines without walking the whole city every frame
    let hide = null;
    ao._overrideVisibility = function () { if (!hide) { hide = []; scene.traverse(o => { if (o.isPoints || o.isLine || o.isSprite) hide.push(o); }); } for (const o of hide) if (o.visible) { o.visible = false; this._visibilityCache.push(o); } };
    refreshHide = () => { hide = null; };
    // occlusion is soft, so half resolution looks the same and costs a quarter
    const aoSize = ao.setSize.bind(ao); ao.setSize = (w, h) => aoSize(Math.ceil(w / 2), Math.ceil(h / 2)); ao.setSize(size.x, size.y);
    composer.addPass(ao);
  } catch (e) { console.warn('AO unavailable', e); ao = null; }
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), .22, .55, 1.1);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  let level = phone ? 0 : 2;
  const stored = (() => { try { return localStorage.getItem('mumbai-gfx'); } catch (e) { return null; } })();
  const userLevel = stored && LEVELS.includes(stored) ? LEVELS.indexOf(stored) : null;
  if (userLevel !== null) level = userLevel;
  function applyLevel() { if (ao) ao.enabled = level >= 2; bloom.enabled = level >= 1; }
  applyLevel();

  function setSize(w, h) {
    renderer.getDrawingBufferSize(size);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    grade.uniforms.uRes.value.set(size.x, size.y);
  }
  setSize(innerWidth, innerHeight);

  // ---------- per-frame (after visuals.step has set the sky, sun and haze)
  let t = 0;
  function update(dt, {solar, indoor, daylight, wet = 0}) {
    t += dt;
    stars.visible = !indoor;
    stars.position.copy(camera.position);
    stars.material.opacity = Math.max(0, Math.min(1, (-solar - .02) * 5)) * (1 - wet) * .9;
    stepLamps(dt, indoor ? 0 : Math.max(0, Math.min(1, (.35 - daylight) * 3.2)));
    renderer.toneMappingExposure = indoor ? 1.04 : 1.04 + Math.max(0, .5 - daylight) * .6;
    bloom.strength = .2 + (1 - daylight) * .42;
    bloom.threshold = 1.1 - (1 - daylight) * .42;
    grade.uniforms.uWarm.value = .015 + Math.max(0, 1 - Math.abs(solar) * 4) * .045;
  }

  function render() {
    if (level === 0) { renderer.render(scene, camera); return; }
    grade.uniforms.uTime.value = (t * 60) % 1000;
    composer.render();
  }
  function renderWith(sc, cam) {
    if (level === 0) { renderer.render(sc, cam); return; }
    const ps = renderPass.scene, pc = renderPass.camera, aoOn = ao ? ao.enabled : false, ex = renderer.toneMappingExposure;
    renderPass.scene = sc; renderPass.camera = cam; if (ao) ao.enabled = false;
    renderer.toneMappingExposure = 1.0; bloom.strength = .22; bloom.threshold = .92;
    composer.render();
    renderPass.scene = ps; renderPass.camera = pc; if (ao) ao.enabled = aoOn; renderer.toneMappingExposure = ex;
  }
  // called by the frame-time watcher; returns true if it could lower quality
  function downgrade() { if (level === 0) return false; level--; applyLevel(); return true; }
  return {update, render, renderWith, setSize, downgrade, get level() { return LEVELS[level]; }, get userChose() { return userLevel !== null; }};
}
