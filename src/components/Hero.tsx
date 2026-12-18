"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";
import { FRAG, VERT } from "./letterShaders";

const TRACK = 0.025; // em, positive so heavy condensed letters never touch
const ID_STEP = 28; // mask red value per letter id

type Glyph = { ch: string; x: number; w: number; base: number; top: number };
type Scale = { sx: number; sy: number };

/**
 * The name, with a different live animation inside each letter. Every letter rests on a frozen frame of its
 * own motion and plays only under the cursor (or a tap on touch screens), stretching elastically as it does.
 */
export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const host = wrap.current;
    const cvMaybe = canvas.current;
    if (!host || !cvMaybe) return;
    const cv: HTMLCanvasElement = cvMaybe;

    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d")!;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = !!reduce;

    let glyphs: Glyph[] = [];
    let size = 0;
    let pad = 0;
    let dpr = 1;
    let family = "sans-serif";
    const scales: Scale[] = [];
    const clock = Array.from({ length: 8 }, (_, i) => 2.3 + i * 1.71); // distinct frozen frames
    const playUntil = new Array(8).fill(0);
    let hovered = -1;

    // ---- WebGL
    let uT: WebGLUniformLocation | null = null;
    let uBox: WebGLUniformLocation | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let tex: WebGLTexture | null = null;
    if (gl) {
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      uT = gl.getUniformLocation(prog, "uT");
      uBox = gl.getUniformLocation(prog, "uBox");
      uRes = gl.getUniformLocation(prog, "uRes");
      gl.uniform1i(gl.getUniformLocation(prog, "uMask"), 0);
    }

    const fontAt = (px: number) => `800 condensed ${px}px ${family}`;

    // ---- layout: one line on wide screens, two stacked on narrow ones, filling the width
    const relayout = () => {
      cv.style.width = "0px"; // measure the column without the canvas holding it open
      const cs = getComputedStyle(host);
      const avail = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const wide = avail / window.innerHeight > 1.15;
      const lines = wide ? ["KAETO NDU"] : ["KAETO", "NDU"];
      family = getComputedStyle(document.body).getPropertyValue("--font-bricolage").trim() || "sans-serif";
      mctx.font = fontAt(100);
      const lineW = (l: string) => mctx.measureText(l).width + (l.length - 1) * TRACK * 100;
      const w100 = Math.max(...lines.map(lineW)); // measured at 100px
      size = Math.min((avail / w100) * 100 * 0.995, window.innerHeight * (wide ? 0.46 : 0.3));
      mctx.font = fontAt(size);
      const cap = mctx.measureText("KAETONDU").actualBoundingBoxAscent;
      pad = cap * 0.22; // room above the letters for the stretch
      const gap = size * 0.08;
      glyphs = [];
      let y = pad;
      let width = 0;
      for (const line of lines) {
        const base = y + cap;
        for (let i = 0; i < line.length; i++) {
          if (line[i] === " ") continue;
          const x = mctx.measureText(line.slice(0, i)).width + i * TRACK * size;
          glyphs.push({ ch: line[i], x, w: mctx.measureText(line[i]).width, base, top: y });
        }
        width = Math.max(width, mctx.measureText(line).width + (line.length - 1) * TRACK * size);
        y = base + gap;
      }
      const height = y - gap + size * 0.02;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.style.width = `${Math.ceil(width)}px`;
      cv.style.height = `${Math.ceil(height)}px`;
      cv.style.marginTop = `${-pad}px`;
      cv.width = mask.width = Math.ceil(width * dpr);
      cv.height = mask.height = Math.ceil(height * dpr);
      while (scales.length < glyphs.length) scales.push({ sx: 1, sy: 1 });
      render();
    };

    const drawMask = (c: CanvasRenderingContext2D, color?: string) => {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, mask.width, mask.height);
      c.font = fontAt(size * dpr);
      c.textBaseline = "alphabetic";
      glyphs.forEach((g, i) => {
        const s = scales[i];
        c.setTransform(s.sx, 0, 0, s.sy, (g.x + g.w / 2) * dpr, g.base * dpr);
        c.fillStyle = color ?? `rgb(${(i + 1) * ID_STEP},0,0)`;
        c.fillText(g.ch, (-g.w / 2) * dpr, 0);
      });
      c.setTransform(1, 0, 0, 1, 0, 0);
    };

    function render() {
      if (!gl) {
        const c = cv.getContext("2d"); // no WebGL: plain letters
        if (c) drawMask(c, "#eceef3");
        return;
      }
      drawMask(mctx);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      gl.uniform2f(uRes, cv.width, cv.height);
      const boxes = new Float32Array(32);
      glyphs.forEach((g, i) => {
        boxes.set([(g.x + g.w / 2) * dpr, ((g.top + g.base) / 2) * dpr, g.w * dpr, (g.base - g.top) * dpr], i * 4);
      });
      gl.uniform4fv(uBox, boxes);
      gl.uniform1fv(uT, new Float32Array(clock));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // ---- loop: runs only while a letter plays or springs back
    let raf = 0;
    let last = 0;
    const playing = (i: number, now: number) => i === hovered || now < playUntil[i];
    const busy = (now: number) =>
      glyphs.some((_, i) => playing(i, now)) || scales.some((s) => gsap.isTweening(s) || s.sx !== 1 || s.sy !== 1);
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      glyphs.forEach((_, i) => {
        if (playing(i, now)) clock[i] += dt;
      });
      render();
      raf = busy(now) ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (raf || still) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const back = (s: Scale) =>
      gsap.to(s, { sx: 1, sy: 1, duration: 1.3, ease: "elastic.out(1, 0.28)", overwrite: "auto", onUpdate: kick });
    const stretch = (s: Scale, k: number) =>
      gsap.to(s, { sy: 1 + 0.2 * k, sx: 1 - 0.07 * k, duration: 0.35, ease: "power3.out", overwrite: "auto", onUpdate: kick });

    const local = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return { px: e.clientX - r.left, py: e.clientY - r.top };
    };
    const hit = (px: number, py: number) =>
      glyphs.findIndex((g) => px >= g.x - size * 0.02 && px <= g.x + g.w + size * 0.02 && py >= g.top && py <= g.base + size * 0.04);

    const stretched = new Set<number>();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const { px, py } = local(e);
      hovered = hit(px, py);
      glyphs.forEach((g, i) => {
        const dx = (px - (g.x + g.w / 2)) / (g.w * 0.9);
        const dy = (py - (g.top + g.base) / 2) / ((g.base - g.top) * 0.75);
        const k = Math.exp(-(dx * dx) - dy * dy * 0.6);
        if (k > 0.06) {
          stretched.add(i);
          stretch(scales[i], k);
        } else if (stretched.delete(i)) back(scales[i]);
      });
      kick();
    };
    const onLeave = () => {
      hovered = -1;
      stretched.forEach((i) => back(scales[i]));
      stretched.clear();
      kick();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      const { px, py } = local(e);
      const i = hit(px, py);
      if (i < 0) return;
      playUntil[i] = performance.now() + 2600;
      gsap.to(scales[i], {
        sy: 1.18,
        sx: 0.94,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: kick,
        onComplete: () => back(scales[i]),
      });
      kick();
    };

    let alive = true;
    document.fonts.ready.then(() => alive && relayout());
    const ro = new ResizeObserver(() => relayout());
    ro.observe(host);
    if (!still) {
      if (fine) {
        cv.addEventListener("pointermove", onMove);
        cv.addEventListener("pointerleave", onLeave);
      }
      cv.addEventListener("pointerdown", onDown);
    }
    return () => {
      alive = false;
      ro.disconnect();
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerdown", onDown);
      gsap.killTweensOf(scales);
    };
  }, [reduce]);

  return (
    <section
      ref={wrap}
      aria-label="Kaeto Ndu"
      className="relative px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-14 lg:pt-36"
    >
      <h1 className="sr-only">Kaeto Ndu</h1>
      <canvas ref={canvas} aria-hidden className="block max-w-full touch-manipulation" />

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-10">
        <p className="max-w-[34ch] text-[clamp(1.25rem,2.1vw,1.9rem)] font-medium leading-[1.15] tracking-[-0.015em] text-ink [text-wrap:balance]">
          Building the apps I <span className="serif">wish</span> existed.
        </p>
        <a
          href="#work"
          className="group hidden items-center gap-3 self-start sm:inline-flex text-sm text-muted transition-colors hover:text-ink sm:self-auto"
        >
          Selected work
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5">
            <path d="M7 1v12M2 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
