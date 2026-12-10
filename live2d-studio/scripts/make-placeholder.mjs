/**
 * Original placeholder character "圆圆" for the Live2D studio.
 *
 * Geometric layers drawn in code (not traced from any existing character).
 * Emits public/model/parts/*.png and public/model/rig.json on an 864×1152 canvas.
 * The part list matches the engine's 47-part decomposition (zIndex 0..46).
 */
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';

const W = 864;
const H = 1152;
const PAD = 8;

const INK = [54, 48, 62, 255];
const SKIN = [245, 198, 168, 255];
const SKIN_SHADOW = [214, 154, 128, 255];
const HAIR = [46, 122, 116, 255];
const HAIR_DARK = [24, 78, 76, 255];
const SHIRT = [255, 246, 232, 255];
const JACKET = [236, 228, 214, 255];
const JACKET_LINE = [120, 104, 90, 255];
const SKIRT = [224, 114, 96, 255];
const SKIRT_DARK = [168, 68, 62, 255];
const LEG = [86, 96, 124, 255];
const SHOE = [48, 52, 68, 255];
const SLEEVE = [232, 214, 186, 255];
const RIBBON = [242, 186, 64, 255];
const STRAP = [196, 122, 72, 255];
const POUCH = [64, 112, 176, 255];
const WHITE = [255, 252, 248, 255];
const IRIS = [32, 86, 150, 255];
const PUPIL = [18, 24, 40, 255];
const LASH = [42, 38, 52, 255];
const LIP = [186, 84, 92, 255];
const CAVITY = [72, 32, 42, 255];
const TONGUE = [214, 104, 118, 255];
const LED = [72, 228, 255, 255];
const STAR = [255, 214, 72, 255];
const BLUSH_SHADOW = [120, 64, 72, 150];

const CX = 432;
const HEAD_JOINT_Y = 372;
const NECK_JOINT_Y = 418;
const EYE_L = { x: 494, y: 242 };
const EYE_R = { x: 370, y: 242 };
const MOUTH = { x: CX, y: 322 };

function plot(png, x, y, r, g, b, a) {
  if (a <= 0) return;
  x = Math.round(x);
  y = Math.round(y);
  if (x < 0 || y < 0 || x >= png.width || y >= png.height) return;
  const i = (y * png.width + x) * 4;
  const d = png.data;
  const sa = a / 255;
  const da = d[i + 3] / 255;
  const outA = sa + da * (1 - sa);
  if (outA <= 0) return;
  d[i] = Math.round((r * sa + d[i] * da * (1 - sa)) / outA);
  d[i + 1] = Math.round((g * sa + d[i + 1] * da * (1 - sa)) / outA);
  d[i + 2] = Math.round((b * sa + d[i + 2] * da * (1 - sa)) / outA);
  d[i + 3] = Math.round(outA * 255);
}

function fill(png, x, y, color) {
  plot(png, x, y, color[0], color[1], color[2], color[3]);
}

function fillEllipse(png, cx, cy, rx, ry, color) {
  if (rx <= 0 || ry <= 0) return;
  const [r, g, b, a] = color;
  const x0 = Math.floor(cx - rx - 2);
  const x1 = Math.ceil(cx + rx + 2);
  const y0 = Math.floor(cy - ry - 2);
  const y1 = Math.ceil(cy + ry + 2);
  const aa = 1.15 / Math.min(rx, ry);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= 1 + aa) continue;
      const cov = dist <= 1 - aa ? 1 : (1 + aa - dist) / (2 * aa);
      fill(png, x, y, [r, g, b, Math.round(a * Math.max(0, Math.min(1, cov)))]);
    }
  }
}

function fillEllipseOutlined(png, cx, cy, rx, ry, fillColor, ink, outline = 4) {
  fillEllipse(png, cx, cy, rx + outline, ry + outline, ink);
  fillEllipse(png, cx, cy, rx, ry, fillColor);
}

function fillPolygon(png, pts, color) {
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of pts) {
    minY = Math.min(minY, p[1]);
    maxY = Math.max(maxY, p[1]);
  }
  const y0 = Math.max(0, Math.floor(minY));
  const y1 = Math.min(png.height - 1, Math.ceil(maxY));
  for (let y = y0; y <= y1; y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
        const t = (y + 0.5 - y1) / (y2 - y1);
        xs.push(x1 + t * (x2 - x1));
      }
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const xa = Math.max(0, Math.ceil(xs[i]));
      const xb = Math.min(png.width - 1, Math.floor(xs[i + 1]));
      for (let x = xa; x <= xb; x++) fill(png, x, y, color);
    }
  }
}

function fillCapsule(png, x1, y1, x2, y2, radius, color) {
  const [r, g, b, a] = color;
  const minX = Math.floor(Math.min(x1, x2) - radius - 2);
  const maxX = Math.ceil(Math.max(x1, x2) + radius + 2);
  const minY = Math.floor(Math.min(y1, y2) - radius - 2);
  const maxY = Math.ceil(Math.max(y1, y2) + radius + 2);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy || 1;
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      let t = ((x + 0.5 - x1) * dx + (y + 0.5 - y1) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const qx = x1 + t * dx;
      const qy = y1 + t * dy;
      const dist = Math.hypot(x + 0.5 - qx, y + 0.5 - qy);
      if (dist >= radius + 1) continue;
      const cov = dist <= radius - 1 ? 1 : (radius + 1 - dist) / 2;
      fill(png, x, y, [r, g, b, Math.round(a * Math.max(0, Math.min(1, cov)))]);
    }
  }
}

function strokePolyline(png, pts, radius, color) {
  for (let i = 0; i < pts.length - 1; i++) {
    fillCapsule(png, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], radius, color);
  }
}

function arcPoints(cx, cy, rx, ry, a0, a1, steps = 18) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = a0 + ((a1 - a0) * i) / steps;
    pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
  }
  return pts;
}

function fillRoundRect(png, x, y, w, h, rad, color) {
  rad = Math.max(0, Math.min(rad, w / 2, h / 2));
  const [r, g, b, a] = color;
  const x0 = Math.floor(x - 1);
  const y0 = Math.floor(y - 1);
  const x1 = Math.ceil(x + w + 1);
  const y1 = Math.ceil(y + h + 1);
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      const cx = px + 0.5;
      const cy = py + 0.5;
      let dx = 0;
      let dy = 0;
      if (cx < x + rad) dx = x + rad - cx;
      else if (cx > x + w - rad) dx = cx - (x + w - rad);
      if (cy < y + rad) dy = y + rad - cy;
      else if (cy > y + h - rad) dy = cy - (y + h - rad);
      const dist = Math.hypot(dx, dy);
      if (dist >= rad + 1) continue;
      const cov = dist <= rad - 1 ? 1 : (rad + 1 - dist) / 2;
      fill(png, px, py, [r, g, b, Math.round(a * Math.max(0, Math.min(1, cov)))]);
    }
  }
}

function fillStar(png, cx, cy, outer, inner, color) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? outer : inner;
    pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
  }
  fillPolygon(png, pts, color);
}

function blank() {
  return new PNG({ width: W, height: H });
}

function crop(src) {
  let minX = W;
  let minY = H;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (src.data[(y * W + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) throw new Error('empty layer');
  const x = minX - PAD;
  const y = minY - PAD;
  const w = maxX - minX + 1 + PAD * 2;
  const h = maxY - minY + 1 + PAD * 2;
  const out = new PNG({ width: w, height: h });
  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const sx = x + px;
      const sy = y + py;
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
      const si = (sy * W + sx) * 4;
      const di = (py * w + px) * 4;
      out.data[di] = src.data[si];
      out.data[di + 1] = src.data[si + 1];
      out.data[di + 2] = src.data[si + 2];
      out.data[di + 3] = src.data[si + 3];
    }
  }
  return { png: out, bounds: { x, y, w, h } };
}

function blit(dst, src, ox, oy) {
  for (let y = 0; y < src.height; y++) {
    for (let x = 0; x < src.width; x++) {
      const si = (y * src.width + x) * 4;
      const a = src.data[si + 3];
      if (a === 0) continue;
      plot(dst, ox + x, oy + y, src.data[si], src.data[si + 1], src.data[si + 2], a);
    }
  }
}

function drawSclera(png, eye) {
  fillEllipseOutlined(png, eye.x, eye.y, 40, 23, WHITE, INK, 3);
}

function drawIris(png, eye) {
  fillEllipse(png, eye.x, eye.y + 1, 16, 16, IRIS);
  fillEllipse(png, eye.x, eye.y + 2, 7, 7, PUPIL);
}

function drawHighlight(png, eye, main) {
  if (main) fillEllipse(png, eye.x - 6, eye.y - 6, 6, 6, WHITE);
  else fillEllipse(png, eye.x + 7, eye.y + 5, 3.2, 3.2, WHITE);
}

function drawLash(png, eye, upper) {
  const cy = upper ? eye.y - 2 : eye.y + 4;
  const a0 = upper ? Math.PI : 0;
  const a1 = upper ? Math.PI * 2 : Math.PI;
  strokePolyline(png, arcPoints(eye.x, cy, 42, upper ? 20 : 16, a0, a1), upper ? 3.4 : 2.2, LASH);
}

function drawCrease(png, eye) {
  strokePolyline(png, arcPoints(eye.x, eye.y - 8, 34, 14, Math.PI * 1.08, Math.PI * 1.92, 14), 1.7, SKIN_SHADOW);
}

function drawClosed(png, eye) {
  strokePolyline(png, arcPoints(eye.x, eye.y + 6, 34, 14, Math.PI, Math.PI * 2, 16), 3.2, LASH);
}

function drawBrow(png, eye) {
  strokePolyline(png, arcPoints(eye.x, eye.y - 28, 34, 12, Math.PI * 1.05, Math.PI * 1.95, 14), 4.2, HAIR_DARK);
}

const SPECS = [
  {
    id: 'back_hair',
    name: 'Back Hair',
    nameZh: '后发',
    group: 'hair',
    zIndex: 0,
    meshCols: 16,
    meshRows: 14,
    pivot: [CX, 170],
    draw(png) {
      fillEllipse(png, CX, 260, 186, 200, HAIR_DARK);
      fillEllipse(png, CX, 250, 172, 186, HAIR);
      fillCapsule(png, 300, 380, 236, 820, 42, HAIR);
      fillCapsule(png, 564, 380, 628, 820, 42, HAIR);
    },
  },
  {
    id: 'ribbon_R',
    name: 'Right Ribbon',
    nameZh: '右飘带',
    group: 'accessory',
    zIndex: 1,
    meshCols: 6,
    meshRows: 12,
    pivot: [318, 700],
    draw(png) {
      fillPolygon(png, [
        [300, 692],
        [352, 708],
        [248, 1048],
        [188, 1024],
      ], INK);
      fillPolygon(png, [
        [308, 700],
        [344, 712],
        [236, 1036],
        [198, 1016],
      ], RIBBON);
    },
  },
  {
    id: 'arm_R',
    name: 'Right Arm',
    nameZh: '右臂',
    group: 'body',
    zIndex: 2,
    meshCols: 10,
    meshRows: 14,
    pivot: [338, 498],
    draw(png) {
      fillCapsule(png, 338, 498, 168, 860, 32, INK);
      fillCapsule(png, 338, 498, 168, 860, 26, SLEEVE);
      fillEllipse(png, 156, 878, 26, 22, SKIN);
      fillEllipseOutlined(png, 156, 878, 18, 16, SKIN, INK, 2);
    },
  },
  {
    id: 'arm_L',
    name: 'Left Arm',
    nameZh: '左臂',
    group: 'body',
    zIndex: 3,
    meshCols: 10,
    meshRows: 14,
    pivot: [526, 498],
    draw(png) {
      fillCapsule(png, 526, 498, 696, 860, 32, INK);
      fillCapsule(png, 526, 498, 696, 860, 26, SLEEVE);
      fillEllipse(png, 708, 878, 26, 22, SKIN);
      fillEllipseOutlined(png, 708, 878, 18, 16, SKIN, INK, 2);
    },
  },
  {
    id: 'body_inner',
    name: 'Body',
    nameZh: '身体',
    group: 'body',
    zIndex: 4,
    meshCols: 16,
    meshRows: 36,
    pivot: [CX, NECK_JOINT_Y],
    draw(png) {
      fillRoundRect(png, 386, 328, 92, 150, 28, INK);
      fillRoundRect(png, 394, 336, 76, 136, 24, SKIN);
      fillRoundRect(png, 338, 430, 188, 300, 46, INK);
      fillRoundRect(png, 346, 438, 172, 284, 40, SHIRT);
      fillRoundRect(png, 356, 860, 64, 210, 22, INK);
      fillRoundRect(png, 444, 860, 64, 210, 22, INK);
      fillRoundRect(png, 362, 868, 52, 196, 18, LEG);
      fillRoundRect(png, 450, 868, 52, 196, 18, LEG);
      fillEllipse(png, 388, 1072, 36, 18, SHOE);
      fillEllipse(png, 476, 1072, 36, 18, SHOE);
    },
  },
  {
    id: 'neck_shadow',
    name: 'Neck Shadow',
    nameZh: '颈影',
    group: 'body',
    zIndex: 5,
    meshCols: 6,
    meshRows: 4,
    clipBy: 'body_inner',
    pivot: [CX, 390],
    draw(png) {
      fillEllipse(png, CX, 392, 40, 16, BLUSH_SHADOW);
    },
  },
  {
    id: 'skirt_pleated',
    name: 'Skirt',
    nameZh: '裙摆',
    group: 'body',
    zIndex: 6,
    meshCols: 16,
    meshRows: 14,
    pivot: [CX, 660],
    draw(png) {
      const topY = 648;
      const botY = 948;
      fillPolygon(png, [
        [CX - 128, topY - 4],
        [CX + 128, topY - 4],
        [CX + 214, botY + 8],
        [CX - 214, botY + 8],
      ], INK);
      fillPolygon(png, [
        [CX - 116, topY],
        [CX + 116, topY],
        [CX + 198, botY],
        [CX - 198, botY],
      ], SKIRT);
      for (const t of [0.28, 0.5, 0.72]) {
        const xTop = CX - 116 + t * 232;
        const xBot = CX - 198 + t * 396;
        fillCapsule(png, xTop, topY + 16, xBot, botY - 8, 2.4, SKIRT_DARK);
      }
    },
  },
  {
    id: 'jacket_torso',
    name: 'Jacket',
    nameZh: '外套',
    group: 'body',
    zIndex: 7,
    meshCols: 14,
    meshRows: 12,
    pivot: [CX, 500],
    draw(png) {
      fillRoundRect(png, 312, 448, 240, 250, 42, INK);
      fillRoundRect(png, 320, 456, 224, 234, 36, JACKET);
      fillPolygon(png, [
        [CX - 28, 470],
        [CX + 28, 470],
        [CX + 8, 640],
        [CX - 8, 640],
      ], SHIRT);
      fillCapsule(png, CX - 36, 500, CX - 18, 660, 3, JACKET_LINE);
      fillCapsule(png, CX + 36, 500, CX + 18, 660, 3, JACKET_LINE);
    },
  },
  {
    id: 'strap_R',
    name: 'Right Strap',
    nameZh: '右肩带',
    group: 'accessory',
    zIndex: 8,
    meshCols: 4,
    meshRows: 12,
    pivot: [348, 470],
    draw(png) {
      fillCapsule(png, 348, 470, 292, 860, 8, INK);
      fillCapsule(png, 348, 470, 292, 860, 5, STRAP);
    },
  },
  {
    id: 'strap_L',
    name: 'Left Strap',
    nameZh: '左肩带',
    group: 'accessory',
    zIndex: 9,
    meshCols: 4,
    meshRows: 12,
    pivot: [516, 470],
    draw(png) {
      fillCapsule(png, 516, 470, 572, 860, 8, INK);
      fillCapsule(png, 516, 470, 572, 860, 5, STRAP);
    },
  },
  {
    id: 'hip_pouch_ribbon_L',
    name: 'Hip Pouch',
    nameZh: '腰包',
    group: 'accessory',
    zIndex: 10,
    meshCols: 10,
    meshRows: 16,
    pivot: [548, 690],
    draw(png) {
      fillRoundRect(png, 520, 688, 86, 72, 16, INK);
      fillRoundRect(png, 528, 696, 70, 56, 12, POUCH);
      fillEllipse(png, 563, 724, 10, 10, WHITE);
      fillPolygon(png, [
        [548, 752],
        [590, 756],
        [612, 980],
        [560, 988],
      ], RIBBON);
    },
  },
  {
    id: 'cat_ear_R',
    name: 'Right Cat Ear',
    nameZh: '右猫耳',
    group: 'accessory',
    zIndex: 11,
    meshCols: 6,
    meshRows: 6,
    pivot: [292, 168],
    draw(png) {
      fillPolygon(png, [
        [250, 168],
        [334, 150],
        [286, 36],
      ], INK);
      fillPolygon(png, [
        [262, 158],
        [322, 146],
        [288, 58],
      ], HAIR);
      fillPolygon(png, [
        [276, 140],
        [308, 132],
        [290, 78],
      ], LED);
    },
  },
  {
    id: 'cat_ear_L',
    name: 'Left Cat Ear',
    nameZh: '左猫耳',
    group: 'accessory',
    zIndex: 12,
    meshCols: 6,
    meshRows: 6,
    pivot: [572, 168],
    draw(png) {
      fillPolygon(png, [
        [530, 150],
        [614, 168],
        [578, 36],
      ], INK);
      fillPolygon(png, [
        [542, 146],
        [602, 158],
        [576, 58],
      ], HAIR);
      fillPolygon(png, [
        [556, 132],
        [588, 140],
        [574, 78],
      ], LED);
    },
  },
  {
    id: 'ear_R',
    name: 'Right Ear',
    nameZh: '右耳',
    group: 'head',
    zIndex: 13,
    meshCols: 4,
    meshRows: 4,
    pivot: [304, 260],
    draw(png) {
      fillEllipseOutlined(png, 304, 260, 24, 34, SKIN, INK, 3);
    },
  },
  {
    id: 'ear_L',
    name: 'Left Ear',
    nameZh: '左耳',
    group: 'head',
    zIndex: 14,
    meshCols: 4,
    meshRows: 4,
    pivot: [560, 260],
    draw(png) {
      fillEllipseOutlined(png, 560, 260, 24, 34, SKIN, INK, 3);
    },
  },
  {
    id: 'face_base',
    name: 'Face',
    nameZh: '脸',
    group: 'head',
    zIndex: 15,
    meshCols: 14,
    meshRows: 14,
    pivot: [CX, 250],
    draw(png) {
      fillEllipseOutlined(png, CX, 250, 116, 126, SKIN, INK, 4);
    },
  },
  {
    id: 'nose',
    name: 'Nose',
    nameZh: '鼻子',
    group: 'face',
    zIndex: 16,
    meshCols: 2,
    meshRows: 2,
    pivot: [CX, 292],
    draw(png) {
      fillEllipse(png, CX, 292, 7, 5, SKIN_SHADOW);
    },
  },
  {
    id: 'eye_R_sclera',
    name: 'Right Sclera',
    nameZh: '右眼白',
    group: 'face',
    zIndex: 17,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawSclera(png, EYE_R);
    },
  },
  {
    id: 'eye_L_sclera',
    name: 'Left Sclera',
    nameZh: '左眼白',
    group: 'face',
    zIndex: 18,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawSclera(png, EYE_L);
    },
  },
  {
    id: 'eye_R_iris',
    name: 'Right Iris',
    nameZh: '右眼虹膜',
    group: 'face',
    zIndex: 19,
    meshCols: 6,
    meshRows: 6,
    clipBy: 'eye_R_sclera',
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawIris(png, EYE_R);
    },
  },
  {
    id: 'eye_L_iris',
    name: 'Left Iris',
    nameZh: '左眼虹膜',
    group: 'face',
    zIndex: 20,
    meshCols: 6,
    meshRows: 6,
    clipBy: 'eye_L_sclera',
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawIris(png, EYE_L);
    },
  },
  {
    id: 'eye_R_highlight_sub',
    name: 'Right Highlight Sub',
    nameZh: '右眼副高光',
    group: 'face',
    zIndex: 21,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_R_sclera',
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawHighlight(png, EYE_R, false);
    },
  },
  {
    id: 'eye_L_highlight_sub',
    name: 'Left Highlight Sub',
    nameZh: '左眼副高光',
    group: 'face',
    zIndex: 22,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_L_sclera',
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawHighlight(png, EYE_L, false);
    },
  },
  {
    id: 'eye_R_highlight_main',
    name: 'Right Highlight',
    nameZh: '右眼高光',
    group: 'face',
    zIndex: 23,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_R_sclera',
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawHighlight(png, EYE_R, true);
    },
  },
  {
    id: 'eye_L_highlight_main',
    name: 'Left Highlight',
    nameZh: '左眼高光',
    group: 'face',
    zIndex: 24,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_L_sclera',
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawHighlight(png, EYE_L, true);
    },
  },
  {
    id: 'eye_R_starry',
    name: 'Right Starry Eye',
    nameZh: '右眼星芒',
    group: 'face',
    zIndex: 25,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_R_sclera',
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      fillStar(png, EYE_R.x, EYE_R.y, 16, 7, STAR);
    },
  },
  {
    id: 'eye_L_starry',
    name: 'Left Starry Eye',
    nameZh: '左眼星芒',
    group: 'face',
    zIndex: 26,
    meshCols: 4,
    meshRows: 4,
    clipBy: 'eye_L_sclera',
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      fillStar(png, EYE_L.x, EYE_L.y, 16, 7, STAR);
    },
  },
  {
    id: 'eye_R_lashes_lower',
    name: 'Right Lower Lashes',
    nameZh: '右下睫毛',
    group: 'face',
    zIndex: 27,
    meshCols: 6,
    meshRows: 2,
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawLash(png, EYE_R, false);
    },
  },
  {
    id: 'eye_L_lashes_lower',
    name: 'Left Lower Lashes',
    nameZh: '左下睫毛',
    group: 'face',
    zIndex: 28,
    meshCols: 6,
    meshRows: 2,
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawLash(png, EYE_L, false);
    },
  },
  {
    id: 'eye_R_lashes_upper',
    name: 'Right Upper Lashes',
    nameZh: '右上睫毛',
    group: 'face',
    zIndex: 29,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawLash(png, EYE_R, true);
    },
  },
  {
    id: 'eye_L_lashes_upper',
    name: 'Left Upper Lashes',
    nameZh: '左上睫毛',
    group: 'face',
    zIndex: 30,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawLash(png, EYE_L, true);
    },
  },
  {
    id: 'eye_R_crease',
    name: 'Right Crease',
    nameZh: '右眼双眼皮',
    group: 'face',
    zIndex: 31,
    meshCols: 6,
    meshRows: 2,
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawCrease(png, EYE_R);
    },
  },
  {
    id: 'eye_L_crease',
    name: 'Left Crease',
    nameZh: '左眼双眼皮',
    group: 'face',
    zIndex: 32,
    meshCols: 6,
    meshRows: 2,
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawCrease(png, EYE_L);
    },
  },
  {
    id: 'eye_R_closed',
    name: 'Right Closed Eye',
    nameZh: '右眼闭合',
    group: 'face',
    zIndex: 33,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_R.x, EYE_R.y],
    draw(png) {
      drawClosed(png, EYE_R);
    },
  },
  {
    id: 'eye_L_closed',
    name: 'Left Closed Eye',
    nameZh: '左眼闭合',
    group: 'face',
    zIndex: 34,
    meshCols: 8,
    meshRows: 4,
    pivot: [EYE_L.x, EYE_L.y],
    draw(png) {
      drawClosed(png, EYE_L);
    },
  },
  {
    id: 'mouth_cavity',
    name: 'Mouth Cavity',
    nameZh: '口腔',
    group: 'face',
    zIndex: 35,
    meshCols: 8,
    meshRows: 6,
    pivot: [MOUTH.x, MOUTH.y],
    draw(png) {
      fillEllipse(png, MOUTH.x, MOUTH.y, 30, 20, CAVITY);
    },
  },
  {
    id: 'mouth_tongue',
    name: 'Tongue',
    nameZh: '舌头',
    group: 'face',
    zIndex: 36,
    meshCols: 6,
    meshRows: 4,
    clipBy: 'mouth_cavity',
    pivot: [MOUTH.x, MOUTH.y + 6],
    draw(png) {
      fillEllipse(png, MOUTH.x, MOUTH.y + 6, 16, 9, TONGUE);
    },
  },
  {
    id: 'mouth_teeth',
    name: 'Teeth',
    nameZh: '牙齿',
    group: 'face',
    zIndex: 37,
    meshCols: 6,
    meshRows: 2,
    clipBy: 'mouth_cavity',
    pivot: [MOUTH.x, MOUTH.y - 6],
    draw(png) {
      fillRoundRect(png, MOUTH.x - 20, MOUTH.y - 14, 40, 12, 4, WHITE);
    },
  },
  {
    id: 'mouth_lip_open',
    name: 'Open Lips',
    nameZh: '张嘴嘴唇',
    group: 'face',
    zIndex: 38,
    meshCols: 8,
    meshRows: 6,
    pivot: [MOUTH.x, MOUTH.y],
    draw(png) {
      strokePolyline(png, arcPoints(MOUTH.x, MOUTH.y, 32, 22, 0, Math.PI * 2, 28), 3.4, LIP);
    },
  },
  {
    id: 'mouth_pout',
    name: 'Pout',
    nameZh: '嘟嘴',
    group: 'face',
    zIndex: 39,
    meshCols: 8,
    meshRows: 4,
    pivot: [MOUTH.x, MOUTH.y],
    draw(png) {
      fillEllipseOutlined(png, MOUTH.x, MOUTH.y, 16, 14, [214, 120, 128, 255], LIP, 3);
    },
  },
  {
    id: 'mouth_closed',
    name: 'Closed Mouth',
    nameZh: '闭口',
    group: 'face',
    zIndex: 40,
    meshCols: 8,
    meshRows: 4,
    pivot: [MOUTH.x, MOUTH.y],
    draw(png) {
      strokePolyline(png, arcPoints(MOUTH.x, MOUTH.y - 8, 26, 12, 0.15, Math.PI - 0.15, 16), 3.1, LIP);
    },
  },
  {
    id: 'brow_R',
    name: 'Right Brow',
    nameZh: '右眉',
    group: 'face',
    zIndex: 41,
    meshCols: 8,
    meshRows: 2,
    pivot: [EYE_R.x, EYE_R.y - 36],
    draw(png) {
      drawBrow(png, EYE_R);
    },
  },
  {
    id: 'brow_L',
    name: 'Left Brow',
    nameZh: '左眉',
    group: 'face',
    zIndex: 42,
    meshCols: 8,
    meshRows: 2,
    pivot: [EYE_L.x, EYE_L.y - 36],
    draw(png) {
      drawBrow(png, EYE_L);
    },
  },
  {
    id: 'hair_side_R',
    name: 'Right Side Hair',
    nameZh: '右侧发',
    group: 'hair',
    zIndex: 43,
    meshCols: 10,
    meshRows: 14,
    pivot: [250, 155],
    draw(png) {
      fillPolygon(png, [
        [168, 148],
        [300, 166],
        [276, 540],
        [156, 518],
        [140, 250],
      ], INK);
      fillPolygon(png, [
        [182, 160],
        [286, 174],
        [264, 526],
        [172, 504],
        [156, 256],
      ], HAIR);
    },
  },
  {
    id: 'hair_side_L',
    name: 'Left Side Hair',
    nameZh: '左侧发',
    group: 'hair',
    zIndex: 44,
    meshCols: 10,
    meshRows: 14,
    pivot: [614, 155],
    draw(png) {
      fillPolygon(png, [
        [564, 166],
        [696, 148],
        [724, 250],
        [708, 518],
        [588, 540],
      ], INK);
      fillPolygon(png, [
        [578, 174],
        [682, 160],
        [708, 256],
        [692, 504],
        [600, 526],
      ], HAIR);
    },
  },
  {
    id: 'hair_bangs',
    name: 'Bangs',
    nameZh: '刘海',
    group: 'hair',
    zIndex: 45,
    meshCols: 14,
    meshRows: 12,
    pivot: [CX, 140],
    draw(png) {
      fillEllipse(png, CX, 156, 128, 64, HAIR_DARK);
      fillEllipse(png, CX, 150, 120, 56, HAIR);
      fillPolygon(png, [
        [348, 168],
        [400, 160],
        [408, 208],
        [364, 214],
      ], HAIR);
      fillPolygon(png, [
        [404, 154],
        [460, 150],
        [446, 216],
        [416, 198],
      ], HAIR);
      fillPolygon(png, [
        [464, 160],
        [516, 168],
        [496, 214],
        [452, 208],
      ], HAIR);
    },
  },
  {
    id: 'ahoge',
    name: 'Ahoge',
    nameZh: '呆毛',
    group: 'hair',
    zIndex: 46,
    meshCols: 6,
    meshRows: 6,
    pivot: [CX, 150],
    draw(png) {
      strokePolyline(
        png,
        [
          [CX, 156],
          [458, 96],
          [438, 48],
          [412, 28],
        ],
        8,
        HAIR_DARK
      );
      strokePolyline(
        png,
        [
          [CX, 156],
          [456, 100],
          [438, 52],
          [416, 34],
        ],
        5,
        HAIR
      );
    },
  },
];

if (SPECS.length !== 47) {
  throw new Error(`expected 47 parts, got ${SPECS.length}`);
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const partsDir = path.join(root, 'public', 'model', 'parts');
fs.mkdirSync(partsDir, { recursive: true });

const manifestParts = [];
const cropped = [];

for (const spec of SPECS) {
  const layer = blank();
  spec.draw(layer);
  const cut = crop(layer);
  const file = `${spec.id}.png`;
  fs.writeFileSync(path.join(partsDir, file), PNG.sync.write(cut.png));
  const part = {
    id: spec.id,
    name: spec.name,
    nameZh: spec.nameZh,
    group: spec.group,
    zIndex: spec.zIndex,
    pivot: [spec.pivot[0] / W, spec.pivot[1] / H],
    meshCols: spec.meshCols,
    meshRows: spec.meshRows,
    src: `./model/parts/${file}`,
    bounds: cut.bounds,
    visible: true,
    opacity: 1,
  };
  if (spec.clipBy) part.clipBy = spec.clipBy;
  manifestParts.push(part);
  cropped.push({ z: spec.zIndex, png: cut.png, bounds: cut.bounds, id: spec.id });
  console.log(`${spec.id} ${cut.bounds.w}x${cut.bounds.h} @ ${cut.bounds.x},${cut.bounds.y}`);
}

manifestParts.sort((a, b) => a.zIndex - b.zIndex);

const rig = {
  modelName: '圆圆 Yuan · original placeholder',
  version: '1.0.0-placeholder',
  canvasWidth: W,
  canvasHeight: H,
  headPivot: [CX / W, HEAD_JOINT_Y / H],
  neckPivot: [CX / W, NECK_JOINT_Y / H],
  eyeLCenter: [EYE_L.x / W, EYE_L.y / H],
  eyeRCenter: [EYE_R.x / W, EYE_R.y / H],
  mouthCenter: [MOUTH.x / W, MOUTH.y / H],
  parts: manifestParts,
};

fs.writeFileSync(path.join(root, 'public', 'model', 'rig.json'), JSON.stringify(rig, null, 2));

cropped.sort((a, b) => a.z - b.z);
const hiddenAtRest = new Set([
  'eye_L_starry',
  'eye_R_starry',
  'eye_L_closed',
  'eye_R_closed',
  'mouth_cavity',
  'mouth_tongue',
  'mouth_teeth',
  'mouth_lip_open',
  'mouth_pout',
]);

function paintPreview(skip) {
  const preview = new PNG({ width: W, height: H });
  for (let i = 0; i < preview.data.length; i += 4) {
    preview.data[i] = 236;
    preview.data[i + 1] = 240;
    preview.data[i + 2] = 244;
    preview.data[i + 3] = 255;
  }
  for (const part of cropped) {
    if (skip.has(part.id)) continue;
    blit(preview, part.png, part.bounds.x, part.bounds.y);
  }
  return preview;
}

fs.writeFileSync('/tmp/yuan-composite.png', PNG.sync.write(paintPreview(new Set())));
fs.writeFileSync('/tmp/yuan-rest.png', PNG.sync.write(paintPreview(hiddenAtRest)));
console.log(`wrote ${manifestParts.length} parts`);
