"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { projectBySlug, type Project } from "@/data/projects";
import { ContactLinks } from "./Contact";
import { Hero } from "./Hero";
import { PixelStorm, type StormHandle } from "./PixelStorm";
import { ProjectView } from "./ProjectView";
import { WorkCards } from "./WorkCards";

const slugFromPath = (path: string) => projectBySlug(path.match(/^\/work\/([^/]+)/)?.[1])?.slug ?? null;

export function Portfolio({ initialSlug = null }: { initialSlug?: string | null }) {
  const [openSlug, setOpenSlug] = useState<string | null>(initialSlug);
  const storm = useRef<StormHandle>(null);
  const reduce = useReducedMotion();
  // whether the open project's history entry is one we pushed (so Close can go back instead of pushing "/")
  const pushed = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const busy = useRef(false);
  const project = projectBySlug(openSlug);

  // Back / Forward
  useEffect(() => {
    const onPop = () => {
      pushed.current = false;
      setOpenSlug(slugFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // lock page scroll under the project view
  useEffect(() => {
    if (!project) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [project]);

  // the pixel wipe only plays when a project is opened from its tile; Next and Close cross-fade
  const transition = useCallback(
    (x: number, y: number, swap: () => void, wipe = false) => {
      if (busy.current) return;
      if (reduce || !wipe) {
        swap();
        return;
      }
      busy.current = true;
      storm.current?.play(x, y, () => {
        swap();
        window.setTimeout(() => (busy.current = false), 450);
      });
    },
    [reduce],
  );

  const open = useCallback(
    (p: Project, x: number, y: number, wipe = false) => {
      if (!openSlug) returnFocus.current = document.activeElement as HTMLElement | null;
      transition(x, y, () => {
        setOpenSlug(p.slug);
        if (openSlug) window.history.replaceState(null, "", `/work/${p.slug}`);
        else {
          window.history.pushState(null, "", `/work/${p.slug}`);
          pushed.current = true;
        }
      }, wipe);
    },
    [openSlug, transition],
  );

  const close = useCallback(
    (x?: number, y?: number) => {
      transition(x ?? window.innerWidth / 2, y ?? window.innerHeight / 2, () => {
        setOpenSlug(null);
        if (pushed.current) window.history.back();
        else window.history.replaceState(null, "", "/");
        pushed.current = false;
        requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true }));
      });
    },
    [transition],
  );

  return (
    <>
      <header className="glass fixed inset-x-0 top-0 z-40 border-b border-line">
        <nav className="flex items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12" aria-label="Main">
          <a href="#top" className="text-sm font-medium tracking-[-0.01em] text-ink">
            Kaeto Ndu
          </a>
          <ContactLinks
            className="flex items-center gap-5 text-sm sm:gap-7"
            linkClass="text-muted transition-colors hover:text-ink"
          />
        </nav>
      </header>

      <main id="top" inert={project ? true : undefined}>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="scroll-mt-16 px-5 pb-24 pt-16 sm:px-8 lg:px-12 lg:pb-36 lg:pt-24">
          <h2 id="work-title" className="display mb-10 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none lg:mb-14">
            Selected work
          </h2>
          <WorkCards onOpen={(p, x, y) => open(p, x, y, true)} />
        </section>

        <footer className="border-t border-line px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-28">
          <p className="display max-w-[14ch] text-[clamp(3rem,7vw,6rem)] leading-[0.85]">
            Have an idea worth <span className="serif font-normal tracking-normal">building</span>?
          </p>
          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <ContactLinks
              className="flex flex-wrap gap-x-8 gap-y-3 text-xl"
              linkClass="text-ink underline decoration-line underline-offset-[0.3em] transition-colors hover:text-blue-bright hover:decoration-blue-bright"
            />
            <p className="text-sm text-muted">© 2026 Kaeto Ndu</p>
          </div>
        </footer>
      </main>

      <AnimatePresence mode="wait">
        {project && <ProjectView key={project.slug} project={project} onClose={close} onOpen={open} />}
      </AnimatePresence>

      <PixelStorm ref={storm} />
    </>
  );
}
