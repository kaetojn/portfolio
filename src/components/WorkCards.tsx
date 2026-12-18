"use client";

import { motion, useReducedMotion } from "motion/react";
import { projects, type Project } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";

// unequal rhythm on wide screens: big + small, small + big, then one full-width
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];
// the small cards stretch at lg to match their big partner's height, so each pair's bottoms line up
const FRAME = ["aspect-[16/10]", "aspect-[4/3.4] lg:aspect-auto lg:flex-1", "aspect-[4/3.4] lg:aspect-auto lg:flex-1", "aspect-[16/10]", "aspect-[21/9]"];

export function WorkCards({ onOpen }: { onOpen: (p: Project, x: number, y: number) => void }) {
  const reduce = useReducedMotion();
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
            aria-label={`Open ${p.name}`}
          >
            <div
              className={`frame relative overflow-hidden rounded-[18px] transition-[border-color,transform] duration-500 ease-out-expo group-hover:border-[rgb(111_150_255/0.45)] group-active:scale-[0.985] ${FRAME[i % FRAME.length]}`}
            >
              <div className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]">
                <DemoVideo slug={p.slug} />
              </div>
              <span className="glass absolute bottom-4 right-4 inline-flex translate-y-1 items-center gap-2 rounded-full px-4 py-2 text-sm text-ink opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                Open project
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="display text-[clamp(2rem,3.4vw,3rem)] leading-none">{p.name}</h3>
              <p className="serif text-lg text-muted">{p.kind}</p>
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.06em] text-muted">{p.stack.join("  ·  ")}</p>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
