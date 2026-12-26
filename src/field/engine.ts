import { build, buildGlyph, GLYPHS, loadFieldData, rng, type FieldData } from "./formations";
import { PALETTES } from "./palettes";
import { BG_FRAG, BG_VERT, BOLT_VERT, FLAT_FRAG, GROUND_VERT, POINT_VERT, SCENE, type SceneName } from "./shaders";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const ease = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

interface Program {
  id: WebGLProgram;
  at: (name: string) => WebGLUniformLocation | null;
}

function program(gl: WebGL2RenderingContext, vert: string, frag: string, attribs: string[] = []): Program {
  const id = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    gl.attachShader(id, s);
  }
  attribs.forEach((a, i) => gl.bindAttribLocation(id, i, a));
  gl.linkProgram(id);
  if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(id) ?? "link");
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    id,
    at: (name) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(id, name));
      return cache.get(name)!;
    },
  };
}

export interface Field {
  setGlyph: (slug: string) => void;
  destroy: () => void;
}

/** Starts the pixel field. Sections opt in with data-scene, and mark where the shape goes with data-stage. */
export function startField(canvas: HTMLCanvasElement, onReady: () => void): Field {
  const ctx = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!ctx) throw new Error("WebGL2 unavailable");
  const gl = ctx;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 899px)").matches;
  const N = small ? 30000 : 72000;
  let drawN = N;

  const bg = program(gl, BG_VERT, BG_FRAG);
  const pts = program(gl, POINT_VERT, FLAT_FRAG, ["aFrom", "aTo", "aSeed"]);
  const ground = program(gl, GROUND_VERT, FLAT_FRAG, ["aGrid"]);
  const bolt = program(gl, BOLT_VERT, FLAT_FRAG, ["aBolt"]);

  // Shuffled so that drawing fewer pixels on a slow device thins every shape evenly.
  const rand = rng(42);
  const order = new Uint32Array(N).map((_, i) => i);
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const buffer = (data: Float32Array, usage: number = gl.STATIC_DRAW) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    return b;
  };
  const seeds = buffer(new Float32Array(N * 2).map(() => rand()));

  const GX = 150, GZ = 110;
  const grid = new Float32Array((GX + 1) * (GZ + 1) * 2);
  const idx = new Uint32Array(GX * GZ * 6);
  for (let z = 0, o = 0; z <= GZ; z++)
    for (let x = 0; x <= GX; x++) { grid[o++] = (x / GX) * 2.1 - 1.05; grid[o++] = z / GZ; }
  for (let z = 0, o = 0; z < GZ; z++)
    for (let x = 0; x < GX; x++) {
      const a = z * (GX + 1) + x, b = a + GX + 1;
      idx.set([a, b, a + 1, a + 1, b, b + 1], o); o += 6;
    }
  const gridBuf = buffer(grid);
  const idxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  const boltBuf = buffer(new Float32Array(3), gl.DYNAMIC_DRAW);

  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((el) => ({
    el,
    scene: el.dataset.scene as SceneName,
    stage: el.querySelector<HTMLElement>("[data-stage]") ?? el,
    hold: el.querySelector<HTMLElement>("[data-hold]"),
  }));
  const drawn = (scene: SceneName) => SCENE[scene] === SCENE.glyph;
  const uses = (scene: SceneName) => sections.some((x) => x.scene === scene);

  // Formations. The first is built now, the rest while the visitor reads the hero.
  const font = getComputedStyle(document.documentElement).getPropertyValue("--font-jacquard") || "serif";
  const homes = new Map<string, WebGLBuffer>();
  let data: FieldData | null = null;
  let years: Int16Array | null = null;
  const home = (scene: SceneName) => {
    const key = scene === "morning" ? "night" : scene;
    let b = homes.get(key);
    if (!b) homes.set(key, (b = buffer(build(key as SceneName, N, order, data, font))));
    return b;
  };
  const glyph = (slug: string) => {
    const key = `glyph:${slug}`;
    let b = homes.get(key);
    if (!b) homes.set(key, (b = buffer(buildGlyph(slug, N, order, font))));
    return b;
  };
  const firstGlyph = sections.map((x) => x.el.dataset.glyph).find(Boolean) ?? "afterstrike";
  let glyphFrom = firstGlyph, glyphTo = firstGlyph, glyphAt = -1e9;

  let alive = true;
  const idle = (fn: () => void) =>
    "requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 30);
  Promise.all([
    uses("earth") || uses("australia") ? loadFieldData().catch(() => null) : null,
    document.fonts.load(`100px ${font}`, "42").catch(() => null),
  ]).then(([d]) => {
    if (!alive) return;
    data = d;
    // Anything drawn before the data or the typeface arrived is redrawn
    for (const k of [...homes.keys()].filter((k) => /^(earth|australia|answer|glyph:letter:.*)$/.test(k))) {
      const old = homes.get(k);
      if (old) { gl.deleteBuffer(old); homes.delete(k); }
    }
    if (d) years = Int16Array.from({ length: d.auCount }, (_, i) => d.fires[i * 3 + 2]);
    const queue = [
      ...(["answer", "bridge", "earth", "australia", "card", "flask", "dust"] as SceneName[]).filter(uses).map((s) => () => void home(s)),
      ...(uses("glyph") ? Object.keys(GLYPHS) : []).map((g) => () => void glyph(g)),
    ];
    const next = () => {
      if (!alive) return;
      queue.shift()?.();
      if (queue.length) idle(next);
    };
    idle(next);
    dirty = true;
  });

  // Pixels grow with very wide screens, so shapes stay solid
  const cellSize = () => Math.round((small ? 3 : Math.max(4, canvas.clientWidth / 420)) * dpr);

  let W = 0, H = 0, dpr = 1, dirty = true;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(canvas.clientWidth * dpr);
    H = canvas.height = Math.round(canvas.clientHeight * dpr);
    dirty = true;
  };
  resize();

  const mouse = { x: -999, y: -999, tx: -999, ty: -999, on: 0, target: 0 };
  let shock = { x: 0, y: 0, at: -1e9 };
  let strike = { n: 0, at: -1e9 };
  let nextStorm = performance.now() + 2600;

  let resting = false; // over a reading section, where there is nothing to draw

  const strikeAt = (x: number, y: number) => {
    // Midpoint displacement, then a few forks that die out on the way down.
    const out: number[] = [];
    const cell = cellSize();
    const run = (x0: number, y0: number, x1: number, y1: number, rough: number, o0: number, o1: number, forks: boolean) => {
      let p = [[x0, y0], [x1, y1]];
      for (let k = 0; k < 6; k++) {
        const q: number[][] = [p[0]];
        for (let i = 1; i < p.length; i++) {
          const [ax, ay] = p[i - 1], [bx, by] = p[i];
          q.push([(ax + bx) / 2 + (Math.random() - 0.5) * rough, (ay + by) / 2 + (Math.random() - 0.5) * rough * 0.4], p[i]);
        }
        p = q; rough *= 0.52;
      }
      for (let i = 1; i < p.length; i++) {
        const [ax, ay] = p[i - 1], [bx, by] = p[i];
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / (cell * 0.8)));
        for (let s = 0; s < steps; s++)
          out.push(ax + ((bx - ax) * s) / steps, ay + ((by - ay) * s) / steps, o0 + ((o1 - o0) * i) / p.length);
        if (forks && i > 8 && Math.random() < 0.09)
          run(ax, ay, ax + (Math.random() - 0.5) * H * 0.34, ay + Math.random() * H * 0.2, H * 0.08, i / p.length, i / p.length + 0.4, false);
      }
    };
    run(x + (Math.random() - 0.5) * H * 0.3, -10, x, y, H * 0.26, 0, 1, true);
    gl.bindBuffer(gl.ARRAY_BUFFER, boltBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.DYNAMIC_DRAW);
    strike = { n: out.length / 3, at: performance.now() };
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (mouse.on < 0.02) { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; }
    mouse.tx = e.clientX * dpr; mouse.ty = e.clientY * dpr; mouse.target = 1;
  };
  const onLeave = () => { mouse.target = 0; };
  const onClick = (e: MouseEvent) => {
    if (still || resting || (e.target as Element).closest?.("a,button,input,textarea,[role=dialog]")) return;
    if (window.getSelection()?.toString()) return;
    const x = e.clientX * dpr, y = e.clientY * dpr;
    strikeAt(x, y);
    shock = { x, y, at: performance.now() + 70 };
  };
  const onScroll = () => { dirty = true; };
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("click", onClick);

  const yearEls = document.querySelectorAll<HTMLElement>("[data-fire-year]");
  const countEls = document.querySelectorAll<HTMLElement>("[data-fire-count]");
  // On phones each project keeps a space for its own drawing. On wide screens these have no size.
  const stageOf = (s: (typeof sections)[number], slug: string) => {
    if (drawn(s.scene)) {
      const r = s.el.querySelector(`[data-slot="${slug}"]`)?.getBoundingClientRect();
      if (r?.height) return r;
    }
    return s.stage.getBoundingClientRect();
  };
  let shownYear = -1;

  const point = (buf: WebGLBuffer | null, loc: number, size: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };

  let raf = 0, last = performance.now(), slow = 0, frames = 0, ready = false;
  const t0 = last;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(100, now - last);
    last = now;
    if (still && !dirty) return;
    dirty = false;

    // Too slow for this device: draw fewer pixels rather than drop frames.
    if (++frames > 40) {
      slow += dt > 26 ? 1 : -0.5;
      slow = Math.max(0, slow);
      if (slow > 40 && drawN > 14000) { drawN = Math.floor(drawN * 0.7); slow = 0; }
    }

    const vh = window.innerHeight;
    const rects = sections.map((s) => s.el.getBoundingClientRect());
    let to = 0;
    for (let i = 0; i < rects.length; i++) if (rects[i].top < vh) to = i;
    const crossing = to > 0 && rects[to].top > 0;
    const from = crossing ? to - 1 : to;
    const edge = crossing ? rects[to].top : -vh;
    const pair = [sections[from], sections[to]];
    const quiet = crossing && pair[0].scene === "letter" && pair[1].scene === "dust";
    let mix = crossing ? ease(0.1, quiet ? 0.45 : 0.92, 1 - rects[to].top / vh) : 0;
    resting = !crossing && pair[0].scene === "dust";
    const prog = [from, to].map((i) => {
      const h = sections[i].hold?.getBoundingClientRect();
      const r = h && h.height > vh ? h : rects[i];
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    });
    if (still) mix = mix > 0.5 ? 1 : 0;

    let slug0 = glyphTo;
    const bufs = pair.map((s) => (drawn(s.scene) ? glyph(glyphTo) : home(s.scene)));
    if (!crossing && drawn(pair[0].scene) && glyphFrom !== glyphTo) {
      const t = still ? 1 : (now - glyphAt) / 750;
      if (t >= 1) glyphFrom = glyphTo;
      else { slug0 = glyphFrom; bufs[0] = glyph(glyphFrom); mix = Math.max(0.0001, t); }
      dirty = true;
    }

    if (yearEls.length && years) {
      const i = pair.findIndex((s) => s.scene === "australia");
      if (i >= 0) {
        // Same clock as the shader
        const p = prog[i];
        const y = p < 0.16 ? 1980 + (29 * p) / 0.16 : 2009 + ((p - 0.16) / 0.74) * 17.2;
        const year = Math.min(2025, Math.max(1981, Math.floor(y)));
        if (year !== shownYear) {
          shownYear = year;
          let c = 0;
          while (c < years.length && years[c] <= year) c++;
          for (const el of yearEls) el.textContent = String(year);
          for (const el of countEls) el.textContent = c.toLocaleString("en-AU");
        }
      }
    }

    const cell = cellSize();
    const time = still ? 12 : (now - t0) / 1000 + 12;
    mouse.x += (mouse.tx - mouse.x) * 0.16;
    mouse.y += (mouse.ty - mouse.y) * 0.16;
    mouse.on += ((still ? 0 : mouse.target) - mouse.on) * 0.08;

    if (!still && pair[0].scene === "night" && mix < 0.1 && now > nextStorm) {
      strikeAt(W * (0.12 + Math.random() * 0.8), H * (0.5 + Math.random() * 0.1));
      nextStorm = now + 5200 + Math.random() * 5200;
    }

    const colours = (k: "bg" | "ink" | "accent") => pair.flatMap((s) => rgb(PALETTES[s.scene][k]));
    const shared = (p: Program) => {
      gl.useProgram(p.id);
      gl.uniform2f(p.at("uRes"), W, H);
      gl.uniform1f(p.at("uCell"), cell);
      gl.uniform1f(p.at("uEdge"), edge * dpr);
      gl.uniform1f(p.at("uTime"), time);
    };
    const world = (p: Program) => {
      gl.uniform1iv(p.at("uScene"), pair.map((s) => SCENE[s.scene]));
      gl.uniform4fv(p.at("uStage"), pair.flatMap((s, i) => {
        const r = stageOf(s, i ? glyphTo : slug0);
        return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height].map((v) => v * dpr);
      }));
      gl.uniform1fv(p.at("uProg"), prog);
    };

    gl.viewport(0, 0, W, H);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    for (let i = 0; i < 3; i++) gl.disableVertexAttribArray(i);
    shared(bg);
    gl.uniform3fv(bg.at("uBg"), colours("bg"));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    const nightUp = pair[0].scene === "night" ? 1 - ease(0, 0.3, mix) : 0;
    const dayUp = pair[1].scene === "morning" ? (crossing ? ease(0.7, 1, mix) : 1) : 0;
    if (nightUp > 0.01 || dayUp > 0.01) {
      shared(ground);
      world(ground);
      gl.uniform1i(ground.at("uSide"), nightUp > 0.01 ? 0 : 1);
      gl.uniform1f(ground.at("uFlat"), nightUp > 0.01 ? nightUp : dayUp);
      point(gridBuf, 0, 2);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
      gl.colorMask(false, false, false, false);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
      gl.colorMask(true, true, true, true);
    }

    shared(pts);
    world(pts);
    gl.uniform1f(pts.at("uMix"), mix);
    gl.uniform1i(pts.at("uQuiet"), quiet ? 1 : 0);
    gl.uniform3fv(pts.at("uInk"), colours("ink"));
    gl.uniform3fv(pts.at("uAccent"), colours("accent"));
    gl.uniform3f(pts.at("uMouse"), mouse.x, mouse.y, mouse.on);
    const age = (now - shock.at) / 1000;
    gl.uniform4f(pts.at("uShock"), shock.x, shock.y, age < 0 ? 9 : age, 0);
    point(bufs[0], 0, 4);
    point(bufs[1], 1, 4);
    point(seeds, 2, 2);
    if (!resting) gl.drawArrays(gl.POINTS, 0, drawN);

    const boltAge = (now - strike.at) / 1000;
    if (boltAge < 0.6) {
      gl.disableVertexAttribArray(1);
      gl.disableVertexAttribArray(2);
      shared(bolt);
      gl.uniform1f(bolt.at("uAge"), boltAge);
      gl.uniform3fv(bolt.at("uBoltCol"), pair.flatMap((s) => rgb(PALETTES[s.scene].text)));
      point(boltBuf, 0, 3);
      gl.drawArrays(gl.POINTS, 0, strike.n);
    }

    if (!ready) { ready = true; onReady(); }
  };
  raf = requestAnimationFrame(frame);

  return {
    setGlyph: (slug) => {
      if (slug === glyphTo) return;
      glyphFrom = glyphTo; glyphTo = slug; glyphAt = performance.now(); dirty = true;
    },
    destroy: () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
      for (const b of [...homes.values(), seeds, gridBuf, idxBuf, boltBuf]) gl.deleteBuffer(b);
      for (const p of [bg, pts, ground, bolt]) gl.deleteProgram(p.id);
    },
  };
}
