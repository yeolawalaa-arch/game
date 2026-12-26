// Realistic look: physical sky with clouds and stars, sky-lit reflections,
// matching haze, and a post-processing chain (ambient occlusion, bloom, grade).
// Quality steps down by itself when frames get slow, so the game stays smooth.
import * as THREE from 'three';
import {Sky} from 'three/addons/objects/Sky.js';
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
    tDiffuse: {value: null}, uTime: {value: 0}, uVig: {value: .28}, uSat: {value: 1.08},
    uContrast: {value: 1.06}, uWarm: {value: .025}, uGrain: {value: .012}, uRes: {value: new THREE.Vector2(1, 1)}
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

export function makeGraphics(renderer, scene, camera, {phone = false, roomEnv = null} = {}) {
  // ---------- sky
  const sky = new Sky();
  sky.material.fragmentShader = sky.material.fragmentShader
    .replace('uniform float time;', 'uniform float time;\nuniform float skyGain;\nuniform float skyClamp;')
    .replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( min( texColor * skyGain, vec3( skyClamp ) ), 1.0 );');
  sky.material.uniforms.skyGain = {value: .55};
  sky.material.uniforms.skyClamp = {value: 48};
  sky.material.depthWrite = false;
  sky.scale.setScalar(390);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  const U = sky.material.uniforms;
  U.turbidity.value = 4; U.rayleigh.value = 1.2; U.mieCoefficient.value = .006; U.mieDirectionalG.value = .86;
  U.cloudCoverage.value = .38; U.cloudDensity.value = .55; U.cloudScale.value = .00018; U.cloudSpeed.value = .00006; U.cloudElevation.value = .55;
  scene.add(sky);

  // a second sky in its own scene, for reflections and for reading the horizon colour
  const skyScene = new THREE.Scene();
  const skyEnv = new THREE.Mesh(sky.geometry, sky.material);
  skyEnv.scale.setScalar(100);
  skyScene.add(skyEnv);
  // faint glow added on top, so reflections and fill light never go fully black at night
  const floorMat = new THREE.MeshBasicMaterial({color: 0x000000, side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, fog: false});
  const floorDome = new THREE.Mesh(new THREE.SphereGeometry(40, 16, 8), floorMat);
  floorDome.renderOrder = 10;
  skyScene.add(floorDome);

  // ---------- stars
  const starGeo = new THREE.BufferGeometry(); {
    const a = [], n = 1800;
    for (let i = 0; i < n; i++) {
      const u = Math.random() * .92 + .08, t = Math.random() * Math.PI * 2, r = 370, s = Math.sqrt(1 - u * u);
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
  // a soft glow around every lamp head, cheap enough to show them all
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,220,170,.5)'); r.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();
  const glowMat = new THREE.SpriteMaterial({map: glowTex, color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true});
  const glows = [];
  function placeGlows() {
    if (glows.length || !lampSpots.length) return;
    for (const s of lampSpots) { const sp = new THREE.Sprite(glowMat); sp.position.set(s.hx, s.hy, s.hz); sp.scale.setScalar(1.8); sp.visible = false; scene.add(sp); glows.push(sp); }
    graphicsRefreshHide();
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
      const c = camera.position, near = lampSpots.map(s => [s, (s.x - c.x) ** 2 + (s.z - c.z) ** 2]).sort((a, b) => a[1] - b[1]);
      lampLights.forEach((L, i) => { const s = near[i]?.[0]; if (s) L.position.set(s.hx, s.hy - .3, s.hz); });
    }
    for (const L of lampLights) L.intensity = night * 110;
  }

  // ---------- environment from the sky
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null, envAt = -1e9, envSun = new THREE.Vector3(9, 9, 9), envClouds = -1;
  function rebuildEnv() {
    const old = envRT, g0 = U.skyGain.value;
    U.skyClamp.value = 2.5; U.skyGain.value = g0 * .7;
    envRT = pmrem.fromScene(skyScene, 0, .1, 1000);
    U.skyClamp.value = 48; U.skyGain.value = g0;
    if (old) old.dispose();
  }

  // ---------- horizon colour reader (for haze that matches the sky)
  const hzRT = new THREE.WebGLRenderTarget(8, 8, {type: THREE.UnsignedByteType});
  const hzCam = new THREE.PerspectiveCamera(50, 1, .1, 1000);
  const hzBuf = new Uint8Array(8 * 8 * 4);
  const horizon = new THREE.Color(0xaebfc4), hzTarget = new THREE.Color(0xaebfc4);
  function readHorizon(sunDir) {
    // look sideways to the sun, slightly above the horizon, like the haze the player sees most
    hzCam.position.set(0, 0, 0);
    hzCam.lookAt(-sunDir.z, .06, sunDir.x);
    const prevTarget = renderer.getRenderTarget(), prevTM = renderer.toneMapping, prevXR = renderer.xr.enabled;
    renderer.xr.enabled = false;
    renderer.setRenderTarget(hzRT);
    U.skyClamp.value = 1;
    renderer.render(skyScene, hzCam);
    U.skyClamp.value = 48;
    renderer.readRenderTargetPixels(hzRT, 0, 0, 8, 8, hzBuf);
    renderer.setRenderTarget(prevTarget);
    renderer.toneMapping = prevTM; renderer.xr.enabled = prevXR;
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = 2; y < 5; y++) for (let x = 0; x < 8; x++) { const i = (y * 8 + x) * 4; r += hzBuf[i]; g += hzBuf[i + 1]; b += hzBuf[i + 2]; n++; }
    // the sky scene renders to a target without tone mapping, so values are linear already
    hzTarget.setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.LinearSRGBColorSpace);
  }

  // ---------- post-processing
  const size = new THREE.Vector2();
  renderer.getDrawingBufferSize(size);
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, {type: THREE.HalfFloatType, samples: 4});
  const composer = new EffectComposer(renderer, rt);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  let ao = null, graphicsRefreshHide = () => {};
  try {
    ao = new GTAOPass(scene, camera, size.x, size.y);
    ao.output = GTAOPass.OUTPUT.Default;
    ao.blendIntensity = .85;
    ao.updateGtaoMaterial({radius: .45, distanceExponent: 1.4, thickness: 1.2, scale: 1, samples: 12, distanceFallOff: 1, screenSpaceRadius: false});
    ao.updatePdMaterial({lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12});
    // skip sprites, points and lines in the occlusion pass without walking the whole city every frame
    let hide = null;
    ao._overrideVisibility = function () { if (!hide) { hide = []; scene.traverse(o => { if (o.isPoints || o.isLine || o.isSprite) hide.push(o); }); } for (const o of hide) if (o.visible) { o.visible = false; this._visibilityCache.push(o); } };
    graphicsRefreshHide = () => { hide = null; };
    composer.addPass(ao);
  } catch (e) { console.warn('AO unavailable', e); ao = null; }
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), .3, .55, .9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  let level = phone ? 0 : 2;
  const stored = (() => { try { return localStorage.getItem('mumbai-gfx'); } catch (e) { return null; } })();
  let userLevel = stored && LEVELS.includes(stored) ? LEVELS.indexOf(stored) : null;
  if (userLevel !== null) level = userLevel;
  function applyLevel() {
    if (ao) ao.enabled = level >= 2;
    bloom.enabled = level >= 1;
  }
  applyLevel();

  function setSize(w, h) {
    renderer.getDrawingBufferSize(size);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    grade.uniforms.uRes.value.set(size.x, size.y);
  }
  setSize(innerWidth, innerHeight);

  // ---------- per-frame
  const sunDir = new THREE.Vector3(), nightFloor = new THREE.Color(0x1b2838);
  let hzAt = -1e9, t = 0, isIndoor = false, daylightNow = 1;
  function update(dt, {solar, angle, wet, indoor, daylight}) {
    t += dt;
    isIndoor = indoor; daylightNow = daylight;
    sky.visible = stars.visible = !indoor;
    sky.position.copy(camera.position); stars.position.copy(camera.position);
    stepLamps(dt, indoor ? 0 : Math.max(0, Math.min(1, (.35 - daylight) * 3.2)));
    if (indoor) {
      renderer.toneMappingExposure = 1.04;
      scene.background = scene.background || new THREE.Color(0x253648);
      if (roomEnv) scene.environment = roomEnv;
      return;
    }
    scene.background = null;
    // true sun direction (below the horizon at night)
    sunDir.set(-Math.cos(angle) * 38, solar * 49, 23).normalize();
    U.sunPosition.value.copy(sunDir);
    U.time.value = t;
    U.turbidity.value = 4 + wet * 10;
    U.rayleigh.value = 1.2 - wet * .6;
    floorMat.color.setRGB(.05, .065, .09).multiplyScalar(Math.max(0, 1 - daylight * 1.6) * 1.6 + .15);
    U.cloudCoverage.value = .38 + wet * .5;
    U.cloudDensity.value = .55 + wet * .4;
    U.skyGain.value = .55 * (1 - wet * .35);
    stars.material.opacity = Math.max(0, Math.min(1, (-solar - .02) * 5)) * (1 - wet) * .9;
    // horizon colour for the haze, a few times a second
    if (t - hzAt > .35) { hzAt = t; readHorizon(sunDir); }
    horizon.lerp(hzTarget, Math.min(1, dt * 3));
    const fogCol = horizon.clone().multiplyScalar(.78).lerp(nightFloor, Math.max(0, .9 - daylight * 2.2));
    if (wet) fogCol.lerp(new THREE.Color(0x8d969a), wet * .5 * daylight);
    if (scene.fog) { scene.fog.color.copy(fogCol); scene.fog.density *= .72; }
    // reflections follow the sky when the sun has moved or the clouds changed
    if (!envRT || envSun.distanceToSquared(sunDir) > .0009 || Math.abs(envClouds - U.cloudCoverage.value) > .05 || t - envAt > 20) {
      envSun.copy(sunDir); envClouds = U.cloudCoverage.value; envAt = t; rebuildEnv();
    }
    scene.environment = envRT.texture;
    // stronger glow at night for lamps, signs and headlights
    bloom.strength = .22 + (1 - daylight) * .45;
    bloom.threshold = 1.15 - (1 - daylight) * .45;
    renderer.toneMappingExposure = 1.04 + Math.max(0, .5 - daylight) * .7;
    grade.uniforms.uWarm.value = .02 + Math.max(0, 1 - Math.abs(solar) * 4) * .05;
  }

  function renderWith(sc, cam) {
    if (level === 0) { renderer.render(sc, cam); return; }
    const ps = renderPass.scene, pc = renderPass.camera, aoOn = ao ? ao.enabled : false;
    renderPass.scene = sc; renderPass.camera = cam; if (ao) ao.enabled = false;
    const ex = renderer.toneMappingExposure; renderer.toneMappingExposure = 1.0;
    bloom.strength = .22; bloom.threshold = .92;
    composer.render();
    renderer.toneMappingExposure = ex;
    renderPass.scene = ps; renderPass.camera = pc; if (ao) ao.enabled = aoOn;
  }
  function render() {
    if (level === 0) { renderer.render(scene, camera); return; }
    grade.uniforms.uTime.value = (t * 60) % 1000;
    composer.render();
  }

  // called by the frame-time watcher; returns true if it could lower quality
  function downgrade() {
    if (level === 0) return false;
    level--; applyLevel(); return true;
  }
  function setLevel(name) {
    const i = LEVELS.indexOf(name); if (i < 0) return;
    level = userLevel = i; applyLevel();
    try { localStorage.setItem('mumbai-gfx', name); } catch (e) { }
  }
  return {update, render, renderWith, setSize, downgrade, setLevel, get level() { return LEVELS[level]; }, get userChose() { return userLevel !== null; }, sky, stars};
}
