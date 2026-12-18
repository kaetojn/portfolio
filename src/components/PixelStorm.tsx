"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { createFrame, clearFrame, createFx, composite } from "@/lib/pixelfx/core/fx.js";
import * as storm from "@/lib/pixelfx/fx/pixel-storm.js";

const W = 320;
const H = 180;
// the effect covers the screen by this time, then reveals what's underneath
const COVERED = 0.36;
// the site palette, dark to bright, around the one electric blue
const SITE_BLUES = ["#07080b", "#0d1a4a", "#1f3fb0", "#3366ff", "#6f96ff", "#c8d6ff", "#ffffff"];

export type StormHandle = {
  /** Play from a viewport point. onCovered runs once the screen is fully covered. */
  play(x: number, y: number, onCovered: () => void): void;
};

/**
 * The pixel-storm transition, drawn live into a 320x180 canvas scaled up over the viewport with crisp pixels.
 * The canvas covers the viewport like object-fit: cover, so the click point is mapped through the crop.
 */
export const PixelStorm = forwardRef<StormHandle>(function PixelStorm(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runId = useRef(0);

  useImperativeHandle(ref, () => ({
    play(x, y, onCovered) {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) {
        onCovered();
        return;
      }
      const id = ++runId.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(vw / W, vh / H);
      const offX = (W * scale - vw) / 2;
      const offY = (H * scale - vh) / 2;
      const ox = Math.min(1, Math.max(0, (x + offX) / (W * scale)));
      const oy = Math.min(1, Math.max(0, (y + offY) / (H * scale)));

      const frame = createFrame(W, H);
      const img = new ImageData(W, H);
      const fx = createFx(storm, { ox, oy, seed: 3 + (id % 7), palette: SITE_BLUES });
      let last = performance.now();
      let covered = false;
      canvas.style.visibility = "visible";

      const tick = (now: number) => {
        if (id !== runId.current) return;
        // cap the step so a dropped frame doesn't skip the cover
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        fx.update(dt);
        clearFrame(frame);
        fx.draw(frame, undefined);
        composite(frame, img.data, null);
        ctx.putImageData(img, 0, 0);
        if (!covered && fx.t >= COVERED) {
          covered = true;
          onCovered();
        }
        if (fx.done()) {
          ctx.clearRect(0, 0, W, H);
          canvas.style.visibility = "hidden";
          return;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full object-cover"
      style={{ imageRendering: "pixelated", visibility: "hidden" }}
    />
  );
});
