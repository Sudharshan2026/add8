# Deployment Documentation

## Environments

- **Local Development**: `npm run dev` (runs `npm run styles` via `predev`, starts Next.js dev server on `http://localhost:3000`).
- **Production Build / Self-Hosted Node**: `npm run build` (runs `npm run styles` via `prebuild`, compiles Next.js app to `.next/`) followed by `npm start`.
- **Vercel Production**: project `rev-add8`, public at https://rev-add8.vercel.app. Next.js is autodetected, so there is no `vercel.json`; `prebuild` generates `public/add8.css` during the Vercel build. `.vercelignore` keeps mockups, PDFs, `docs/`, `artifacts/`, `tests/` and agent-toolkit folders out of the upload.

## Deploying to Vercel

`rev-add8.vercel.app` is a preview for the team and the client, not the public launch. Before connecting a real domain or announcing the site, every item in [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) must be done.

1. Deploy from `master` only, after every feature branch is merged (`git branch --no-merged master` prints nothing) and the working tree is clean.
2. Run the quality gates below.
3. Deploy: `vercel --prod` (the folder is linked through `.vercel/project.json`, which is gitignored).
4. Check: `vercel ls rev-add8` shows the new deployment as Ready, and `https://rev-add8.vercel.app` returns 200 with the current copy (for example "Infinite Possibilities" in the 7 Essentials band).
5. Roll back if needed: `vercel rollback` returns production to the previous deployment.

## Required Environment Variables

See `.env.example`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `AGENTATION_ENABLED` | `true` (local `.env`) | Enables the `DevAgentation` toolbar in `development` mode only (`false` or unset hides it). |

No production secrets or API keys are required.

## Build & Release Steps

1. Install dependencies cleanly: `npm ci`
2. Run quality gates:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run build`
3. Start the production server (`npm start`) and optionally verify visual parity with `npm run verify:reference`.

## CDN & Caching Considerations

- `next.config.ts` has no rewrites or custom headers; images are served from `public/assets/` and `public/media/` by their own paths.
- `public/add8.css` and `public/fonts/*` are static assets served from `public/`.

## Rollback & Monitoring

- Roll back by redeploying the previous Git commit / build artifact and running `npm ci && npm run build && npm start`.
- Verify health by requesting `GET /` (HTTP 200) and confirming `/add8.css` and `/assets/*` load without 404s.
