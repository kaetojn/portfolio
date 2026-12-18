"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { projects, type Project } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
    <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** The full-screen project view: big demo, blurb, stack, Live and Code. Esc or Close goes back. */
export function ProjectView({
  project,
  onClose,
  onOpen,
}: {
  project: Project;
  onClose: (x?: number, y?: number) => void;
  onOpen: (p: Project, x: number, y: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, project.slug]);

  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { type: "spring" as const, bounce: 0, duration: 0.8, delay: 0.12 + d },
        };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
    >
      <div className="glass sticky top-0 z-10 flex items-center justify-between border-b border-line px-5 py-3 sm:px-8 lg:px-12">
        <span className="text-sm text-muted">
          Kaeto Ndu <span className="mx-2 text-line">/</span> <span className="text-ink">{project.name}</span>
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={(e) => onClose(e.clientX || undefined, e.clientY || undefined)}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-[rgb(111_150_255/0.5)] active:scale-[0.97]"
        >
          Close
          <kbd className="font-mono text-[10px] text-muted">ESC</kbd>
        </button>
      </div>

      <article className="mx-auto max-w-[1400px] px-5 pb-24 pt-8 sm:px-8 lg:px-12 lg:pt-12">
        <motion.div {...rise(0)} className="frame mx-auto overflow-hidden rounded-[20px]"
          style={{ aspectRatio: "16 / 10", maxWidth: "max(20rem, calc((100svh - 13rem) * 1.6))" }}
        >
          <DemoVideo slug={project.slug} eager />
        </motion.div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          <motion.header {...rise(0.06)} className="lg:col-span-7">
            <h2 id="project-title" className="display text-[clamp(3.2rem,8vw,6rem)] leading-[0.85]">
              {project.name}
            </h2>
            <p className="serif mt-4 text-2xl text-muted">{project.kind}</p>
          </motion.header>

          <motion.div {...rise(0.12)} className="lg:col-span-5">
            <p className="max-w-[62ch] text-lg leading-relaxed text-ink/90">{project.blurb}</p>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Built with">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgb(51_102_255/0.7)] transition-[background-color,transform] hover:bg-[#4775ff] active:scale-[0.97]"
              >
                Live site <Arrow />
              </a>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-ink transition-[border-color,transform] hover:border-[rgb(111_150_255/0.5)] active:scale-[0.97]"
                >
                  GitHub <Arrow />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-6 py-3 text-sm text-muted">
                  Code private
                </span>
              )}
            </div>
            {project.gated && <p className="mt-4 text-sm text-muted">{project.gated} on the live app.</p>}
          </motion.div>
        </div>

        <div className="mt-24 border-t border-line pt-8">
          <button
            type="button"
            onClick={(e) => onOpen(next, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2)}
            className="group flex w-full items-baseline justify-between gap-6 text-left"
          >
            <span className="text-sm text-muted">Next project</span>
            <span className="display text-[clamp(2.2rem,5vw,4rem)] transition-colors group-hover:text-blue-bright">
              {next.name}
            </span>
          </button>
        </div>
      </article>
    </motion.div>
  );
}
