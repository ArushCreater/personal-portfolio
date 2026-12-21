"use client";

import { useEffect, useRef } from "react";

export type VisualScene =
  | "hero-viam"
  | "globe-currents"
  | "neural-wave"
  | "australia-hd"
  | "tensor-torus"
  | "orbital-dome"
  | "footer-aurora";

interface PixelVisualProps {
  scene: VisualScene;
  className?: string;
  label?: string;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

// High-resolution Australia mainland coastline polygon (normalized 0..1 lon/lat box)
const AU_MAINLAND: [number, number][] = [
  [0.105, 0.44], [0.115, 0.38], [0.135, 0.33], [0.16, 0.29], [0.20, 0.255],
  [0.24, 0.23], [0.275, 0.22], [0.30, 0.195], [0.32, 0.165], [0.35, 0.145],
  [0.375, 0.155], [0.39, 0.125], [0.415, 0.115], [0.44, 0.13], [0.46, 0.145],
  [0.48, 0.19], [0.505, 0.22], [0.535, 0.23], [0.56, 0.21], [0.575, 0.155],
  [0.59, 0.095], [0.605, 0.075], [0.625, 0.10], [0.645, 0.145], [0.675, 0.19],
  [0.705, 0.225], [0.735, 0.26], [0.765, 0.295], [0.79, 0.335], [0.818, 0.375],
  [0.842, 0.42], [0.858, 0.465], [0.86, 0.51], [0.848, 0.555], [0.828, 0.60],
  [0.805, 0.645], [0.778, 0.69], [0.752, 0.72], [0.72, 0.735], [0.688, 0.742],
  [0.655, 0.738], [0.625, 0.715], [0.595, 0.685], [0.572, 0.645], [0.548, 0.618],
  [0.525, 0.598], [0.49, 0.585], [0.45, 0.582], [0.41, 0.592], [0.365, 0.605],
  [0.32, 0.625], [0.275, 0.645], [0.228, 0.665], [0.185, 0.672], [0.155, 0.66],
  [0.142, 0.625], [0.135, 0.58], [0.122, 0.53], [0.11, 0.485],
];

const AU_TASMANIA: [number, number][] = [
  [0.668, 0.785], [0.705, 0.782], [0.738, 0.795], [0.735, 0.835],
  [0.718, 0.872], [0.692, 0.878], [0.675, 0.85], [0.662, 0.815],
];

const FIRE_CLUSTERS = [
  { x: 0.785, y: 0.565, r: 0.088, w: 1.0 },  // NSW Blue Mountains / Coast
  { x: 0.742, y: 0.635, r: 0.068, w: 0.92 }, // NSW South / High Country
  { x: 0.695, y: 0.705, r: 0.072, w: 0.94 }, // VIC Alps
  { x: 0.698, y: 0.825, r: 0.048, w: 0.9 },  // TAS
  { x: 0.195, y: 0.605, r: 0.085, w: 0.96 }, // SW WA
  { x: 0.235, y: 0.515, r: 0.065, w: 0.78 }, // Mid-west WA
  { x: 0.34, y: 0.235, r: 0.065, w: 0.82 },  // Kimberley
  { x: 0.48, y: 0.195, r: 0.05, w: 0.62 },   // Top End
  { x: 0.76, y: 0.365, r: 0.058, w: 0.68 },  // Central QLD
  { x: 0.62, y: 0.665, r: 0.045, w: 0.65 },  // SA
];

function pointInPoly(px: number, py: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const nx00 = n000 + (n100 - n000) * ux;
  const nx10 = n010 + (n110 - n010) * ux;
  const nx01 = n001 + (n101 - n001) * ux;
  const nx11 = n011 + (n111 - n011) * ux;
  const nxy0 = nx00 + (nx10 - nx00) * uy;
  const nxy1 = nx01 + (nx11 - nx01) * uy;
  return nxy0 + (nxy1 - nxy0) * uz;
}

function fbm3(x: number, y: number, z: number): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 4; i += 1) {
    sum += amp * noise3(x * freq, y * freq, z * freq);
    freq *= 2.08;
    amp *= 0.5;
  }
  return sum;
}

function clamp(v: number, lo = 0, hi = 1): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function ramp(t: number): [number, number, number] {
  // Deep void -> violet -> magenta -> ember -> amber -> warm white-gold
  const k = clamp(t);
  if (k < 0.22) {
    const u = k / 0.22;
    return [14 + u * 52, 11 + u * 28, 38 + u * 96];
  }
  if (k < 0.45) {
    const u = (k - 0.22) / 0.23;
    return [66 + u * 124, 39 + u * 18, 134 - u * 4];
  }
  if (k < 0.68) {
    const u = (k - 0.45) / 0.23;
    return [190 + u * 62, 57 + u * 55, 130 - u * 84];
  }
  if (k < 0.88) {
    const u = (k - 0.68) / 0.2;
    return [252 + u * 3, 112 + u * 92, 46 + u * 78];
  }
  const u = (k - 0.88) / 0.12;
  return [255, 204 + u * 44, 124 + u * 96];
}

export default function PixelVisual({
  scene,
  className = "",
  label,
}: PixelVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const PITCH = 3; // 2x2 glowing dot + 1px dark seam = aerospace halftone density
    let cols = 0;
    let rows = 0;
    let pxW = 0;
    let pxH = 0;
    let img: ImageData | null = null;
    let rafId = 0;
    let visible = true;

    let lastWidth = 0;
    let isMobile = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      lastWidth = rect.width;
      isMobile = rect.width < 640;
      const maxW = isMobile ? 480 : scene === "hero-viam" ? 1200 : 960;
      const targetW = Math.min(maxW, Math.max(240, Math.round(rect.width)));
      const aspect = rect.width > 0 ? rect.height / rect.width : 0.6;
      const targetH = Math.max(150, Math.round(targetW * aspect));
      cols = Math.max(96, Math.floor(targetW / PITCH));
      rows = Math.max(60, Math.floor(targetH / PITCH));
      pxW = cols * PITCH;
      pxH = rows * PITCH;
      canvas.width = pxW;
      canvas.height = pxH;
      img = ctx.createImageData(pxW, pxH);
    };

    const setDot = (
      data: Uint8ClampedArray,
      cx: number,
      cy: number,
      r: number,
      g: number,
      b: number
    ) => {
      if (cx < 0 || cx >= cols || cy < 0 || cy >= rows) return;
      const rr = clamp(r, 0, 255) | 0;
      const gg = clamp(g, 0, 255) | 0;
      const bb = clamp(b, 0, 255) | 0;
      const baseX = cx * PITCH;
      const baseY = cy * PITCH;
      for (let dy = 0; dy < 2; dy += 1) {
        let rowOff = ((baseY + dy) * pxW + baseX) * 4;
        for (let dx = 0; dx < 2; dx += 1) {
          data[rowOff] = rr;
          data[rowOff + 1] = gg;
          data[rowOff + 2] = bb;
          data[rowOff + 3] = 255;
          rowOff += 4;
        }
      }
    };

    const fillBg = (data: Uint8ClampedArray, r = 6, g = 5, b = 13) => {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
        data[i + 3] = 255;
      }
    };

    const stars = Array.from({ length: 150 }, (_, i) => ({
      x: hash2(i * 1.71, 2.31),
      y: hash2(i * 3.17, 5.19) * 0.62,
      p: hash2(i * 6.07, 1.13) * Math.PI * 2,
      hi: hash2(i * 4.33, 8.21) > 0.72,
    }));

    const draw = (t: number) => {
      if (!img) return;
      const data = img.data;
      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;

      fillBg(data, 6, 5, 13);

      if (scene === "hero-viam") {
        // Serene, iconic 4-layer backlit halftone mountain landscape + calm rising sun
        const aspect = cols / rows;
        const isPortrait = aspect < 0.95;
        const freqScale = isPortrait ? 0.52 : 1.0;
        const sunAnchorX = isPortrait ? 0.5 : 0.57;
        const sunX = sunAnchorX + ptr.x * (isPortrait ? 0.015 : 0.025);
        const sunY = (isPortrait ? 0.70 : 0.61) + ptr.y * 0.012;
        const sunR = isPortrait ? 0.068 : 0.088;
        const shimmer = Math.sin(t * 0.18) * 0.012;

        // Layer 0 (furthest) -> Layer 3 (nearest foreground)
        const baseShift = isPortrait ? 0.08 : 0;
        const ampScale = isPortrait ? 0.72 : 1.0;
        const layers = [
          { baseY: 0.62 + baseShift, amp: 0.085 * ampScale, freq: 1.0 * freqScale, phase: 0.6, para: 0.015, valley: 0.085 * ampScale },
          { baseY: 0.69 + baseShift, amp: 0.095 * ampScale, freq: 1.35 * freqScale, phase: 2.1, para: 0.03, valley: 0.105 * ampScale },
          { baseY: 0.76 + baseShift, amp: 0.09 * ampScale, freq: 1.75 * freqScale, phase: 4.0, para: 0.05, valley: 0.11 * ampScale },
          { baseY: 0.84 + baseShift * 0.75, amp: 0.075 * ampScale, freq: 2.1 * freqScale, phase: 1.3, para: 0.075, valley: 0.085 * ampScale },
        ];

        const ridgeY = (layerIdx: number, nx: number): number => {
          const l = layers[layerIdx];
          const x = nx + ptr.x * l.para;
          // Smooth organic ridge harmonics with subtle sharp crests
          const r1 = 1 - Math.abs(Math.sin(x * Math.PI * (2.2 * l.freq) + l.phase));
          const r2 = 1 - Math.abs(Math.sin(x * Math.PI * (4.7 * l.freq) + l.phase * 1.9));
          const r3 = Math.sin(x * Math.PI * (9.2 * l.freq) + l.phase * 0.7) * 0.5 + 0.5;
          const peaks = (r1 * 0.58 + r2 * 0.28 + r3 * 0.14) * l.amp;
          // Natural valley saddle around sunAnchorX so the sun peeks cleanly between mountains
          const saddle = Math.exp(-Math.pow((nx - sunAnchorX) / (isPortrait ? 0.26 : 0.16), 2)) * l.valley;
          return l.baseY - peaks + saddle;
        };

        // Precompute exact ridge row per column per layer for crisp occlusion & rim highlights
        const ridgeRows = layers.map((_, li) => {
          const arr = new Int16Array(cols);
          for (let cx = 0; cx < cols; cx += 1) {
            arr[cx] = Math.round(ridgeY(li, cx / cols) * rows);
          }
          return arr;
        });

        // Sky: subtle radial sunrise halo + soft horizontal horizon blush (no rays, no clouds)
        for (let cy = 0; cy < rows; cy += 1) {
          const ny = cy / rows;
          for (let cx = 0; cx < cols; cx += 1) {
            if (cy >= ridgeRows[0][cx]) continue; // occluded by furthest mountain range
            const nx = cx / cols;
            const thr = (BAYER_4X4[cy & 3][cx & 3] + 0.5) / 16;
            const dx = (nx - sunX) * aspect;
            const dy = ny - sunY;
            const dist = Math.hypot(dx, dy);

            if (dist < sunR) {
              // Calm warm-white to soft gold sun disc
              const core = clamp(1 - dist / sunR);
              const sr = 255;
              const sg = 194 + core * 50;
              const sb = 114 + core * 106;
              setDot(data, cx, cy, sr, sg, sb);
            } else {
              // Smooth Bayer-dithered sunrise halo + subtle horizon blush
              const haloSpread = isPortrait ? 0.14 : 0.19;
              const halo = Math.exp(-(dist - sunR) / haloSpread) * 0.88;
              const blush =
                Math.exp(-Math.pow((ny - (sunY + 0.03)) / (isPortrait ? 0.07 : 0.095), 2)) *
                Math.exp(-Math.pow((nx - sunX) / (isPortrait ? 0.65 : 0.52), 2)) *
                (0.32 + shimmer);
              const energy = halo + blush;
              if (energy > thr * 0.96 + 0.08) {
                const c = ramp(clamp(energy * 0.86));
                setDot(data, cx, cy, c[0], c[1], c[2]);
              }
            }
          }
        }

        // Calm twinkling stars in pure upper night sky
        for (const s of stars) {
          const sx = Math.floor(s.x * cols);
          const sy = Math.floor(s.y * rows);
          if (sy >= ridgeRows[0][Math.min(cols - 1, Math.max(0, sx))]) continue;
          const dx = (s.x - sunX) * aspect;
          const dy = s.y - sunY;
          if (Math.hypot(dx, dy) < 0.22) continue;
          const tw = 0.62 + 0.38 * Math.sin(t * 0.95 + s.p);
          const v = (s.hi ? 230 : 128) * tw;
          setDot(data, sx, sy, v, v, Math.min(255, v + 22));
        }

        // Paint the 4 crisp backlit mountain layers back-to-front
        for (let li = 0; li < layers.length; li += 1) {
          const rArr = ridgeRows[li];
          const nextArr = li < layers.length - 1 ? ridgeRows[li + 1] : null;
          const depthT = li / (layers.length - 1); // 0 = furthest, 1 = foreground

          for (let cx = 0; cx < cols; cx += 1) {
            const nx = cx / cols;
            const yTop = Math.max(0, rArr[cx]);
            const yEnd = nextArr ? Math.min(rows, nextArr[cx]) : rows;
            const sunProx = Math.exp(-Math.pow((nx - sunX) / 0.34, 2));

            // Backlit crest highlight (softest on far haze, crisp ember-gold on mid ridges, subtle glint on foreground)
            const rimStrength =
              li === 0
                ? 0.42 + sunProx * 0.34
                : li === 1
                ? 0.38 + sunProx * 0.54
                : li === 2
                ? 0.28 + sunProx * 0.42
                : 0.16 + sunProx * 0.28;
            const rimColor = ramp(clamp(rimStrength));

            for (let cy = yTop; cy < yEnd; cy += 1) {
              const fromCrest = cy - yTop;
              const thr = (BAYER_4X4[cy & 3][cx & 3] + 0.5) / 16;

              if (fromCrest === 0) {
                setDot(data, cx, cy, rimColor[0], rimColor[1], rimColor[2]);
              } else {
                // Smooth atmospheric falloff down each mountain slope
                const haze =
                  (1 - depthT * 0.78) *
                  Math.exp(-fromCrest / (rows * (0.095 - depthT * 0.025))) *
                  (0.45 + sunProx * 0.55);

                if (li === 3) {
                  // Deep obsidian foreground silhouette with faint contour glint
                  if (fromCrest <= 2 && sunProx > 0.35 && haze * 0.5 > thr) {
                    setDot(data, cx, cy, rimColor[0] * 0.45, rimColor[1] * 0.45, rimColor[2] * 0.45);
                  } else {
                    setDot(data, cx, cy, 7, 6, 15);
                  }
                } else if (haze > thr * 0.9 + 0.08) {
                  const baseTone = clamp((1 - depthT) * 0.3 + haze * 0.36);
                  const c = ramp(baseTone);
                  setDot(data, cx, cy, c[0], c[1], c[2]);
                } else {
                  const bgR = 8 + (1 - depthT) * 14;
                  const bgG = 7 + (1 - depthT) * 8;
                  const bgB = 18 + (1 - depthT) * 26;
                  setDot(data, cx, cy, bgR, bgG, bgB);
                }
              }
            }
          }
        }
      } else if (scene === "globe-currents") {
        // Real-time rotating 3D Earth sphere with continents, Fresnel rim glow, ocean current arcs & tilted orbital ring
        const aspect = cols / rows;
        const radius = aspect < 1 ? 0.68 * aspect : 0.72;
        const spin = t * 0.28 + ptr.x * 1.2;
        const tilt = 0.32 + ptr.y * 0.25;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        const lx = 0.62;
        const ly = -0.35;
        const lz = 0.7;

        for (const s of stars) {
          if (s.y < 0.68) {
            const v = (s.hi ? 170 : 95) * (0.7 + 0.3 * Math.sin(t + s.p));
            setDot(data, Math.floor(s.x * cols), Math.floor(s.y * 1.4 * rows), v, v, v + 18);
          }
        }

        // Back orbital ring half
        for (let a = 0; a < 220; a += 1) {
          const ang = (a / 220) * Math.PI * 2;
          const rx = Math.cos(ang) * 1.08;
          const rz = Math.sin(ang) * 1.08;
          const ry = Math.sin(ang + 0.4) * 0.16;
          if (rz < 0) {
            const sx = Math.round(cols * (0.5 + (rx / aspect) * 0.5));
            const sy = Math.round(rows * (0.5 + (ry * 0.9 - rz * 0.25) * 0.5));
            if (a % 2 === 0) setDot(data, sx, sy, 98, 76, 174);
          }
        }

        for (let cy = 0; cy < rows; cy += 1) {
          const py = ((cy / rows) * 2 - 1) / radius;
          for (let cx = 0; cx < cols; cx += 1) {
            const px = (((cx / cols) * 2 - 1) * aspect) / radius;
            const r2 = px * px + py * py;
            const thr = (BAYER_4X4[cy & 3][cx & 3] + 0.5) / 16;

            if (r2 > 1.0) {
              // Atmospheric Fresnel halo outside limb
              const alt = Math.sqrt(r2) - 1.0;
              if (alt < 0.28) {
                const glow = Math.exp(-alt / 0.085) * 0.95;
                if (glow > thr) {
                  const c = ramp(clamp(0.28 + glow * 0.58));
                  setDot(data, cx, cy, c[0], c[1], c[2]);
                }
              }
              continue;
            }

            const pz = Math.sqrt(1 - r2);
            // Tilt X axis
            const ty = py * cosT - pz * sinT;
            const tz = py * sinT + pz * cosT;
            // Spin Y axis
            const rx = px * Math.cos(spin) + tz * Math.sin(spin);
            const rz = -px * Math.sin(spin) + tz * Math.cos(spin);

            const n = fbm3(rx * 2.15 + 1.4, ty * 2.15 - 0.5, rz * 2.15 + 2.1);
            const land = n > 0.51;
            const diff = clamp(px * lx + py * ly + pz * lz, 0.08, 1);
            const rim = Math.pow(1 - pz, 2.4);

            // Drifting ocean current ribbon near equator
            const current =
              !land &&
              Math.abs(ty - Math.sin(Math.atan2(rz, rx) * 3 + t * 0.9) * 0.16) < 0.032;

            if (current && diff > 0.15) {
              const c = ramp(0.84);
              setDot(data, cx, cy, c[0], c[1], c[2]);
            } else if (land) {
              const lum = clamp(diff * 0.62 + rim * 0.55 + (n - 0.51) * 1.6);
              if (lum > thr * 0.72 + 0.06) {
                const c = ramp(clamp(0.18 + lum * 0.72));
                setDot(data, cx, cy, c[0], c[1], c[2]);
              } else {
                setDot(data, cx, cy, 24, 20, 52);
              }
            } else {
              const ocean = clamp(diff * 0.25 + rim * 0.85);
              if (ocean > thr * 0.95 + 0.12) {
                const c = ramp(clamp(ocean * 0.52));
                setDot(data, cx, cy, c[0], c[1], c[2]);
              } else {
                setDot(data, cx, cy, 12, 11, 29);
              }
            }
          }
        }

        // Front orbital ring half
        for (let a = 0; a < 220; a += 1) {
          const ang = (a / 220) * Math.PI * 2;
          const rx = Math.cos(ang) * 1.08;
          const rz = Math.sin(ang) * 1.08;
          const ry = Math.sin(ang + 0.4) * 0.16;
          if (rz >= 0) {
            const sx = Math.round(cols * (0.5 + (rx / aspect) * 0.5));
            const sy = Math.round(rows * (0.5 + (ry * 0.9 - rz * 0.25) * 0.5));
            const hot = Math.abs((ang - t * 0.9) % (Math.PI * 2)) < 0.25;
            const c = hot ? ramp(0.95) : ramp(0.68);
            setDot(data, sx, sy, c[0], c[1], c[2]);
          }
        }
      } else if (scene === "neural-wave") {
        // Real-time 3D perspective topographic surface mesh with flowing ember signal crests
        const nxCount = 62;
        const nzCount = 34;
        const horizonY = rows * 0.24;

        for (let zi = nzCount; zi >= 1; zi -= 1) {
          const z = zi * 0.65;
          const depth = zi / nzCount;
          const persp = 1.0 / (z * 0.16 + 0.55);

          for (let xi = 0; xi < nxCount; xi += 1) {
            const u = xi / (nxCount - 1) - 0.5;
            const x = u * 24;
            const w1 = Math.sin(x * 0.48 + t * 1.15) * Math.cos(z * 0.42 - t * 0.85);
            const w2 = Math.sin(Math.hypot(x * 0.45, z * 0.45 - 6.5) * 1.1 - t * 1.8) * 0.75;
            const y = w1 * 1.45 + w2 * 1.15;

            const sx = Math.round(cols * (0.5 + ptr.x * 0.05) + x * persp * cols * 0.052);
            const sy = Math.round(horizonY + (5.2 - y + z * 0.25 + ptr.y * 0.8) * persp * rows * 0.095);

            const energy = clamp((y + 2.1) / 4.2);
            const fade = clamp(1 - depth * 0.68);
            const pulse =
              Math.exp(-Math.pow((xi - ((t * 14) % nxCount)) / 2.6, 2)) *
              Math.exp(-Math.pow((zi - 14) / 7, 2));

            const c = ramp(clamp(energy * 0.78 + pulse * 0.55));
            setDot(data, sx, sy, c[0] * fade, c[1] * fade, c[2] * fade);
          }
        }
      } else if (scene === "australia-hd") {
        // High-res accurate Australia + Tasmania halftone dot map with pulsing fire clusters & orbital scan arc
        const pad = 0.06;
        const mapW = cols * (1 - pad * 2);
        const mapH = rows * (1 - pad * 2);
        const size = Math.min(mapW, mapH);
        const ox = (cols - size) * 0.5 + ptr.x * 4;
        const oy = (rows - size) * 0.52 + ptr.y * 3;
        const sweep = ((t * 0.16) % 1.3) - 0.15;

        // Subtle curved latitude/longitude orbital grid
        for (let cy = 0; cy < rows; cy += 1) {
          for (let cx = 0; cx < cols; cx += 1) {
            const gx = (cx - ox) / size;
            const gy = (cy - oy) / size;
            const curve = Math.sin(gx * Math.PI) * 0.04;
            if (
              Math.abs(((gy + curve) * 10) % 1) < 0.045 ||
              Math.abs((gx * 10) % 1) < 0.045
            ) {
              setDot(data, cx, cy, 18, 16, 36);
            }
          }
        }

        for (let cy = 0; cy < rows; cy += 1) {
          for (let cx = 0; cx < cols; cx += 1) {
            const gx = (cx - ox) / size;
            const gy = (cy - oy) / size;
            if (gx < 0 || gx > 1 || gy < 0 || gy > 1) continue;

            const onLand =
              pointInPoly(gx, gy, AU_MAINLAND) || pointInPoly(gx, gy, AU_TASMANIA);
            if (!onLand) continue;

            const thr = (BAYER_4X4[cy & 3][cx & 3] + 0.5) / 16;
            const sp = hash2(cx * 0.87, cy * 1.13);

            let heat = 0;
            for (const f of FIRE_CLUSTERS) {
              const d = Math.hypot(gx - f.x, gy - f.y);
              if (d < f.r) {
                heat = Math.max(heat, Math.pow(1 - d / f.r, 1.25) * f.w);
              }
            }

            const scanBand = Math.exp(-Math.pow((gx - sweep) / 0.032, 2));
            const pulse = 0.86 + 0.14 * Math.sin(t * 2.8 + cx * 0.25 + cy * 0.18);

            if (heat > 0.08) {
              const intensity = heat * (0.48 + 0.88 * sp) * pulse + scanBand * 0.28;
              if (intensity > 0.24 || intensity > thr * 0.72) {
                const c = ramp(clamp(0.28 + intensity * 0.78));
                setDot(data, cx, cy, c[0], c[1], c[2]);
              } else {
                setDot(data, cx, cy, 42, 34, 78);
              }
            } else {
              const base = 0.44 + scanBand * 0.55 + sp * 0.14;
              if (scanBand > 0.25) {
                const c = ramp(clamp(0.32 + scanBand * 0.45));
                setDot(data, cx, cy, c[0], c[1], c[2]);
              } else if (base > thr) {
                setDot(data, cx, cy, 62, 58, 108);
              } else {
                setDot(data, cx, cy, 24, 22, 46);
              }
            }
          }
        }
      } else if (scene === "tensor-torus") {
        // Real-time rotating 3D parametric torus (quantised GPU / CPU tensor core)
        const zBuf = new Float32Array(cols * rows).fill(-999);
        const ax = t * 0.48 + ptr.y * 0.65;
        const ay = t * 0.72 + ptr.x * 0.85;
        const cosX = Math.cos(ax);
        const sinX = Math.sin(ax);
        const cosY = Math.cos(ay);
        const sinY = Math.sin(ay);
        const R = 1.65;
        const r = 0.64;

        for (let ui = 0; ui < 140; ui += 1) {
          const u = (ui / 140) * Math.PI * 2;
          const cosU = Math.cos(u);
          const sinU = Math.sin(u);
          for (let vi = 0; vi < 64; vi += 1) {
            const v = (vi / 64) * Math.PI * 2;
            const cosV = Math.cos(v);
            const sinV = Math.sin(v);

            const cx0 = (R + r * cosV) * cosU;
            const cy0 = (R + r * cosV) * sinU;
            const cz0 = r * sinV;

            // Surface normal
            let nx = cosV * cosU;
            let ny = cosV * sinU;
            let nz = sinV;

            // Rotate Y then X
            const x1 = cx0 * cosY + cz0 * sinY;
            const z1 = -cx0 * sinY + cz0 * cosY;
            const y2 = cy0 * cosX - z1 * sinX;
            const z2 = cy0 * sinX + z1 * cosX;

            const nx1 = nx * cosY + nz * sinY;
            const nz1 = -nx * sinY + nz * cosY;
            const ny2 = ny * cosX - nz1 * sinX;
            const nz2 = ny * sinX + nz1 * cosX;
            nx = nx1;
            ny = ny2;
            nz = nz2;

            const dist = 4.9 - z2;
            const persp = 1.0 / dist;
            const sx = Math.round(cols * 0.5 + x1 * persp * rows * 1.15);
            const sy = Math.round(rows * 0.5 - y2 * persp * rows * 1.15);

            if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue;
            const bufIdx = sy * cols + sx;
            if (z2 <= zBuf[bufIdx]) continue;
            zBuf[bufIdx] = z2;

            const light = clamp(nx * 0.55 + ny * 0.45 + nz * 0.72, 0.05, 1);
            const spec = Math.pow(light, 5);
            // GPU inner hot core band vs offloaded violet shell
            const isInner = cosV < 0;
            const tone = isInner
              ? clamp(0.45 + light * 0.42 + spec * 0.45)
              : clamp(0.14 + light * 0.58 + spec * 0.38);
            const c = ramp(tone);
            setDot(data, sx, sy, c[0], c[1], c[2]);
          }
        }
      } else if (scene === "orbital-dome") {
        // Real-time 3D tilted radar hemisphere / cross-dataset sensor dome with sweeping beam
        const tilt = 0.62 + ptr.y * 0.18;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        const beam = (t * 0.85) % (Math.PI * 2);
        const scale = Math.min(cols * 0.42, rows * 0.68);

        const project = (x: number, y: number, z: number): [number, number] => {
          const ry = y * cosT - z * sinT;
          const sx = Math.round(cols * 0.5 + x * scale);
          const sy = Math.round(rows * 0.62 - ry * scale);
          return [sx, sy];
        };

        // Concentric latitude rings
        for (let ring = 1; ring <= 5; ring += 1) {
          const phi = (ring / 5) * (Math.PI * 0.48);
          const rr = Math.sin(phi);
          const zz = Math.cos(phi) * 0.68;
          for (let a = 0; a < 160; a += 1) {
            const th = (a / 160) * Math.PI * 2;
            const [sx, sy] = project(Math.cos(th) * rr, Math.sin(th) * rr, zz);
            const delta = ((beam - th) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
            const lit = delta < 0.7 ? (1 - delta / 0.7) : 0;
            const c = ramp(clamp(0.18 + lit * 0.76));
            setDot(data, sx, sy, c[0], c[1], c[2]);
          }
        }

        // Longitude meridian arcs
        for (let m = 0; m < 12; m += 1) {
          const th = (m / 12) * Math.PI * 2;
          for (let s = 0; s <= 40; s += 1) {
            const phi = (s / 40) * (Math.PI * 0.5);
            const [sx, sy] = project(
              Math.cos(th) * Math.sin(phi),
              Math.sin(th) * Math.sin(phi),
              Math.cos(phi) * 0.68
            );
            setDot(data, sx, sy, 48, 42, 92);
          }
        }

        // Sweeping volumetric beam on base plane
        for (let s = 0; s < 26; s += 1) {
          const trail = s * 0.03;
          const th = beam - trail;
          for (let r = 0.08; r <= 1.0; r += 0.035) {
            const [sx, sy] = project(Math.cos(th) * r, Math.sin(th) * r, 0);
            const c = ramp(clamp((1 - s / 26) * 0.9 + 0.1));
            setDot(data, sx, sy, c[0], c[1], c[2]);
          }
        }

        // Evaluation target blips
        const targets = [
          { th: 0.4, r: 0.72, z: 0.25 },
          { th: 1.55, r: 0.54, z: 0.42 },
          { th: 2.75, r: 0.85, z: 0.18 },
          { th: 3.9, r: 0.45, z: 0.52 },
          { th: 5.1, r: 0.76, z: 0.28 },
        ];
        for (const tg of targets) {
          const [sx, sy] = project(
            Math.cos(tg.th) * tg.r,
            Math.sin(tg.th) * tg.r,
            tg.z
          );
          for (let dy = -2; dy <= 2; dy += 1) {
            for (let dx = -2; dx <= 2; dx += 1) {
              const d = Math.hypot(dx, dy);
              if (d <= 2.1) {
                const c = ramp(clamp(1 - d * 0.28));
                setDot(data, sx + dx, sy + dy, c[0], c[1], c[2]);
              }
            }
          }
        }
      } else if (scene === "footer-aurora") {
        // Seamless warm-paper (#f8f7f3) -> luminous halftone aurora wave -> obsidian (#06050d) fade
        const ptrX = 0.5 + ptr.x * 0.28;
        const fillCell = (
          cx: number,
          cy: number,
          sr: number,
          sg: number,
          sb: number,
          dr: number,
          dg: number,
          db: number
        ) => {
          const baseX = cx * PITCH;
          const baseY = cy * PITCH;
          for (let dy = 0; dy < PITCH; dy += 1) {
            let off = ((baseY + dy) * pxW + baseX) * 4;
            for (let dx = 0; dx < PITCH; dx += 1) {
              const isDot = dx < 2 && dy < 2;
              data[off] = (isDot ? dr : sr) | 0;
              data[off + 1] = (isDot ? dg : sg) | 0;
              data[off + 2] = (isDot ? db : sb) | 0;
              data[off + 3] = 255;
              off += 4;
            }
          }
        };

        for (let cy = 0; cy < rows; cy += 1) {
          const ny = cy / rows;
          for (let cx = 0; cx < cols; cx += 1) {
            const nx = cx / cols;
            const thr = (BAYER_4X4[cy & 3][cx & 3] + 0.5) / 16;

            // Layered organic horizon wave + subtle pointer swell
            const wFreq = cols < 180 ? 0.65 : 1.0;
            const arch = Math.pow((nx - 0.5) * 1.48, 2) * (cols < 180 ? 0.11 : 0.14);
            const sway1 = Math.sin(nx * 5.2 * wFreq + t * 0.72) * 0.032;
            const sway2 = Math.cos(nx * 10.4 * wFreq - t * 0.58) * 0.016;
            const ptrSwell = Math.exp(-Math.pow((nx - ptrX) / 0.16, 2)) * 0.035;
            const crestY = 0.44 + arch + sway1 + sway2 - ptrSwell;

            const dist = ny - crestY; // < 0 above (light paper), > 0 below (dark footer)

            if (dist < 0) {
              // Warm paper #f8f7f3 fading into violet -> magenta -> ember halftone dots near crest
              const up = -dist;
              const density = Math.exp(-up / 0.15) * (0.72 + 0.28 * Math.sin(nx * 9 - t * 0.9));
              if (up < 0.025) {
                const c = ramp(clamp(0.95 - up * 6));
                fillCell(cx, cy, 248, 247, 243, c[0], c[1], c[2]);
              } else if (density > thr * 0.92 + 0.05) {
                const c = ramp(clamp(0.3 + density * 0.62));
                fillCell(cx, cy, 248, 247, 243, c[0], c[1], c[2]);
              } else {
                fillCell(cx, cy, 248, 247, 243, 248, 247, 243);
              }
            } else {
              // Below crest: blazing ember ridge dissolving into obsidian #06050d + gentle starlight specks
              const down = dist;
              if (down < 0.038) {
                const c = ramp(clamp(0.98 - down * 7));
                fillCell(cx, cy, 12, 9, 24, c[0], c[1], c[2]);
              } else {
                const trail = Math.exp(-down / 0.16);
                const wave2 = Math.sin(nx * 7.5 - t * 0.85 + down * 12) * 0.5 + 0.5;
                const sp = hash2(cx * 1.13 + 7, cy * 1.71 + 3);
                const energy = trail * (0.5 + 0.5 * wave2);

                if (energy > thr * 0.88 + 0.06) {
                  const c = ramp(clamp(0.18 + energy * 0.68));
                  fillCell(cx, cy, 6, 5, 13, c[0], c[1], c[2]);
                } else if (down > 0.14 && sp > 0.986) {
                  const tw = 0.55 + 0.45 * Math.sin(t * 2.1 + sp * 40);
                  const warm = sp > 0.993;
                  fillCell(
                    cx,
                    cy,
                    6,
                    5,
                    13,
                    warm ? 255 * tw : 155 * tw,
                    warm ? 186 * tw : 142 * tw,
                    warm ? 116 * tw : 240 * tw
                  );
                } else {
                  fillCell(cx, cy, 6, 5, 13, 6, 5, 13);
                }
              }
            }
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    resize();
    draw(0);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onResize = () => {
      const rect = canvas.getBoundingClientRect();
      // Ignore mobile browser URL-bar height-only changes so scrolling never stutters
      if (Math.abs(rect.width - lastWidth) <= 2) return;
      resize();
      draw(0);
    };
    window.addEventListener("resize", onResize, { passive: true });

    if (!prefersReduced) {
      let last = 0;
      const tick = (now: number) => {
        const frameGap = isMobile ? 55 : 40;
        if (visible && now - last > frameGap) {
          last = now;
          draw(now * 0.001);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scene]);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointer}
      onPointerLeave={handleLeave}
      aria-label={label || `${scene} halftone visualization`}
      className={`pixel-canvas block w-full h-full touch-pan-y ${className}`}
    />
  );
}
