import type { SceneName } from "./shaders";

// Each formation gives every pixel a home: four floats whose meaning the shader knows.

export interface FieldData {
  fires: Int16Array; // lon * 100, lat * 100, year
  auCount: number;
  naCount: number;
  world: Uint8Array;
  australia: Uint8Array;
}

export async function loadFieldData(): Promise<FieldData> {
  const res = await fetch("/field.bin");
  if (!res.ok) throw new Error(`field.bin: ${res.status}`);
  const buf = await res.arrayBuffer();
  const [auCount, naCount, worldBytes] = new Uint32Array(buf, 0, 3);
  const firesLen = (auCount + naCount) * 3;
  const maskAt = 12 + firesLen * 2;
  return {
    auCount,
    naCount,
    fires: new Int16Array(buf, 12, firesLen),
    world: new Uint8Array(buf, maskAt, worldBytes),
    australia: new Uint8Array(buf, maskAt + worldBytes),
  };
}

// Rows are packed back to back, not padded to whole bytes.
const bit = (mask: Uint8Array, width: number, x: number, y: number) => {
  const i = y * width + x;
  return (mask[i >> 3] >> (7 - (i & 7))) & 1;
};

export const isAustralia = (d: FieldData, lon: number, lat: number) => {
  const x = Math.floor((lon - 112) * 10);
  const y = Math.floor((-10 - lat) * 10);
  return x >= 0 && x < 420 && y >= 0 && y < 350 && bit(d.australia, 420, x, y) === 1;
};

const isLand = (d: FieldData, lon: number, lat: number) =>
  bit(d.world, 720, Math.min(719, Math.floor((lon + 180) * 2)), Math.min(359, Math.floor((90 - lat) * 2))) === 1;

// Small seeded generator, so the field is the same on every visit.
export function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Draw = (c: CanvasRenderingContext2D) => void;
type Put = (i: number, x: number, y: number, z: number, w: number) => void;
const TAU = Math.PI * 2;
const SIZE = 220;

/** Lit pixels of a small drawing. Red pixels come back flagged as accent. */
function trace(draw: Draw): [number, number, number][] {
  const el = document.createElement("canvas");
  el.width = el.height = SIZE;
  const c = el.getContext("2d", { willReadFrequently: true })!;
  c.lineJoin = "miter";
  draw(c);
  const px = c.getImageData(0, 0, SIZE, SIZE).data;
  const out: [number, number, number][] = [];
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const o = (y * SIZE + x) * 4;
      if (px[o + 3] > 128) out.push([(x / SIZE) * 2 - 1, 1 - (y / SIZE) * 2, px[o] > 128 ? 1 : 0]);
    }
  return out;
}

/** Text drawn as large as fits, centred on the sheet. */
const words = (text: string, font: string, w: number, h: number): Draw => (c) => {
  c.font = `${SIZE * 0.92}px ${font}`;
  const m = c.measureText(text);
  const wide = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const k = Math.min((SIZE * w) / wide, (SIZE * h) / tall);
  c.save();
  c.translate(SIZE / 2, SIZE / 2);
  c.scale(k, k);
  c.fillText(text, m.actualBoundingBoxLeft - wide / 2, m.actualBoundingBoxAscent - tall / 2);
  c.restore();
};

/** A framed initial, the way a manuscript opens a chapter. */
const initial = (letter: string, font: string): Draw => (c) => {
  box(c, 0, 0, SIZE, SIZE, true);
  c.clearRect(9, 9, SIZE - 18, SIZE - 18);
  c.lineWidth = 4;
  c.strokeStyle = RED;
  c.strokeRect(18, 18, SIZE - 36, SIZE - 36);
  c.fillStyle = "#000";
  words(letter, font, 0.7, 0.7)(c);
};

export function build(name: SceneName, n: number, order: Uint32Array, d: FieldData | null, font: string): Float32Array {
  const out = new Float32Array(n * 4);
  const r = rng(name.length * 977 + name.charCodeAt(0));
  const put: Put = (i, x, y, z, w) => {
    const o = order[i] * 4;
    out[o] = x; out[o + 1] = y; out[o + 2] = z; out[o + 3] = w;
  };

  if (name === "night" || name === "morning") {
    const sun = Math.floor(n * (n < 50000 ? 0.36 : 0.17)), star = Math.floor(n * 0.03), path = Math.floor(n * 0.03);
    for (let i = 0; i < n; i++) {
      if (i < sun) {
        // Sunflower spacing fills the disc without clumps
        const body = sun * 0.8, a = i * 2.39996323;
        const rad = i < body ? Math.sqrt(i / body) : 1 + r() * r() * 0.55;
        put(i, Math.cos(a) * rad, Math.sin(a) * rad, 0, 1);
      } else if (i < sun + star) put(i, r(), r(), r(), 2);
      else if (i < sun + star + path) put(i, r() * 2 - 1, 0, r(), 3);
      else put(i, ((i * 0.7548776662) % 1) * 2 - 1, 0, Math.pow((i * 0.569840291) % 1, 0.8), 0);
    }
  } else if (name === "answer") {
    const pts = trace(words("42", font, 0.96, 0.86));
    for (let i = 0; i < n; i++) {
      if (i < n * 0.6) {
        const p = pts[(i * 7919) % pts.length];
        put(i, p[0], p[1], r() < 0.6 ? 0.13 : r() * 0.26 - 0.13, 0);
      } else put(i, r() * 2 - 1, 0, r(), 1);
    }
  } else if (name === "bridge") {
    const lower = (x: number) => 0.05 + 0.66 * (1 - x * x);
    const upper = (x: number) => 0.33 + 0.5 * (1 - x * x) + 0.05 * Math.pow(Math.abs(x), 6);
    const deck = 0.2;
    const side = () => (r() < 0.5 ? 0.13 : -0.13);
    const panels = 28;
    const piece = (): [number, number, number] => {
      const k = r(), x = r() * 2 - 1, j = (r() - 0.5) * 0.018;
      if (k < 0.15) return [x, lower(x) + j, side()];
      if (k < 0.3) return [x, upper(x) + j, side()];
      if (k < 0.52) {
        const p = Math.floor(r() * panels), t = r();
        const a = (p / panels) * 2 - 1, b = ((p + 1) / panels) * 2 - 1;
        if (r() < 0.45) return [a, lower(a) + (upper(a) - lower(a)) * t, side()];
        const [f, g] = p < panels / 2 ? [upper, lower] : [lower, upper];
        return [a + (b - a) * t, f(a) + (g(b) - f(a)) * t, side()];
      }
      if (k < 0.62) {
        const a = (Math.floor(r() * panels) / panels) * 2 - 1;
        const y = lower(a);
        return y > deck ? [a, deck + (y - deck) * r(), side()] : [x, deck, side()];
      }
      if (k < 0.78) return [(r() * 2 - 1) * 1.5, deck + (r() - 0.5) * 0.035, r() * 0.26 - 0.13];
      if (k < 0.82) {
        const s = r() < 0.5 ? -1 : 1;
        return [s * (1.25 + Math.floor(r() * 2) * 0.17), deck * r(), side()];
      }
      const s = r() < 0.5 ? -1 : 1, f = side(), y = r();
      const wide = 0.075 * (1 - y * 0.18);
      const face = r();
      return [s * 1.08 + (face < 0.6 ? (r() * 2 - 1) * wide : (r() < 0.5 ? -1 : 1) * wide), y * 0.52, f + (r() - 0.5) * 0.07];
    };
    for (let i = 0; i < n; i++) {
      if (i < n * 0.008) put(i, r(), deck + 0.03, r() < 0.5 ? 0.06 : -0.06, 2);
      else {
        const p = piece();
        put(i, p[0], p[1], p[2], i < n * 0.68 ? 0 : 1);
      }
    }
  } else if (name === "earth" || name === "australia") {
    const total = d ? d.auCount + d.naCount : 0;
    for (let i = 0; i < n; i++) {
      const isAu = d && i < d.auCount;
      if (d && i < total && (name === "earth" || isAu)) {
        put(i, d.fires[i * 3] / 100, d.fires[i * 3 + 1] / 100, d.fires[i * 3 + 2], 1);
      } else if (name === "australia") {
        let lon = 0, lat = 0, t = 0;
        do { lon = 112.5 + r() * 42; lat = -10 - r() * 34.5; } while (d && !isAustralia(d, lon, lat) && ++t < 60);
        put(i, lon, lat, 0, 0);
      } else if (r() < 0.02) put(i, r() * 2 - 1, r() * 2 - 1, 0, 3);
      else {
        let lon = r() * 360 - 180, lat = (Math.asin(r() * 2 - 1) * 180) / Math.PI;
        const wantLand = r() < 0.72;
        for (let t = 0; d && wantLand && !isLand(d, lon, lat) && t < 30; t++) {
          lon = r() * 360 - 180; lat = (Math.asin(r() * 2 - 1) * 180) / Math.PI;
        }
        put(i, lon, lat, 0, d && isLand(d, lon, lat) ? 0 : 2);
      }
    }
  } else if (name === "card") {
    for (let i = 0; i < n; i++) {
      const k = i / n, s = r() < 0.5 ? -1 : 1;
      if (k < 0.13) put(i, r(), r() * 2 - 1, r(), 2);
      else if (k < 0.52) {
        const rad = r() < 0.2 ? 0.355 + r() * 0.03 : Math.sqrt(r()) * 0.36;
        put(i, rad, r() * TAU, s, 1);
      } else if (k < 0.72) {
        // Front plate, with holes left for the fans
        let x = 0, y = 0;
        do { x = r() * 2 - 1; y = (r() * 2 - 1) * 0.45; } while (Math.hypot(Math.abs(x) - 0.52, y) < 0.39);
        put(i, x, y, 0.16, 0);
      } else if (k < 0.86) {
        const z = r() * 0.32 - 0.16;
        if (r() < 0.68) put(i, r() * 2 - 1, s * 0.45, z, 0);
        else put(i, s, (r() * 2 - 1) * 0.45, z, 0);
      } else {
        const z = r() < 0.5 ? 0.16 : -0.16;
        if (r() < 0.68) put(i, r() * 2 - 1, s * 0.45, z, 0);
        else put(i, s, (r() * 2 - 1) * 0.45, z, 0);
      }
    }
  } else if (name === "flask") {
    const radius = (y: number) =>
      y > 0.84 ? 0.215 : y > 0.36 ? 0.165 : y > -0.74 ? 0.165 + ((0.36 - y) / 1.1) * 0.555 : 0.72 - Math.pow((-0.74 - y) / 0.1, 2) * 0.06;
    for (let i = 0; i < n; i++) {
      const k = i / n, a = r() * TAU;
      if (k < 0.55) {
        const y = k < 0.05 ? 0.84 + r() * 0.05 : k < 0.11 ? -0.84 : r() * 1.73 - 0.84;
        const R = k >= 0.05 && k < 0.11 ? Math.sqrt(r()) * 0.66 : radius(y);
        put(i, Math.cos(a) * R, y, Math.sin(a) * R, 0);
      } else if (k < 0.99) {
        const y = -0.82 + r() * 0.7, R = radius(y) * 0.93 * Math.sqrt(r());
        put(i, Math.cos(a) * R, y, Math.sin(a) * R, 1);
      } else put(i, r(), r(), r(), 2);
    }
  } else {
    for (let i = 0; i < n; i++) put(i, r(), r(), r(), 0);
  }
  return out;
}

const RED = "#f00";
const box = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, red = false) => {
  c.fillStyle = red ? RED : "#000";
  c.fillRect(x, y, w, h);
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, rad: number, red = false) => {
  c.fillStyle = red ? RED : "#000";
  c.beginPath(); c.arc(x, y, rad, 0, TAU); c.fill();
};
const poly = (c: CanvasRenderingContext2D, pts: number[][], red = false) => {
  c.fillStyle = red ? RED : "#000";
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
};
const line = (c: CanvasRenderingContext2D, pts: number[][], w: number, red = false) => {
  c.strokeStyle = red ? RED : "#000"; c.lineWidth = w;
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
};

/** One drawing per project, on a 220 x 220 sheet. */
export const GLYPHS: Record<string, Draw> = {
  afterstrike: (c) => poly(c, [[128, 6], [52, 122], [100, 122], [78, 214], [172, 88], [120, 88], [152, 6]], true),
  // A call held at the gate
  abeyance: (c) => {
    dot(c, 110, 110, 100); c.globalCompositeOperation = "destination-out"; dot(c, 110, 110, 80); c.globalCompositeOperation = "source-over";
    box(c, 76, 66, 24, 88, true); box(c, 120, 66, 24, 88, true);
  },
  // Two people talking
  cue: (c) => {
    box(c, 10, 28, 140, 78); poly(c, [[28, 104], [28, 134], [62, 104]]);
    box(c, 76, 122, 134, 66, true); poly(c, [[192, 186], [192, 212], [160, 186]], true);
    c.clearRect(34, 58, 16, 16); c.clearRect(72, 58, 16, 16); c.clearRect(110, 58, 16, 16);
  },
  // A branch merging into main
  "aws-nx-plugin": (c) => {
    line(c, [[66, 20], [66, 200]], 16); line(c, [[160, 50], [160, 96], [66, 156]], 16, true);
    dot(c, 66, 30, 24); dot(c, 66, 190, 24); dot(c, 160, 46, 24, true);
  },
  "home-lab": (c) => {
    [18, 84, 150].forEach((y, i) => {
      box(c, 14, y, 192, 52); c.clearRect(26, y + 12, 104, 28);
      for (let x = 34; x < 124; x += 18) box(c, x, y + 16, 8, 20);
      dot(c, 156, y + 26, 8, true); if (i !== 1) dot(c, 182, y + 26, 8, true);
    });
  },
  "drone-detection": (c) => {
    line(c, [[48, 58], [172, 162]], 14); line(c, [[172, 58], [48, 162]], 14); box(c, 80, 84, 60, 52);
    for (const [x, y] of [[48, 58], [172, 58], [48, 162], [172, 162]]) {
      c.strokeStyle = "#000"; c.lineWidth = 9; c.beginPath(); c.arc(x, y, 34, 0, TAU); c.stroke();
    }
    const m = 5, L = 34;
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [215, m, -1, 1], [m, 215, 1, -1], [215, 215, -1, -1]])
      line(c, [[x + sx * L, y], [x, y], [x, y + sy * L]], 10, true);
  },
  "capstone-advisor": (c) => {
    poly(c, [[110, 34], [216, 84], [110, 134], [4, 84]]);
    poly(c, [[54, 118], [110, 146], [166, 118], [166, 160], [110, 188], [54, 160]]);
    line(c, [[192, 92], [192, 168]], 9, true); box(c, 180, 162, 24, 32, true);
  },
  "loan-default-prediction": (c) => {
    line(c, [[18, 10], [18, 202], [212, 202]], 12);
    line(c, [[24, 196], [36, 118], [62, 74], [104, 46], [156, 28], [210, 20]], 15, true);
    for (let t = 0; t < 9; t++) box(c, 34 + t * 20, 182 - t * 18, 9, 9);
  },
};

/** `slug` is a drawing from GLYPHS, or "letter:X" for a framed initial. */
export function buildGlyph(slug: string, n: number, order: Uint32Array, font: string): Float32Array {
  const pts = trace(slug.startsWith("letter:") ? initial(slug.slice(7), font) : (GLYPHS[slug] ?? GLYPHS.afterstrike));
  const out = new Float32Array(n * 4);
  const r = rng(slug.length * 131);
  for (let i = 0; i < n; i++) {
    const p = pts[(i * 7919) % pts.length], o = order[i] * 4;
    out[o] = p[0] * 0.9; out[o + 1] = p[1] * 0.9; out[o + 2] = r() < 0.6 ? 0.08 : r() * 0.16 - 0.08; out[o + 3] = p[2];
  }
  return out;
}
