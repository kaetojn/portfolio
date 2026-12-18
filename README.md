# Kaeto Ndu — portfolio

The newest things I've designed and built. Next.js (App Router), Tailwind CSS v4, GSAP and Motion, deployed on Vercel.

## Run it

```bash
npm install
npm run dev
```

## Contact details live in env vars

The email address and LinkedIn URL are never in the code or the HTML:

| Variable | What it is |
|---|---|
| `CONTACT_EMAIL` | Returned by `POST /api/contact/email` only when the Email button is clicked |
| `LINKEDIN_URL` | `GET /api/contact/linkedin` redirects to it |
| `SITE_URL` | Optional, the public URL for social previews |

Locally, put them in `.env.local` (gitignored). On Vercel, set them under Project → Settings → Environment Variables.

## Add or change a project

1. Add an entry to `src/data/projects.ts` (slug, name, kind, year, blurb, stack, live URL, repo URL or `null` for private).
2. Put a silent looping demo at `public/media/<slug>.mp4` and a poster frame at `public/media/<slug>.jpg` (1440×900 works well).
3. The hero name plays `public/media/reel.mp4`, a cut of the demos. Rebuild it when the line-up changes.

Demos were recorded from the real apps with sample data only.

## Credits

The project-opening transition is an effect authored with [pixelfx](https://github.com/patch-gg/pixelfx) by Hugo Duprez (MIT). Its licence and notice are in `src/lib/pixelfx/`.
