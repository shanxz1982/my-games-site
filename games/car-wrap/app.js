import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import {
  ACCENTS,
  CARS,
  COLORS,
  FINISHES,
  PATTERNS,
  carById,
  createCar,
  iconSvg,
  paintCanvas,
} from './cars.js';

const stage = document.getElementById('stage');
const canvas = document.getElementById('view');
const specEl = document.getElementById('specReadout');
const noteEl = document.getElementById('modelNote');
const colorNameEl = document.getElementById('colorName');
const finishBlurbEl = document.getElementById('finishBlurb');
const failEl = document.getElementById('webglFail');

const state = {
  carId: 'm3',
  brand: 'tesla',
  colorId: 'pearl',
  customHex: '#F4F1EA',
  finishId: 'gloss',
  patternId: 'solid',
  accentId: 'white',
};

function readHash() {
  const raw = (location.hash || '').replace(/^#/, '');
  if (!raw) return;
  const [carId, colorId, finishId, patternId, accentId] = raw.split('/');
  if (carById(carId).id === carId) {
    state.carId = carId;
    state.brand = carById(carId).brand;
  }
  if (colorId === 'custom') state.colorId = 'custom';
  else if (COLORS.some((c) => c.id === colorId)) state.colorId = colorId;
  if (FINISHES.some((f) => f.id === finishId)) state.finishId = finishId;
  if (PATTERNS.some((p) => p.id === patternId)) state.patternId = patternId;
  if (ACCENTS.some((a) => a.id === accentId)) state.accentId = accentId;
}

function writeHash() {
  const next = `#${state.carId}/${state.colorId}/${state.finishId}/${state.patternId}/${state.accentId}`;
  if (location.hash !== next) history.replaceState(null, '', next);
}

readHash();

function currentColorHex() {
  if (state.colorId === 'custom') return state.customHex;
  return (COLORS.find((c) => c.id === state.colorId) || COLORS[0]).hex;
}

function currentColorName() {
  if (state.colorId === 'custom') return '自定义';
  return (COLORS.find((c) => c.id === state.colorId) || COLORS[0]).name;
}

function finishById(id) {
  return FINISHES.find((f) => f.id === id) || FINISHES[0];
}

function accentHex() {
  return (ACCENTS.find((a) => a.id === state.accentId) || ACCENTS[0]).hex;
}

let renderer;
let scene;
let camera;
let controls;
let car;
let bodyMat;
let contact;
let flakeMap;
const clock = new THREE.Clock();

function showFail() {
  if (failEl) failEl.hidden = false;
}

function boot() {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    showFail();
    return;
  }
  if (!renderer.getContext()) {
    showFail();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();
  scene.environmentIntensity = 0.9;

  camera = new THREE.PerspectiveCamera(28, 1, 0.1, 80);
  camera.position.set(5.4, 1.55, 5.6);

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.75;
  controls.panSpeed = 0.6;
  controls.enablePan = true;
  controls.screenSpacePanning = true;
  controls.minDistance = 2.4;
  controls.maxDistance = 12;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(0, 0.62, 0);
  controls.autoRotateSpeed = 0.7;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xf7f8fb, 0x1a1c22, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(5, 8, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -7;
  key.shadow.bias = -0.0004;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xc5d4ff, 0.55);
  fill.position.set(-6, 3, -3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.15);
  rim.position.set(-2, 5, -7);
  scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(18, 64),
    new THREE.MeshBasicMaterial({ color: 0x08090c }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.002;
  scene.add(ground);

  contact = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: contactTexture(),
      transparent: true,
      depthWrite: false,
    }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.015;
  scene.add(contact);

  flakeMap = noiseTexture();
  bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.1,
  });

  const mats = {
    body: bodyMat,
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x8ea0b0,
      metalness: 0,
      roughness: 0.06,
      transmission: 0.45,
      thickness: 0.45,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.3,
      side: THREE.DoubleSide,
    }),
    tire: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.92, metalness: 0 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xb7bcc4, roughness: 0.32, metalness: 0.85 }),
    lampFront: new THREE.MeshStandardMaterial({
      color: 0xdfe7ff,
      emissive: 0xe7eeff,
      emissiveIntensity: 3.2,
      roughness: 0.25,
    }),
    lampRear: new THREE.MeshStandardMaterial({
      color: 0xff3a3a,
      emissive: 0xff1c1c,
      emissiveIntensity: 1.6,
      roughness: 0.35,
    }),
    trim: new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.55, metalness: 0.4 }),
    interior: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.95, metalness: 0 }),
  };

  buildUi(mats);
  mountCar(mats);
  resize();
  new ResizeObserver(() => resize()).observe(stage);

  document.getElementById('resetView').addEventListener('click', () => frameCar(true));
  const spin = document.getElementById('spinView');
  spin.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    spin.setAttribute('aria-pressed', controls.autoRotate ? 'true' : 'false');
  });

  renderer.setAnimationLoop(() => {
    const dt = clock.getDelta();
    controls.update(dt);
    renderer.render(scene, camera);
  });
}

function contactTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 16, 128, 128, 120);
  grd.addColorStop(0, 'rgba(0,0,0,0.55)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.18)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function noiseTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  const img = g.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 180 + Math.random() * 75;
    img.data[i] = n;
    img.data[i + 1] = n;
    img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 4);
  return tex;
}

let matsRef;

function mountCar(mats) {
  matsRef = mats;
  if (car) {
    scene.remove(car);
    car.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    car = null;
  }
  const spec = carById(state.carId);
  car = createCar(spec, mats);
  scene.add(car);
  contact.scale.set(spec.width * 1.7, spec.length * 1.05, 1);
  applyFinish();
  frameCar(true);
  syncCopy();
  writeHash();
}

function frameCar() {
  const spec = carById(state.carId);
  const roof = spec.keys.reduce((m, key) => Math.max(m, key.yTop), 0);
  const lookY = roof * 0.46;
  controls.target.set(0, lookY, 0);
  const dist = spec.length * 1.28;
  camera.position.set(dist * 0.82, lookY + spec.length * 0.2, dist * 0.7);
  camera.updateProjectionMatrix();
  controls.update();
}

function applyFinish() {
  const spec = carById(state.carId);
  const finish = finishById(state.finishId);
  const hex = currentColorHex();
  const canvasPaint = paintCanvas(spec, hex, state.patternId, accentHex());
  if (!bodyMat.map) {
    bodyMat.map = new THREE.CanvasTexture(canvasPaint);
    bodyMat.map.flipY = false;
    bodyMat.map.colorSpace = THREE.SRGBColorSpace;
    bodyMat.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  } else {
    bodyMat.map.image = canvasPaint;
    bodyMat.map.needsUpdate = true;
  }
  bodyMat.color.set(0xffffff);
  bodyMat.roughness = finish.roughness;
  bodyMat.metalness = finish.metalness;
  bodyMat.clearcoat = finish.clearcoat;
  bodyMat.clearcoatRoughness = finish.clearcoatRoughness;
  bodyMat.sheen = finish.sheen;
  bodyMat.sheenRoughness = finish.sheenRoughness;
  bodyMat.sheenColor.set(hex).lerp(new THREE.Color('#ffffff'), 0.65);
  bodyMat.iridescence = finish.iridescence;
  bodyMat.iridescenceIOR = finish.iridescenceIOR || 1.3;
  const shift = finish.iridescenceThicknessRange || [100, 400];
  bodyMat.iridescenceThicknessRange[0] = shift[0];
  bodyMat.iridescenceThicknessRange[1] = shift[1];
  bodyMat.envMapIntensity = finish.env;
  bodyMat.roughnessMap = finish.flake ? flakeMap : null;
  bodyMat.needsUpdate = true;
}

function resize() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w || !h || !renderer) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function syncCopy() {
  const spec = carById(state.carId);
  const finish = finishById(state.finishId);
  const pattern = PATTERNS.find((p) => p.id === state.patternId);
  specEl.textContent = `${spec.brandName} · ${spec.name} 风格 · ${currentColorName()} · ${finish.name}`;
  noteEl.textContent = `${spec.blurb} 这是原创示意网格，不是 ${spec.brandName} 官方车身。`;
  colorNameEl.textContent = currentColorName();
  const patternNote = pattern && pattern.id !== 'solid' ? ` · ${pattern.name}` : '';
  finishBlurbEl.textContent = finish.blurb + patternNote;
  document.getElementById('accentRow').hidden = state.patternId === 'solid' || state.patternId === 'roof';
}

function paintPressed(container, attr, value) {
  container.querySelectorAll(`[${attr}]`).forEach((el) => {
    const on = el.getAttribute(attr) === value;
    el.classList.toggle('is-on', on);
    if (el.hasAttribute('aria-pressed')) el.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function buildUi(mats) {
  const brandRow = document.getElementById('brandTabs');
  brandRow.innerHTML = '';
  for (const brand of [
    { id: 'tesla', name: '特斯拉' },
    { id: 'nio', name: '蔚来' },
  ]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'brand-tab';
    btn.dataset.brand = brand.id;
    btn.textContent = brand.name;
    btn.setAttribute('aria-pressed', state.brand === brand.id ? 'true' : 'false');
    btn.addEventListener('click', () => {
      state.brand = brand.id;
      const first = CARS.find((carItem) => carItem.brand === brand.id);
      if (!CARS.some((carItem) => carItem.brand === brand.id && carItem.id === state.carId) && first) {
        state.carId = first.id;
        mountCar(mats);
      }
      renderModels(mats);
      paintPressed(brandRow, 'data-brand', state.brand);
    });
    brandRow.appendChild(btn);
  }
  paintPressed(brandRow, 'data-brand', state.brand);

  const finishRow = document.getElementById('finishRow');
  for (const finish of FINISHES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.finish = finish.id;
    btn.textContent = finish.name;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      state.finishId = finish.id;
      paintPressed(finishRow, 'data-finish', finish.id);
      applyFinish();
      syncCopy();
      writeHash();
    });
    finishRow.appendChild(btn);
  }
  paintPressed(finishRow, 'data-finish', state.finishId);

  const swatches = document.getElementById('swatches');
  for (const color of COLORS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch';
    btn.dataset.color = color.id;
    btn.style.background = color.hex;
    btn.title = color.name;
    btn.setAttribute('aria-label', color.name);
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      state.colorId = color.id;
      paintPressed(swatches, 'data-color', color.id);
      applyFinish();
      syncCopy();
      writeHash();
    });
    swatches.appendChild(btn);
  }
  const custom = document.createElement('label');
  custom.className = 'swatch swatch-custom';
  custom.dataset.color = 'custom';
  custom.title = '自定义颜色';
  const input = document.createElement('input');
  input.type = 'color';
  input.value = state.customHex;
  input.setAttribute('aria-label', '自定义颜色');
  input.addEventListener('input', () => {
    state.customHex = input.value;
    state.colorId = 'custom';
    paintPressed(swatches, 'data-color', 'custom');
    applyFinish();
    syncCopy();
    writeHash();
  });
  custom.appendChild(input);
  swatches.appendChild(custom);
  paintPressed(swatches, 'data-color', state.colorId);

  const patternRow = document.getElementById('patternRow');
  for (const pattern of PATTERNS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip chip-quiet';
    btn.dataset.pattern = pattern.id;
    btn.textContent = pattern.name;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      state.patternId = pattern.id;
      paintPressed(patternRow, 'data-pattern', pattern.id);
      applyFinish();
      syncCopy();
      writeHash();
    });
    patternRow.appendChild(btn);
  }
  paintPressed(patternRow, 'data-pattern', state.patternId);

  const accentRow = document.getElementById('accentRow');
  for (const accent of ACCENTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch swatch-sm';
    btn.dataset.accent = accent.id;
    btn.style.background = accent.hex;
    btn.setAttribute('aria-label', `纹样颜色 ${accent.name}`);
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      state.accentId = accent.id;
      paintPressed(accentRow, 'data-accent', accent.id);
      applyFinish();
      syncCopy();
      writeHash();
    });
    accentRow.appendChild(btn);
  }
  paintPressed(accentRow, 'data-accent', state.accentId);

  renderModels(mats);
}

function renderModels(mats) {
  const list = document.getElementById('modelList');
  list.innerHTML = '';
  for (const spec of CARS.filter((item) => item.brand === state.brand)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'model-card';
    btn.dataset.car = spec.id;
    btn.setAttribute('aria-pressed', spec.id === state.carId ? 'true' : 'false');
    btn.innerHTML = `<span class="model-ico">${iconSvg(spec.icon)}</span><span class="model-copy"><span class="model-name">${spec.name} <i>示意</i></span><span class="model-sub">${spec.kind}</span></span>`;
    if (spec.id === state.carId) btn.classList.add('is-on');
    btn.addEventListener('click', () => {
      if (state.carId === spec.id) return;
      state.carId = spec.id;
      renderModels(mats);
      mountCar(mats);
    });
    list.appendChild(btn);
  }
}

boot();
