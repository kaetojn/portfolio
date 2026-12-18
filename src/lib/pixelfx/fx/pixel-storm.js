// A calm screen wipe for a portfolio: electric blue blocks snap in along a ragged front rolling out from a
// point, settle to ink until the screen is covered, then flick back to blue and shrink away from the same point.
// No sparks, glints, glow or white: the blocks are the whole effect.
import { PAL, fit, hex } from "../core/color.js";
import { clamp, ease, fbm, rand } from "../core/math.js";
import { W, H, screenMeta, clipTo, rect } from "./_lib.js";

export const meta = screenMeta({
  name: "Pixel wipe",
  desc: "Blue blocks snap in along a ragged front from a point, settle to ink, then flick blue and shrink away.",
  tags: ["wipe", "pixel", "blocks", "transition"],
  duration: 0.78,
  options: { palette: PAL.electric, color: "#07080b", seed: 3, ox: 0.5, oy: 0.5 },
});

// the front covers the screen by IN1 + 0.4 P (about 0.35 s), then the blow-out sweeps from OUT0 to OUT1
const P = 0.12, IN1 = 0.3, OUT0 = 0.4, OUT1 = 0.7, CELL = 16;

const cache = new Map();
function layout(seed, ox, oy) {
  const key = `${seed}:${ox}:${oy}`;
  if (cache.has(key)) return cache.get(key);
  const blocks = [];
  for (let cy = 0; cy < Math.ceil(H / CELL); cy++)
    for (let cx = 0; cx < W / CELL; cx++) {
      // mostly whole cells, some split in two: fewer, larger blocks read calmer than confetti
      const n = rand(cx, cy, seed) < 0.7 ? 1 : 2, s = CELL / n;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) blocks.push({ x: cx * CELL + i * s, y: cy * CELL + j * s, s });
    }
  const X = ox * W, Y = oy * H;
  const reach = Math.max(Math.hypot(X, Y), Math.hypot(W - X, Y), Math.hypot(X, H - Y), Math.hypot(W - X, H - Y));
  const dist = (b, sd) => {
    const bx = b.x + b.s / 2, by = b.y + b.s / 2, d = Math.hypot(bx - X, by - Y) / reach;
    const turb = fbm(bx / 64, by / 64, sd, 2) - 0.5;
    return clamp(d * 0.88 + turb * 0.2 + 0.06 * rand(b.x, b.y, sd + 1), 0, 1);
  };
  blocks.forEach((b) => {
    b.tin = dist(b, seed) * (IN1 - P * 0.6);
    b.tout = OUT0 + dist(b, seed + 11) * (OUT1 - OUT0 - P * 0.4);
  });
  const out = { blocks };
  cache.set(key, out);
  return out;
}

const square = (p, x, y, s, c) => {
  const S = Math.max(1, Math.round(s));
  rect(p, Math.round(x), Math.round(y), S, S, c);
};

export function draw(p0, t, o) {
  const C = fit(o.palette, 7), ink = hex(o.color), p = clipTo(p0);
  const { blocks } = layout(o.seed, o.ox, o.oy);
  for (const b of blocks) {
    const ki = (t - b.tin) / P, ko = (t - b.tout) / P, { x, y, s } = b, cx = x + s / 2, cy = y + s / 2;
    if (ki < 0 || ko >= 1) continue;
    if (ko < 0) {
      // in: snaps from small to full in blue, then settles to ink
      // a 1 px gap keeps each blue block legible; once it settles to ink it fills its cell completely
      const h = s * (ki < 0.35 ? 0.4 + 0.6 * ease.outQuart(ki / 0.35) : 1) - (ki < 0.75 ? 1 : 0);
      square(p, cx - h / 2, cy - h / 2, h, ki < 0.45 ? C[3] : ki < 0.75 ? C[2] : ink);
    } else {
      // out: a blue flick, then the block shrinks into its centre
      const h = (s - 1) * (1 - ease.inQuad(ko));
      square(p, cx - h / 2, cy - h / 2, h, ko < 0.3 ? C[2] : C[3]);
    }
  }
}
