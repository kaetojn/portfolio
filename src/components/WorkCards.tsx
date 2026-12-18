"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { projects, type Project } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";

// unequal rhythm on wide screens: big + small, small + big, then one full-width
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];
// the small cards stretch at lg to match their big partner's height, so each pair's bottoms line up
const FRAME = ["aspect-[16/10]", "aspect-[4/3.4] lg:aspect-auto lg:flex-1", "aspect-[4/3.4] lg:aspect-auto lg:flex-1", "aspect-[16/10]", "aspect-[21/9]"];

export function WorkCards({ onOpen }: { onOpen: (p: Project, x: number, y: number) => void }) {
  const reduce = useReducedMotion();
  // tiles rest on a still frame; a tile's demo plays only while it's hovered or focused
  const [live, setLive] = useState<string | null>(null);
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
      {projects.map((p, i) => (
        <motion.li
          key={p.slug}
          className={`${SPANS[i % SPANS.length]} lg:flex`}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", bounce: 0, duration: 0.9 }}
        >
          <button
            type="button"
            onClick={(e) => onOpen(p, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2)}
            className="group flex w-full flex-col text-left"
            onPointerEnter={(e) => e.pointerType === "mouse" && setLive(p.slug)}
            onPointerLeave={() => setLive((s) => (s === p.slug ? null : s))}
            onFocus={() => setLive(p.slug)}
            onBlur={() => setLive((s) => (s === p.slug ? null : s))}
            aria-label={`Open ${p.name}`}
          >
            <div
              className={`frame relative overflow-hidden rounded-[18px] transition-[border-color,transform] duration-500 ease-out-expo group-hover:border-[rgb(111_150_255/0.45)] group-active:scale-[0.985] ${FRAME[i % FRAME.length]}`}
            >
              <div className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]">
                <DemoVideo slug={p.slug} active={live === p.slug} />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="display inline-flex items-center gap-3 text-[clamp(2rem,3.4vw,3rem)] leading-none">
                {p.name}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 12 12"
                  aria-hidden
                  className="-translate-x-1 opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </h3>
              <p className="serif text-lg text-muted">{p.kind}</p>
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.06em] text-muted">{p.stack.join("  ·  ")}</p>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
