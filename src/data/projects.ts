// Every project on the site. Add one entry (newest first) and drop its demo files in public/media:
//   public/media/<slug>.mp4   a 6-10 s silent loop, 1600x1000 or similar 16:10
//   public/media/<slug>.jpg   its first frame, used as the poster and for reduced motion

export type Project = {
  slug: string;
  name: string;
  /** What it is, in a few words. */
  kind: string;
  year: number;
  /** Two or three sentences: what it does and why it's interesting. */
  blurb: string;
  stack: string[];
  liveUrl: string;
  /** null when the repo is private. */
  repoUrl: string | null;
  /** Shown beside the Live button when the app needs a sign-in. */
  gated?: string;
};

export const projects: Project[] = [
  {
    slug: "taxy",
    name: "Taxy",
    kind: "Canadian tax checklist",
    year: 2026,
    blurb:
      "An accountant's line of questioning, free and private. An adaptive interview works out what applies to you, lists the slips to gather and the credits to claim, and gives a ranged estimate. Nothing leaves your device; the AI helper only ever sees a de-identified summary.",
    stack: ["Next.js", "TypeScript", "Claude API", "Zod"],
    liveUrl: "https://taxy-phi.vercel.app",
    repoUrl: null,
  },
  {
    slug: "round-table",
    name: "The Round Table",
    kind: "Hidden-role party game",
    year: 2026,
    blurb:
      "A Traitors-style game for in-person game nights, with no referee. Each phone holds its player's secret role while a TV carries the drama. Players join by QR code; timers, votes, murders and shields run themselves, and no secret ever reaches the wrong screen.",
    stack: ["React", "TypeScript", "Durable Objects", "WebSockets"],
    liveUrl: "https://round-table.kaetojn.workers.dev",
    repoUrl: null,
  },
  {
    slug: "all-for-one",
    name: "All For One",
    kind: "Fitness tracker with an AI coach",
    year: 2026,
    blurb:
      "A diet and fitness tracker whose coach is your own Claude. Workouts, weight and food log in a tap; Claude reads them through a connector and adjusts the plan, the calorie target and the meals, leaving a note for every change it makes.",
    stack: ["Cloudflare Workers", "MCP", "Claude", "PWA"],
    liveUrl: "https://all-for-one.kaetojn.workers.dev",
    repoUrl: "https://github.com/kaetojn/All-For-One",
    gated: "Sign-in required",
  },
  {
    slug: "plan-a",
    name: "Plan A",
    kind: "Planner for the type A",
    year: 2026,
    blurb:
      "For the person who writes the itinerary. A timeline for every day with travel and free time worked out, suggestions that fit the gaps, a checklist and a running budget, shared by link. Web, iOS and Android from one codebase.",
    stack: ["React", "Capacitor", "Cloudflare Workers", "Claude API"],
    liveUrl: "https://plan-app.ca",
    repoUrl: "https://github.com/kaetojn/Event-Planner",
  },
  {
    slug: "couple-budget",
    name: "Couple Budget",
    kind: "Shared money for two",
    year: 2026,
    blurb:
      "Budgeting built around two partners, not one account holder. Each partner uploads their statements, Claude categorises every transaction, and the app shows the month against budget, a fair settle-up, which paycheque covers which bill, and net worth.",
    stack: ["React", "TypeScript", "Cloudflare Workers", "Claude API"],
    liveUrl: "https://kaetojn.github.io/couple-budget/",
    repoUrl: "https://github.com/kaetojn/couple-budget",
    gated: "Passcode required",
  },
];

export const media = (slug: string) => ({ video: `/media/${slug}.mp4`, poster: `/media/${slug}.jpg` });

export const projectBySlug = (slug: string | null | undefined) => projects.find((p) => p.slug === slug) ?? null;
