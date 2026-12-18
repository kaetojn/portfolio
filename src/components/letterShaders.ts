// One fragment shader paints every letter of the name. A mask texture says which letter a pixel belongs to
// (its red channel holds the letter's id), and each letter runs its own motion on its own clock, all in a
// subtle grey-to-white ramp.

export const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const FRAG = `
precision highp float;
uniform sampler2D uMask;
uniform vec2 uRes;
uniform float uT[8];
uniform vec4 uBox[8];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

// a quiet grey ramp with the faintest cool cast, ending in the site's ink white
const vec3 DARK = vec3(0.235, 0.243, 0.267);
const vec3 MID = vec3(0.455, 0.467, 0.502);
const vec3 LIGHT = vec3(0.690, 0.702, 0.733);
const vec3 INK = vec3(0.925, 0.933, 0.953);
const float OPACITY = 0.55;

// dark to light through the ramp; the darkest step is a mid-dark grey so letters always read on the ground
vec3 ramp(float x) {
  x = clamp(x, 0.0, 1.0);
  if (x < 0.4) return mix(DARK, MID, x / 0.4);
  if (x < 0.75) return mix(MID, LIGHT, (x - 0.4) / 0.35);
  return mix(LIGHT, INK, (x - 0.75) / 0.25);
}

vec3 chrome(vec2 q, float t) {
  float v = fbm(q * 1.6 + vec2(t * 0.12, -t * 0.09));
  float b = 0.5 + 0.5 * cos(6.2832 * (v * 2.6 + q.y * 1.2 - t * 0.18));
  vec3 c = ramp(pow(b, 1.4));
  return mix(c, INK, smoothstep(0.9, 1.0, b));
}

vec3 inkWater(vec2 q, float t) {
  vec2 w = q * 1.8;
  w += vec2(fbm(w + t * 0.16), fbm(w + 3.1 - t * 0.13)) * 1.6;
  float v = fbm(w + t * 0.05);
  return mix(INK, mix(MID, DARK, smoothstep(0.55, 0.8, v)), smoothstep(0.38, 0.6, v));
}

vec3 plasma(vec2 q, float t) {
  float v = sin(q.x * 5.0 + t) + sin(q.y * 6.0 - t * 1.2) + sin((q.x + q.y) * 4.0 + t * 0.7) + sin(length(q * 7.0) - t * 1.6);
  return ramp(0.5 + 0.5 * sin(v * 1.1));
}

vec3 glitch(vec2 q, float t) {
  float step8 = floor(t * 7.0);
  float row = floor(q.y * 22.0);
  float shift = (hash(vec2(row, step8)) - 0.5) * step(0.7, hash(vec2(row * 1.7, step8 + 3.0))) * 0.12;
  float s = fract((q.x + shift) * 4.0 + t * 0.35);
  vec3 c = ramp(0.25 + 0.75 * smoothstep(0.0, 1.0, s));
  return c;
}

vec3 ripples(vec2 q, float t) {
  float d1 = length(q - vec2(-0.15, 0.25)), d2 = length(q - vec2(0.2, -0.3));
  float v = 0.5 + 0.25 * sin(d1 * 26.0 - t * 3.0) + 0.25 * sin(d2 * 21.0 - t * 2.4);
  return ramp(0.15 + 0.85 * v);
}

vec3 aurora(vec2 q, float t) {
  float v = fbm(vec2(q.x * 2.4 + t * 0.18, q.y * 0.5 - t * 0.05));
  float curtain = pow(v, 1.6) * (0.65 + 0.35 * sin(q.x * 9.0 + t * 0.9 + v * 4.0));
  float lift = smoothstep(-0.9, 0.9, q.y);
  return mix(mix(DARK, MID, 0.6), ramp(0.35 + 0.9 * curtain), 0.45 + 0.55 * lift);
}

vec3 stars(vec2 q, float t) {
  vec3 c = mix(MID, LIGHT, smoothstep(-1.0, 1.2, q.y + 0.3 * sin(q.x * 2.0 + t * 0.2)));
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    vec2 g = q * (9.0 + fl * 7.0) + vec2(t * (0.3 + fl * 0.25), -t * 0.15);
    vec2 id = floor(g), f = fract(g) - 0.5;
    float h = hash(id + fl * 11.0);
    float tw = 0.5 + 0.5 * sin(t * (2.0 + h * 3.0) + h * 30.0);
    float star = smoothstep(0.08 + 0.05 * h, 0.0, length(f)) * step(0.72, h) * tw;
    c = mix(c, INK, star);
  }
  return c;
}

vec3 warp(vec2 q, float t) {
  float a = atan(q.y, q.x), r = length(q);
  float v = fract(0.55 / (r + 0.18) + t * 0.45);
  float s = 0.5 + 0.5 * sin(a * 5.0 + t * 0.8 + v * 6.2832);
  return ramp(0.2 + 0.8 * v * (0.45 + 0.55 * s));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec4 m = texture2D(uMask, frag / uRes);
  if (m.a < 0.01) { gl_FragColor = vec4(0.0); return; }
  int id = int(floor(m.r * 255.0 / 28.0 + 0.5)) - 1;
  float t = 0.0; vec4 box = vec4(0.0, 0.0, 1.0, 1.0);
  for (int k = 0; k < 8; k++) if (k == id) { t = uT[k]; box = uBox[k]; }
  vec2 q = (frag - box.xy) / box.z;
  vec3 c;
  if (id == 0) c = chrome(q, t);
  else if (id == 1) c = inkWater(q, t);
  else if (id == 2) c = plasma(q, t);
  else if (id == 3) c = glitch(q, t);
  else if (id == 4) c = ripples(q, t);
  else if (id == 5) c = aurora(q, t);
  else if (id == 6) c = stars(q, t);
  else c = warp(q, t);
  // held back so the name stays quiet against the ground
  float a = m.a * OPACITY;
  gl_FragColor = vec4(c * a, a);
}
`;
