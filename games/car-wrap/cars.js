/**
 * Original stand-in vehicle meshes for 车漆工坊.
 *
 * These bodies are generated in this file. They are not Tesla, NIO, or any
 * other manufacturer's CAD, configurator extract, or trademark artwork.
 * Names such as "Model 3 风格" describe which silhouette the stand-in evokes.
 *
 * Three.js (vendor/) is MIT, Copyright 2010-2024 Three.js Authors.
 */
import * as THREE from 'three';

const NS = 25;
const ZN = 96;

export const COLORS = [
  { id: 'pearl', name: '珍珠白', hex: '#F4F1EA' },
  { id: 'glacier', name: '冰川白', hex: '#E6EEE9' },
  { id: 'silver', name: '冷光银', hex: '#C5C8CE' },
  { id: 'graphite', name: '星云灰', hex: '#8B9098' },
  { id: 'space', name: '深空灰', hex: '#4A4F57' },
  { id: 'black', name: '曜石黑', hex: '#17191C' },
  { id: 'navy', name: '午夜蓝', hex: '#1A2744' },
  { id: 'blue', name: '电光蓝', hex: '#1E4E90' },
  { id: 'bay', name: '海湾蓝', hex: '#8EC4D0' },
  { id: 'teal', name: '松柏绿', hex: '#1E6A52' },
  { id: 'lime', name: '极光绿', hex: '#8EAA78' },
  { id: 'red', name: '中国红', hex: '#C4322C' },
  { id: 'coral', name: '珊瑚橙', hex: '#E06B3C' },
  { id: 'gold', name: '香槟金', hex: '#C6A56A' },
  { id: 'violet', name: '霞光紫', hex: '#6A4C86' },
  { id: 'blush', name: '樱粉', hex: '#E5B7C4' },
];

export const FINISHES = [
  {
    id: 'gloss', name: '亮光漆',
    blurb: '清漆厚、反射干净，接近原厂亮面。',
    roughness: 0.1, metalness: 0.02, clearcoat: 1, clearcoatRoughness: 0.05,
    sheen: 0, sheenRoughness: 0.5, iridescence: 0, env: 1.15,
  },
  {
    id: 'metallic', name: '金属漆',
    blurb: '铝粉金属闪光，侧面会随角度变亮。',
    roughness: 0.34, metalness: 0.88, clearcoat: 0.72, clearcoatRoughness: 0.16,
    sheen: 0, sheenRoughness: 0.5, iridescence: 0, env: 1.0, flake: true,
  },
  {
    id: 'matte', name: '哑光漆',
    blurb: '几乎不反射环境，颜色更闷、更实。',
    roughness: 0.95, metalness: 0.03, clearcoat: 0, clearcoatRoughness: 1,
    sheen: 0.1, sheenRoughness: 0.92, iridescence: 0, env: 0.28,
  },
  {
    id: 'satin', name: '缎面',
    blurb: '介于亮光和哑光之间，高光又柔又宽。',
    roughness: 0.52, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.45,
    sheen: 0.7, sheenRoughness: 0.38, iridescence: 0, env: 0.5,
  },
  {
    id: 'pearl', name: '珠光漆',
    blurb: '云母珠光，转角会带一点变色。',
    roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08,
    sheen: 0.4, sheenRoughness: 0.32, iridescence: 0.8, iridescenceIOR: 1.35,
    iridescenceThicknessRange: [100, 420], env: 1.12, flake: true,
  },
  {
    id: 'wrapGloss', name: '亮面膜',
    blurb: '改色膜的亮面，高光比车漆浅一点。',
    roughness: 0.26, metalness: 0, clearcoat: 0.48, clearcoatRoughness: 0.22,
    sheen: 0.16, sheenRoughness: 0.55, iridescence: 0, env: 0.75,
  },
  {
    id: 'wrapMatte', name: '哑光膜',
    blurb: '哑光改色膜，表面更干、少镜面。',
    roughness: 0.82, metalness: 0, clearcoat: 0.04, clearcoatRoughness: 0.85,
    sheen: 0.42, sheenRoughness: 0.7, iridescence: 0, env: 0.34,
  },
  {
    id: 'flip', name: '电光膜',
    blurb: '变色改色膜，角度一转颜色会飘。',
    roughness: 0.3, metalness: 0.16, clearcoat: 0.82, clearcoatRoughness: 0.12,
    sheen: 0.22, sheenRoughness: 0.4, iridescence: 1, iridescenceIOR: 1.7,
    iridescenceThicknessRange: [180, 780], env: 1.05, flake: true,
  },
];

export const PATTERNS = [
  { id: 'solid', name: '纯色' },
  { id: 'roof', name: '黑顶' },
  { id: 'stripe', name: '中线' },
  { id: 'band', name: '侧裙色带' },
];

export const ACCENTS = [
  { id: 'white', name: '牙白', hex: '#F5F6F8' },
  { id: 'black', name: '墨黑', hex: '#14161A' },
  { id: 'red', name: '赤红', hex: '#C4312C' },
  { id: 'silver', name: '亮银', hex: '#D5DAE2' },
];

const ICONS = {
  sedan: '<svg viewBox="0 0 72 32" aria-hidden="true"><path fill="currentColor" d="M6 22h5l3-5 8-2 7-6h16l8 5 5 3h8v5H6z"/><circle cx="22" cy="23" r="3.1" fill="#12141a"/><circle cx="52" cy="23" r="3.1" fill="#12141a"/></svg>',
  fastback: '<svg viewBox="0 0 72 32" aria-hidden="true"><path fill="currentColor" d="M5 22h6l2-4 10-2 14-7h12l10 6 4 2h6v5H5z"/><circle cx="20" cy="23" r="3.1" fill="#12141a"/><circle cx="54" cy="23" r="3.1" fill="#12141a"/></svg>',
  crossover: '<svg viewBox="0 0 72 32" aria-hidden="true"><path fill="currentColor" d="M7 23h5l2-4 6-1 6-7h18l6 4 5 2h8v6H7z"/><circle cx="22" cy="24" r="3.2" fill="#12141a"/><circle cx="51" cy="24" r="3.2" fill="#12141a"/></svg>',
  suv: '<svg viewBox="0 0 72 32" aria-hidden="true"><path fill="currentColor" d="M8 24h5V14h8l4-5h18l4 5h8v10h5v5H8z"/><circle cx="22" cy="25" r="3.3" fill="#12141a"/><circle cx="50" cy="25" r="3.3" fill="#12141a"/></svg>',
};

function k(t, yTop, yBelt, yRock, w, roof) {
  return { t, yTop, yBelt, yRock, w, roof };
}

export const CARS = [
  {
    id: 'm3',
    brand: 'tesla',
    brandName: '特斯拉',
    name: 'Model 3',
    kind: '中型轿跑',
    icon: 'fastback',
    blurb: '低车头、快背、贯穿灯带、封闭轮盖。',
    length: 4.72,
    width: 1.94,
    wheelbase: 2.88,
    overhangRear: 0.98,
    wheelR: 0.335,
    wheelT: 0.24,
    flare: 0.046,
    boxy: 0,
    wheelStyle: 'aero',
    lamp: 'bar',
    lidar: false,
    lampY: 0.46,
    lampRearY: 0.56,
    keys: [
      k(0, 0.64, 0.52, 0.32, 0.62, 0.8),
      k(0.08, 0.78, 0.64, 0.24, 0.84, 0.72),
      k(0.18, 1.05, 0.78, 0.2, 0.94, 0.62),
      k(0.3, 1.36, 0.86, 0.19, 1, 0.56),
      k(0.46, 1.42, 0.88, 0.19, 1, 0.54),
      k(0.58, 1.4, 0.88, 0.19, 1, 0.56),
      k(0.66, 1.24, 0.86, 0.2, 0.99, 0.66),
      k(0.74, 1.04, 0.82, 0.2, 0.98, 0.82),
      k(0.84, 0.92, 0.76, 0.22, 0.94, 0.9),
      k(0.93, 0.74, 0.6, 0.26, 0.8, 0.88),
      k(1, 0.56, 0.46, 0.32, 0.7, 0.84),
    ],
    glass: { wind: [0.6, 0.78, 0.42], side: [0.34, 0.58, 0.16, 0.46], rear: [0.16, 0.32, 0.4], pillar: 0.46 },
    roofU: [0.32, 0.62],
    doorU: [0.4, 0.54],
  },
  {
    id: 'my',
    brand: 'tesla',
    brandName: '特斯拉',
    name: 'Model Y',
    kind: '中型跨界',
    icon: 'crossover',
    blurb: '更高车顶一直延伸到尾门，仍是封闭车头和灯带。',
    length: 4.79,
    width: 1.98,
    wheelbase: 2.89,
    overhangRear: 0.97,
    wheelR: 0.355,
    wheelT: 0.25,
    flare: 0.055,
    boxy: 0.35,
    wheelStyle: 'aero',
    lamp: 'bar',
    lidar: false,
    lampY: 0.5,
    lampRearY: 0.72,
    keys: [
      k(0, 0.78, 0.62, 0.34, 0.7, 0.84),
      k(0.08, 1.15, 0.86, 0.26, 0.9, 0.74),
      k(0.16, 1.48, 0.98, 0.24, 0.97, 0.68),
      k(0.3, 1.62, 1.04, 0.23, 1, 0.66),
      k(0.52, 1.64, 1.06, 0.23, 1, 0.64),
      k(0.66, 1.48, 1.02, 0.23, 0.99, 0.7),
      k(0.76, 1.12, 0.9, 0.24, 0.97, 0.88),
      k(0.88, 0.92, 0.74, 0.28, 0.88, 0.9),
      k(1, 0.58, 0.48, 0.32, 0.68, 0.84),
    ],
    glass: { wind: [0.66, 0.78, 0.4], side: [0.3, 0.62, 0.15, 0.46], rear: [0.1, 0.22, 0.38], pillar: 0.46 },
    roofU: [0.2, 0.64],
    doorU: [0.38, 0.54],
  },
  {
    id: 'ms',
    brand: 'tesla',
    brandName: '特斯拉',
    name: 'Model S',
    kind: '大型轿跑',
    icon: 'fastback',
    blurb: '更长的轴距和更缓的快背，车头仍然低而平。',
    length: 5.05,
    width: 1.99,
    wheelbase: 2.96,
    overhangRear: 1.08,
    wheelR: 0.345,
    wheelT: 0.25,
    flare: 0.048,
    boxy: 0.05,
    wheelStyle: 'aero',
    lamp: 'bar',
    lidar: false,
    lampY: 0.45,
    lampRearY: 0.54,
    keys: [
      k(0, 0.6, 0.5, 0.3, 0.64, 0.8),
      k(0.08, 0.74, 0.6, 0.22, 0.82, 0.7),
      k(0.16, 0.98, 0.74, 0.19, 0.92, 0.6),
      k(0.26, 1.32, 0.84, 0.18, 0.99, 0.54),
      k(0.42, 1.42, 0.87, 0.18, 1, 0.5),
      k(0.58, 1.4, 0.88, 0.18, 1, 0.52),
      k(0.68, 1.05, 0.82, 0.19, 0.98, 0.84),
      k(0.82, 0.88, 0.72, 0.21, 0.9, 0.9),
      k(0.94, 0.66, 0.52, 0.26, 0.76, 0.86),
      k(1, 0.48, 0.4, 0.3, 0.62, 0.82),
    ],
    glass: { wind: [0.62, 0.74, 0.42], side: [0.3, 0.58, 0.16, 0.46], rear: [0.14, 0.3, 0.4], pillar: 0.44 },
    roofU: [0.28, 0.6],
    doorU: [0.36, 0.5],
  },
  {
    id: 'et5',
    brand: 'nio',
    brandName: '蔚来',
    name: 'ET5',
    kind: '运动轿车',
    icon: 'sedan',
    blurb: '轿跑比例，分体灯，车顶有一颗感知穹顶。',
    length: 4.79,
    width: 1.96,
    wheelbase: 2.89,
    overhangRear: 0.96,
    wheelR: 0.34,
    wheelT: 0.245,
    flare: 0.05,
    boxy: 0.08,
    wheelStyle: 'spoke',
    lamp: 'split',
    lidar: true,
    lidarT: 0.44,
    lampY: 0.5,
    lampRearY: 0.62,
    keys: [
      k(0, 0.72, 0.58, 0.32, 0.66, 0.78),
      k(0.1, 0.98, 0.74, 0.23, 0.9, 0.66),
      k(0.22, 1.32, 0.88, 0.2, 0.98, 0.58),
      k(0.38, 1.48, 0.92, 0.2, 1, 0.55),
      k(0.55, 1.47, 0.93, 0.2, 1, 0.56),
      k(0.66, 1.16, 0.88, 0.21, 0.98, 0.8),
      k(0.78, 0.98, 0.78, 0.22, 0.94, 0.88),
      k(0.9, 0.78, 0.62, 0.26, 0.82, 0.86),
      k(1, 0.58, 0.48, 0.32, 0.7, 0.84),
    ],
    glass: { wind: [0.64, 0.76, 0.42], side: [0.32, 0.6, 0.16, 0.46], rear: [0.14, 0.28, 0.4], pillar: 0.46 },
    roofU: [0.26, 0.6],
    doorU: [0.38, 0.52],
  },
  {
    id: 'et7',
    brand: 'nio',
    brandName: '蔚来',
    name: 'ET7',
    kind: '行政轿车',
    icon: 'sedan',
    blurb: '更长的车舱和更高的腰线，车顶穹顶偏前。',
    length: 5.1,
    width: 2.0,
    wheelbase: 3.06,
    overhangRear: 1.08,
    wheelR: 0.35,
    wheelT: 0.255,
    flare: 0.05,
    boxy: 0.12,
    wheelStyle: 'spoke',
    lamp: 'split',
    lidar: true,
    lidarT: 0.4,
    lampY: 0.5,
    lampRearY: 0.6,
    keys: [
      k(0, 0.7, 0.56, 0.32, 0.68, 0.8),
      k(0.1, 0.88, 0.7, 0.22, 0.88, 0.7),
      k(0.2, 1.2, 0.84, 0.2, 0.96, 0.6),
      k(0.32, 1.5, 0.92, 0.19, 1, 0.54),
      k(0.5, 1.52, 0.94, 0.19, 1, 0.52),
      k(0.62, 1.28, 0.9, 0.19, 0.99, 0.66),
      k(0.74, 1.02, 0.82, 0.2, 0.97, 0.86),
      k(0.86, 0.88, 0.7, 0.24, 0.88, 0.9),
      k(1, 0.56, 0.46, 0.3, 0.66, 0.84),
    ],
    glass: { wind: [0.62, 0.74, 0.4], side: [0.3, 0.58, 0.16, 0.46], rear: [0.16, 0.3, 0.38], pillar: 0.44 },
    roofU: [0.28, 0.6],
    doorU: [0.36, 0.5],
  },
  {
    id: 'es6',
    brand: 'nio',
    brandName: '蔚来',
    name: 'ES6',
    kind: '中型 SUV',
    icon: 'suv',
    blurb: '更高、更方的肩线和直立尾门，车顶带穹顶。',
    length: 4.85,
    width: 2.02,
    wheelbase: 2.9,
    overhangRear: 0.98,
    wheelR: 0.37,
    wheelT: 0.26,
    flare: 0.062,
    boxy: 0.72,
    wheelStyle: 'spoke',
    lamp: 'split',
    lidar: true,
    lidarT: 0.4,
    lampY: 0.56,
    lampRearY: 0.76,
    keys: [
      k(0, 0.86, 0.7, 0.36, 0.74, 0.88),
      k(0.08, 1.28, 0.98, 0.28, 0.92, 0.8),
      k(0.18, 1.58, 1.1, 0.26, 0.98, 0.74),
      k(0.32, 1.7, 1.14, 0.25, 1, 0.72),
      k(0.55, 1.7, 1.16, 0.25, 1, 0.72),
      k(0.68, 1.52, 1.1, 0.26, 0.99, 0.78),
      k(0.78, 1.18, 0.96, 0.28, 0.96, 0.9),
      k(0.9, 0.96, 0.76, 0.32, 0.86, 0.9),
      k(1, 0.66, 0.54, 0.36, 0.7, 0.86),
    ],
    glass: { wind: [0.66, 0.8, 0.4], side: [0.28, 0.62, 0.14, 0.46], rear: [0.1, 0.2, 0.36], pillar: 0.46 },
    roofU: [0.2, 0.64],
    doorU: [0.36, 0.52],
  },
];

export function carById(id) {
  return CARS.find((car) => car.id === id) || CARS[0];
}

export function iconSvg(name) {
  return ICONS[name] || ICONS.sedan;
}

function lerpField(keys, t, field) {
  if (t <= keys[0].t) return keys[0][field];
  const last = keys[keys.length - 1];
  if (t >= last.t) return last[field];
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = (t - a.t) / (b.t - a.t);
      const s = u * u * (3 - 2 * u);
      return a[field] + (b[field] - a[field]) * s;
    }
  }
  return last[field];
}

function axleZs(spec) {
  const zRear = -spec.length / 2 + spec.overhangRear;
  return [zRear, zRear + spec.wheelbase];
}

function profileAt(spec, t) {
  const yTop = lerpField(spec.keys, t, 'yTop');
  const yBelt = lerpField(spec.keys, t, 'yBelt');
  const yRockBase = lerpField(spec.keys, t, 'yRock');
  const wFrac = lerpField(spec.keys, t, 'w');
  const roofFrac = lerpField(spec.keys, t, 'roof');
  const z = -spec.length / 2 + t * spec.length;
  let halfW = (spec.width / 2) * wFrac;
  let rock = yRockBase;
  const lip = spec.wheelR * 1.58;
  const reach = spec.wheelR * 1.85;
  for (const wz of axleZs(spec)) {
    const dz = Math.abs(z - wz);
    if (dz < reach) {
      const kcos = Math.cos((dz / reach) * Math.PI * 0.5);
      const mixed = yRockBase + (lip - yRockBase) * kcos;
      if (mixed > rock) rock = mixed;
      halfW += spec.flare * kcos;
    }
  }
  if (rock > yBelt - 0.07) rock = yBelt - 0.07;
  return { yTop, yBelt, yRock: rock, halfW, roofFrac, z, t };
}

function shape(s, p, boxy) {
  const roofFrac = THREE.MathUtils.clamp(p.roofFrac, 0.25, 1);
  const hold = THREE.MathUtils.clamp(boxy || 0, 0, 1);
  let y;
  let xFrac;
  if (s < 0.2) {
    const u = s / 0.2;
    const uu = u ** (1 - hold * 0.35);
    y = p.yTop - (p.yTop - p.yBelt) * 0.1 * uu * uu;
    xFrac = roofFrac * Math.sin(uu * Math.PI / 2);
  } else if (s < 0.48) {
    const u = (s - 0.2) / 0.28;
    const uu = u ** (1 - hold * 0.5);
    const su = uu * uu * (3 - 2 * uu);
    y = p.yTop - (p.yTop - p.yBelt) * (0.1 + 0.9 * su);
    xFrac = roofFrac + (1.02 - roofFrac) * Math.sin(uu * Math.PI / 2);
  } else if (s < 0.78) {
    const u = (s - 0.48) / 0.3;
    const su = u * u * (3 - 2 * u);
    y = p.yBelt + (p.yRock - p.yBelt) * su;
    const tuck = 0.09 - hold * 0.05;
    xFrac = 1.02 - tuck * su;
  } else {
    const u = (s - 0.78) / 0.22;
    const su = u * u * (3 - 2 * u);
    y = p.yRock - 0.04 * su;
    xFrac = (0.88 - hold * 0.04) * (1 - su);
  }
  return { x: Math.max(0, xFrac) * p.halfW, y };
}

function buildRing(spec, t) {
  const profile = profileAt(spec, t);
  const pts = [];
  for (let i = 0; i < NS; i += 1) {
    const s = i / (NS - 1);
    const p = shape(s, profile, spec.boxy);
    pts.push({ x: p.x, y: p.y, z: profile.z, s, right: true });
  }
  for (let i = NS - 2; i >= 1; i -= 1) {
    const s = i / (NS - 1);
    const p = shape(s, profile, spec.boxy);
    pts.push({ x: -p.x, y: p.y, z: profile.z, s, right: false });
  }
  return pts;
}

function isGlass(t, s, glass) {
  if (!glass) return false;
  const { wind, side, rear, pillar } = glass;
  if (wind && t >= wind[0] && t <= wind[1] && s <= wind[2]) return true;
  if (rear && t >= rear[0] && t <= rear[1] && s <= rear[2]) return true;
  if (side && t >= side[0] && t <= side[1] && s >= side[2] && s <= side[3]) {
    if (pillar && Math.abs(t - pillar) < 0.014) return false;
    return true;
  }
  return false;
}

function addQuad(indices, a, b, c, d) {
  indices.push(a, d, b, a, c, d);
}

function buildShell(spec) {
  const rings = [];
  for (let i = 0; i < ZN; i += 1) {
    rings.push(buildRing(spec, i / (ZN - 1)));
  }
  const rn = rings[0].length;
  const buckets = {
    paint: { pos: [], uv: [], idx: [], map: new Map() },
    glass: { pos: [], uv: [], idx: [], map: new Map() },
  };

  const weld = (bucket, i, j, point, u) => {
    const key = `${i}:${j}`;
    const hit = bucket.map.get(key);
    if (hit !== undefined) return hit;
    const id = bucket.pos.length / 3;
    bucket.map.set(key, id);
    bucket.pos.push(point.x, point.y, point.z);
    const v = point.right ? 0.5 + 0.5 * point.s : 0.5 - 0.5 * point.s;
    bucket.uv.push(u, THREE.MathUtils.clamp(v, 0, 1));
    return id;
  };

  for (let i = 0; i < ZN - 1; i += 1) {
    const u0 = i / (ZN - 1);
    const u1 = (i + 1) / (ZN - 1);
    for (let j = 0; j < rn; j += 1) {
      const j2 = (j + 1) % rn;
      const a = rings[i][j];
      const b = rings[i][j2];
      const c = rings[i + 1][j];
      const d = rings[i + 1][j2];
      const t = (u0 + u1) * 0.5;
      const s = (a.s + b.s) * 0.5;
      const bucket = isGlass(t, s, spec.glass) ? buckets.glass : buckets.paint;
      const ia = weld(bucket, i, j, a, u0);
      const ib = weld(bucket, i, j2, b, u0);
      const ic = weld(bucket, i + 1, j, c, u1);
      const id = weld(bucket, i + 1, j2, d, u1);
      addQuad(bucket.idx, ia, ib, ic, id);
    }
  }

  capRing(rings[ZN - 1], 1, buckets.paint);
  capRing(rings[0], -1, buckets.paint);

  return {
    paint: meshFrom(buckets.paint.pos, buckets.paint.uv, buckets.paint.idx),
    glass: meshFrom(buckets.glass.pos, buckets.glass.uv, buckets.glass.idx),
  };
}

function capRing(ring, outward, bucket) {
  let cx = 0;
  let cy = 0;
  let cz = 0;
  for (const p of ring) {
    cx += p.x;
    cy += p.y;
    cz += p.z;
  }
  const n = ring.length;
  cx /= n;
  cy /= n;
  cz /= n;
  cz += outward * 0.055;
  const base = bucket.pos.length / 3;
  bucket.pos.push(cx, cy, cz);
  bucket.uv.push(outward > 0 ? 1 : 0, 0.5);
  for (let j = 0; j < n; j += 1) {
    const p = ring[j];
    bucket.pos.push(p.x, p.y, p.z);
    const v = p.right ? 0.5 + 0.5 * p.s : 0.5 - 0.5 * p.s;
    bucket.uv.push(outward > 0 ? 1 : 0, v);
  }
  for (let j = 0; j < n; j += 1) {
    const j2 = (j + 1) % n;
    if (outward > 0) bucket.idx.push(base, base + 1 + j, base + 1 + j2);
    else bucket.idx.push(base, base + 1 + j2, base + 1 + j);
  }
}

function meshFrom(pos, uv, idx) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function makeWheel(spec, mats, sideSign) {
  const R = spec.wheelR;
  const W = spec.wheelT;
  const group = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(R * 0.8, R * 0.175, 28, 64), mats.tire);
  tire.rotation.y = Math.PI / 2;
  group.add(tire);
  const sidewall = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.68, R * 0.68, W * 0.55, 48), mats.tire);
  sidewall.rotation.z = Math.PI / 2;
  group.add(sidewall);

  const outer = sideSign * W * 0.28;
  if (spec.wheelStyle === 'aero') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.56, R * 0.56, W * 0.1, 48), mats.rim);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = outer;
    group.add(disc);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.14, R * 0.14, W * 0.12, 24), mats.rim);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = outer + sideSign * W * 0.06;
    group.add(cap);
  } else {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 0.5, R * 0.045, 12, 40), mats.rim);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = outer;
    group.add(ring);
    for (let i = 0; i < 7; i += 1) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(W * 0.1, R * 0.42, R * 0.045), mats.rim);
      spoke.rotation.x = (i / 7) * Math.PI * 2 + 0.2;
      spoke.position.x = outer;
      group.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.11, R * 0.11, W * 0.14, 20), mats.rim);
    hub.rotation.z = Math.PI / 2;
    hub.position.x = outer + sideSign * W * 0.05;
    group.add(hub);
  }

  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return group;
}

function addLamps(group, spec, mats) {
  const zFront = spec.length / 2 + 0.1;
  const zRear = -spec.length / 2 - 0.1;
  if (spec.lamp === 'bar') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.58, 0.06, 0.045), mats.lampFront);
    bar.position.set(0, spec.lampY, zFront);
    group.add(bar);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.66, 0.055, 0.045), mats.lampRear);
    tail.position.set(0, spec.lampRearY, zRear);
    group.add(tail);
  } else {
    const w = spec.width * 0.18;
    for (const sign of [1, -1]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, 0.045), mats.lampFront);
      lamp.position.set(sign * spec.width * 0.28, spec.lampY, zFront);
      group.add(lamp);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(w * 1.1, 0.06, 0.045), mats.lampRear);
      tail.position.set(sign * spec.width * 0.28, spec.lampRearY, zRear);
      group.add(tail);
    }
  }
  const intake = new THREE.Mesh(
    new THREE.BoxGeometry(spec.width * 0.34, 0.055, 0.02),
    mats.trim,
  );
  intake.position.set(0, Math.max(0.32, spec.lampY - 0.16), zFront);
  group.add(intake);
}

function addMirrors(group, spec, mats) {
  const t = spec.glass.wind ? spec.glass.wind[0] - 0.01 : 0.62;
  const profile = profileAt(spec, THREE.MathUtils.clamp(t, 0.05, 0.95));
  for (const sign of [1, -1]) {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.16), mats.trim);
    mirror.position.set(sign * (profile.halfW + 0.06), profile.yBelt + 0.02, profile.z);
    mirror.castShadow = true;
    group.add(mirror);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.05), mats.trim);
    arm.position.set(sign * (profile.halfW + 0.01), profile.yBelt, profile.z);
    group.add(arm);
  }
}

function addLidar(group, spec, mats) {
  if (!spec.lidar) return;
  const t = spec.lidarT ?? 0.42;
  const profile = profileAt(spec, t);
  const pod = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.07, 16), mats.trim);
  stem.position.y = 0.04;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 12), mats.glass);
  dome.position.y = 0.09;
  dome.scale.y = 0.7;
  pod.add(stem, dome);
  pod.position.set(0, profile.yTop, profile.z);
  group.add(pod);
}

function addCabin(group, spec, mats) {
  const side = spec.glass.side || [0.35, 0.55];
  const t = (side[0] + side[1]) / 2;
  const profile = profileAt(spec, t);
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(spec.width * 0.55, Math.max(0.22, (profile.yTop - profile.yBelt) * 0.65), spec.length * 0.26),
    mats.interior,
  );
  cabin.position.set(0, profile.yBelt + 0.12, profile.z);
  group.add(cabin);
}

export function createCar(spec, mats) {
  const group = new THREE.Group();
  group.name = spec.id;
  const { paint, glass } = buildShell(spec);
  const body = new THREE.Mesh(paint, mats.body);
  body.castShadow = true;
  body.receiveShadow = true;
  body.userData.paint = true;
  const windows = new THREE.Mesh(glass, mats.glass);
  windows.castShadow = false;
  windows.renderOrder = 2;
  group.add(body, windows);

  const x = spec.width / 2 - spec.wheelT * 0.48;
  for (const z of axleZs(spec)) {
    for (const sign of [1, -1]) {
      const wheel = makeWheel(spec, mats, sign);
      wheel.position.set(sign * x, spec.wheelR * 0.98, z);
      group.add(wheel);
      const well = new THREE.Mesh(
        new THREE.CylinderGeometry(spec.wheelR * 1.02, spec.wheelR * 1.02, spec.wheelT * 0.35, 32),
        mats.trim,
      );
      well.rotation.z = Math.PI / 2;
      well.position.set(sign * x - sign * spec.wheelT * 0.15, spec.wheelR * 0.98, z);
      group.add(well);
    }
  }

  addLamps(group, spec, mats);
  addMirrors(group, spec, mats);
  addLidar(group, spec, mats);
  addCabin(group, spec, mats);
  return group;
}

export function paintCanvas(spec, hex, pattern, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 2;
  for (const u of spec.doorU || []) {
    const x = u * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0.58 * canvas.height);
    ctx.lineTo(x, 0.9 * canvas.height);
    ctx.moveTo(x, 0.1 * canvas.height);
    ctx.lineTo(x, 0.42 * canvas.height);
    ctx.stroke();
  }

  if (pattern === 'roof') {
    const [u0, u1] = spec.roofU || [0.28, 0.62];
    ctx.fillStyle = '#14161a';
    ctx.fillRect(u0 * canvas.width, 0.4 * canvas.height, (u1 - u0) * canvas.width, 0.2 * canvas.height);
  } else if (pattern === 'stripe') {
    ctx.fillStyle = accentHex;
    const bands = [0.472, 0.528];
    for (const v of bands) {
      ctx.fillRect(0.08 * canvas.width, (v - 0.008) * canvas.height, 0.84 * canvas.width, 0.016 * canvas.height);
    }
  } else if (pattern === 'band') {
    ctx.fillStyle = accentHex;
    const bands = [[0.62, 0.08], [0.3, 0.08]];
    for (const [v, h] of bands) {
      ctx.fillRect(0.04 * canvas.width, v * canvas.height, 0.92 * canvas.width, h * canvas.height);
    }
  }
  return canvas;
}
