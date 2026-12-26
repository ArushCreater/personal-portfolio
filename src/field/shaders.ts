// Everything on screen snaps to one grid of cells, so a 3D world reads as pixels.
// Coordinates are device pixels with y pointing down, matching the DOM.

export const SCENE = {
  night: 0,
  answer: 1,
  bridge: 2,
  earth: 3,
  australia: 4,
  card: 5,
  flask: 6,
  glyph: 7,
  dust: 8,
  morning: 9,
  letter: 7, // drawn like a glyph, on the writing pages
} as const;

export type SceneName = keyof typeof SCENE;

const COMMON = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uCell;
uniform float uEdge;
uniform float uTime;

float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }

// Which section a cell belongs to. The border between two sections dissolves cell by cell.
bool below(vec2 cell){
  float y = (cell.y + .5) * uCell;
  return y > uEdge + (bayer8(cell) - .5) * uRes.y * .2;
}
`;

export const BG_VERT = COMMON + /* glsl */ `
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 1., 1.);
}`;

export const BG_FRAG = COMMON + /* glsl */ `
uniform vec3 uBg[2];
out vec4 o;
void main(){
  vec2 cell = floor(vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uCell);
  o = vec4(below(cell) ? uBg[1] : uBg[0], 1.);
}`;

const WORLD = COMMON + /* glsl */ `
uniform int uScene[2];
uniform vec4 uStage[2]; // centre x, centre y, width, height
uniform float uProg[2];

const float PI = 3.14159265;
float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}
float ridge(vec2 p){
  float s = 0., a = .55;
  for (int i = 0; i < 4; i++) { float n = 1. - abs(vnoise(p) * 2. - 1.); s += n * n * a; p = p * 2.07 + 17.3; a *= .46; }
  return s;
}
float pathX(float z){ return sin(z * .62) * .5 + sin(z * .27 + 1.) * .55; }
float terrain(vec2 w){
  float open = smoothstep(.1, 2.3, abs(w.x - pathX(w.y)));
  return ridge(w * .5) * 2.2 * open;
}
mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c, 0, -s, 0, 1, 0, s, 0, c); }
mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1, 0, 0, 0, c, s, 0, -s, c); }

struct P { vec2 px; float depth; float shade; float accent; };

P project(vec3 q, vec4 st, float s){
  float k = 4. / (4. - q.z);
  P r; r.px = st.xy + vec2(q.x, -q.y) * s * k; r.depth = .5 - q.z * .16; r.shade = 1.; r.accent = 0.;
  return r;
}

const float NEAR = 1.15, FAR = 15.;
P pass(vec4 p, vec4 st, bool day, float flatten){
  P r; r.accent = 0.;
  float w = st.z, h = st.w, F = h * .95;
  float hor = st.y - h * .5 + h * .63;
  float sx = st.x + (w > h ? w * .17 : 0.);
  float travel = uTime * .1;
  if (p.w < .5 || p.w > 2.5) {
    float zc = NEAR * pow(FAR / NEAR, p.z);
    float x = p.x * zc * (w / F) * .72;
    vec2 g = vec2(x, zc + travel);
    if (p.w > 2.5) { g.x = pathX(g.y) + p.x * .035; x = g.x; }
    float ht = terrain(g) * flatten;
    r.px = vec2(sx + x / zc * F, hor + (.95 - ht) / zc * F);
    r.depth = zc / FAR * .9;
    if (p.w > 2.5) { r.shade = 1.; r.accent = 1.; r.depth -= .004; }
    else {
      float e = .09;
      float dx = (terrain(g + vec2(e, 0)) - ht) / e;
      float dz = (terrain(g + vec2(0, e)) - ht) / e;
      float facing = clamp(.42 + (x > 0. ? dx : -dx) * .3 + dz * .22, 0., 1.);
      float far = smoothstep(FAR, NEAR, zc);
      r.shade = mix(.2, 1., facing) * mix(.62, 1., far) * (.35 + .65 * smoothstep(0., .5, ht + .25));
      float glow = exp(-abs(x / zc) * 2.6) * smoothstep(3., 12., zc);
      r.accent = step(.55, glow * (.4 + facing));
      if (day) r.shade = mix(1., .3, facing * .9);
    }
  } else if (p.w < 1.5) {
    float R = h * (day ? .2 : .235);
    float rise = day ? .26 : .085;
    r.px = vec2(sx, hor - h * rise) + p.xy * R;
    float d = length(p.xy);
    float band = sin(p.y * 26. - uTime * .6) * smoothstep(-.2, 1., p.y);
    r.shade = d > 1. ? max(0., 1.55 - d) * .8 : 1. - max(0., band) * .75;
    r.depth = .95; r.accent = 1.;
  } else {
    r.px = st.xy + (p.xy - .5) * vec2(w, h) * vec2(1., .72) - vec2(0., h * .14);
    float tw = .5 + .5 * sin(uTime * (.6 + p.z * 1.8) + p.z * 90.);
    r.shade = day ? 0. : (p.z > .93 ? .85 : .36) * (.5 + .5 * tw);
    r.depth = .98;
  }
  return r;
}

vec3 globePos(vec2 ll, float lon0, float lat0){
  float lo = radians(ll.x - lon0), la = radians(ll.y);
  return rotX(radians(lat0)) * vec3(cos(la) * sin(lo), sin(la), cos(la) * cos(lo));
}

P place(int sc, vec4 p, vec4 st, float prog, float seed, float flatten){
  if (sc == ${SCENE.night}) return pass(p, st, false, flatten);
  if (sc == ${SCENE.morning}) return pass(p, st, true, flatten);
  P r;
  float s = min(st.z, st.w) * .5;

  if (sc == ${SCENE.answer}) {
    if (p.w < .5) {
      vec3 q = p.xyz; q.y += .14 + sin(uTime * .9 + p.x * 1.4) * .035;
      q = rotY(sin(uTime * .35) * .32) * q;
      r = project(q, st, s * 1.02);
      r.shade = p.z > .1 ? 1. : .45;
    } else {
      float z = p.z, x = p.x * (2.2 + z * 1.5);
      float wv = sin(x * 3.1 + uTime * 1.1 + z * 4.) * .05 + sin(x * 1.3 - uTime * .7 + z * 9.) * .06;
      r = project(vec3(x, 0., 0.), st, s);
      r.px.y = st.y + s * (.66 + (1. - z) * .55 - wv * (1.6 - z));
      r.shade = .22 + .7 * smoothstep(.02, .1, wv);
      r.depth = .3 + z * .1;
    }
    return r;
  }

  if (sc == ${SCENE.bridge}) {
    vec3 q = p.xyz; float mirror = 0.; r.accent = 0.;
    float acc = 0., sh = .55 + .45 * step(0., p.z);
    if (p.w > 1.5) { q.x = fract(p.x + uTime * .035 * sign(p.z)) * 3. - 1.5; acc = 1.; sh = 1.; }
    else if (p.w > .5) mirror = 1.;
    if (mirror > .5) {
      q.y = -q.y * .62 - .05;
      q.x += sin(q.y * 34. + uTime * 1.7) * .035;
      sh = .5 * smoothstep(-.75, .0, q.y) * (.5 + .5 * sin(q.y * 60. + uTime * 1.3));
    }
    q = rotY(-.52 + sin(uTime * .16) * .07) * q;
    r = project(q + vec3(.06, -.12, 0.), st, s * 1.04);
    r.shade = sh; r.accent = acc;
    return r;
  }

  if (sc == ${SCENE.earth}) {
    if (p.w > 2.5) {
      r = project(vec3(p.xy * 1.6, -1.), st, s); r.shade = .3; r.depth = .97; return r;
    }
    float turn = smoothstep(.42, .8, prog);
    vec3 q = globePos(p.xy, mix(-104., -226., turn), mix(36., -24., turn));
    float lift = p.w > .5 && p.w < 1.5 ? 1.025 + .03 * hash(seed + floor(uTime * 5.)) : 1.;
    r = project(q * lift, st, s * .86);
    float lit = clamp(q.z, 0., 1.);
    if (q.z < .02) { r.shade = 0.; return r; }
    if (p.w < .5) { r.shade = .3 + .62 * lit; }
    else if (p.w < 1.5) { r.shade = .8; r.accent = 1.; r.depth -= .02; }
    else { r.shade = .26 + .7 * smoothstep(.45, .05, q.z); r.depth += .01; }
    return r;
  }

  if (sc == ${SCENE.australia}) {
    vec3 q = vec3((p.x - 133.5) * .887, p.y + 27.2, 0.) / 19.8;
    r = project(q, st, s);
    r.shade = .56; r.depth = .5;
    if (p.w > .5) {
      float now = prog < .16 ? mix(1980., 2009., prog / .16) : mix(2009., 2026.2, (prog - .16) / .74);
      float age = now - (p.z + seed);
      if (age < 0.) { r.shade = 0.; return r; }
      float fresh = exp(-age * 1.7);
      r.accent = 1.; r.shade = .84 + .3 * fresh; r.depth = .4 - fresh * .1;
      r.px += vec2(hash(seed * 7.) - .5, hash(seed * 13.) - .5) * uCell * 7. * fresh * fresh;
      r.px.y -= fresh * fresh * s * .09 * hash(seed * 3.);
    }
    return r;
  }

  if (sc == ${SCENE.card}) {
    mat3 m = rotX(.42) * rotY(-.45 + sin(uTime * .3) * .16);
    float sh = 1., acc = 0.; vec3 q = p.xyz;
    if (p.w > 1.5) {
      float life = fract(p.z + uTime * .09);
      q = vec3(1.02 + life * (.35 + p.x * .55), p.y * .4 - life * life * 1.9 + life * .3, (p.x - .5) * .3);
      sh = (1. - life) * .95; acc = 1.;
      r = project(m * q, st, s * .84); r.shade = sh; r.accent = acc; return r;
    }
    if (p.w > .5) {
      float a = p.y + uTime * 1.6 * sign(p.z);
      q = vec3(p.z * .52 + cos(a) * p.x, sin(a) * p.x, .165);
      float blade = fract((p.y + p.x * 2.6) / (2. * PI) * 9.);
      sh = p.x > .355 ? 1. : p.x < .09 ? 1. : (blade < .52 ? .85 : .0);
      acc = p.x < .09 ? 1. : 0.;
    } else {
      sh = abs(p.z) > .13 ? .5 : .85;
      if (abs(p.x) > .985 || abs(p.y) > .43) sh = 1.;
    }
    vec3 n = m * q;
    r = project(n, st, s * .84); r.shade = sh; r.accent = acc;
    return r;
  }

  if (sc == ${SCENE.flask}) {
    float acc = 0., sh; vec3 q = p.xyz;
    mat3 m = rotX(.16);
    if (p.w < .5) {
      float edge = abs(q.x) / max(length(q.xz), .001);
      sh = mix(.0, 1., smoothstep(.78, 1., edge));
      if (q.y > .83 || q.y < -.8) sh = max(sh, .8);
    } else if (p.w < 1.5) {
      float lvl = -.12 + sin(q.x * 5. + uTime * 1.6) * .03 + sin(q.z * 6. - uTime) * .02;
      q.y = -.82 + (q.y + .82) / .7 * (lvl + .82);
      sh = .74 + .3 * smoothstep(-.5, -.1, q.y); acc = 1.;
    } else {
      float life = fract(p.y + uTime * (.08 + .1 * p.x));
      float a = p.z * 6.28 + life * 5.;
      q = vec3(cos(a) * .1 * p.x, mix(-.1, 1.5, life), sin(a) * .1 * p.x);
      q.x += sin(life * 7. + p.z * 9.) * .16 * life; sh = 1. - life;
    }
    r = project(m * q, st, s * .92); r.shade = sh; r.accent = acc;
    if (p.w > .5 && p.w < 1.5) r.depth += .03;
    return r;
  }

  if (sc == ${SCENE.glyph}) {
    vec3 q = rotY(sin(uTime * .5) * .42) * p.xyz;
    q.y += sin(uTime * .8) * .02;
    r = project(q, st, s * .95);
    r.shade = p.z > .06 ? 1. : .42; r.accent = p.w;
    return r;
  }

  vec2 d = fract(p.xy + vec2(uTime * .004 * (p.z + .3), -uTime * .006 * (p.z + .2)));
  r.px = vec2(d.x * uRes.x, st.y + (d.y - .5) * st.w);
  r.shade = p.w > .5 ? .3 + .3 * p.z : 0.; r.depth = .9; r.accent = step(.93, p.z);
  return r;
}
`;

export const POINT_VERT = WORLD + /* glsl */ `
in vec4 aFrom;
in vec4 aTo;
in vec2 aSeed;
uniform float uMix;
uniform vec3 uInk[2];
uniform vec3 uAccent[2];
uniform vec3 uMouse;  // x, y, strength
uniform bool uQuiet;  // keep pixels off the section below, because someone is reading it
uniform vec4 uShock;  // x, y, age in seconds, unused
flat out vec3 vCol;

void main(){
  float m = clamp(uMix * 1.55 - aSeed.x * .55, 0., 1.);
  m = m * m * (3. - 2. * m);
  P a = place(uScene[0], aFrom, uStage[0], uProg[0], aSeed.y, 1.);
  P b = a;
  if (uMix > 0.) b = place(uScene[1], aTo, uStage[1], uProg[1], aSeed.y, 1.);

  vec2 px = mix(a.px, b.px, m);
  float shade = mix(a.shade, b.shade, m), accent = mix(a.accent, b.accent, m), depth = mix(a.depth, b.depth, m);
  float fly = sin(PI * m);
  float ang = aSeed.y * 6.28 + m * 2.4;
  px += vec2(cos(ang), sin(ang)) * fly * uRes.y * (.03 + .13 * aSeed.x);
  shade = max(shade, fly * .42);

  vec2 d = px - uMouse.xy; float L = length(d) + .001, R = uRes.y * .1;
  px += d / L * R * .75 * exp(-L * L / (R * R)) * uMouse.z;

  if (uShock.z < 1.6) {
    vec2 e = px - uShock.xy; float D = length(e) + .001;
    float ring = exp(-pow((D - uShock.z * uRes.y * .85) / (uRes.y * .05), 2.)) * (1. - uShock.z / 1.6);
    px += e / D * ring * uRes.y * .035;
    if (shade > .01) { shade += ring * .6; accent = max(accent, step(.35, ring)); }
  }

  vec2 cell = floor(px / uCell);
  bool lo = below(cell);
  // Halftone: a pixel's brightness is its size, never its opacity.
  float size = floor(uCell * .88 * clamp(shade, 0., 1.) + bayer8(cell) * .6);
  if (size < 1. || (uQuiet && lo)) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vCol = vec3(0); return; }
  vec2 c = (cell + .5) * uCell + mod(size + uCell, 2.) * .5;
  gl_Position = vec4(c.x / uRes.x * 2. - 1., 1. - c.y / uRes.y * 2., clamp(depth, 0., .99) * 2. - 1., 1.);
  gl_PointSize = size;
  vCol = accent > .5 ? (lo ? uAccent[1] : uAccent[0]) : (lo ? uInk[1] : uInk[0]);
}`;

export const FLAT_FRAG = /* glsl */ `#version 300 es
precision highp float;
flat in vec3 vCol;
out vec4 o;
void main(){ o = vec4(vCol, 1.); }`;

// Invisible ground that hides pixels behind a mountain.
export const GROUND_VERT = WORLD + /* glsl */ `
in vec2 aGrid;
uniform int uSide;
uniform float uFlat;
flat out vec3 vCol;
void main(){
  P r = pass(vec4(aGrid.x, 0., aGrid.y, 0.), uStage[uSide], uSide == 1, uFlat);
  float y = r.px.y + uCell * 1.2;
  gl_Position = vec4(r.px.x / uRes.x * 2. - 1., 1. - y / uRes.y * 2., clamp(r.depth + .012, 0., .99) * 2. - 1., 1.);
  vCol = vec3(0);
}`;

export const BOLT_VERT = COMMON + /* glsl */ `
in vec3 aBolt; // x, y, order along the strike
uniform float uAge;
uniform vec3 uBoltCol[2];
flat out vec3 vCol;
void main(){
  vec2 cell = floor(aBolt.xy / uCell);
  float on = step(aBolt.z, uAge / .09) * step(uAge / .55, bayer8(cell) * .8 + .25);
  float size = on * (uCell - 1.);
  vec2 c = (cell + .5) * uCell + mod(size + uCell, 2.) * .5;
  gl_Position = on > .5 ? vec4(c.x / uRes.x * 2. - 1., 1. - c.y / uRes.y * 2., -.99, 1.) : vec4(2., 2., 2., 1.);
  gl_PointSize = size;
  vCol = below(cell) ? uBoltCol[1] : uBoltCol[0];
}`;
