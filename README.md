# rev-add8

Next.js and React storefront for **add8** (ADD8 Nutraceuticals / Pugazhvi), recreating the [add8 storefront](https://add8.pugazhvi.com/) with brand documentation aligned to [Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf).

> **Not launched.** The site is not final and the product is still in development. Work through the [launch checklist](docs/LAUNCH-CHECKLIST.md) (placeholder images, label values, legal pages, social links, payments) before the site goes public.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run build` and `npm start` for the production build. The `predev` and `prebuild` hooks compile `src/app/globals.css` into `public/add8.css`. Run `npm run styles` after editing styles or utility classes while the dev server is open.

The cart, checkout confirmation, keyword search, and newsletter validation run in the browser, matching the reference frontend. Cart state resets on reload.

## Deploy

Production runs on Vercel as project `rev-add8`: [rev-add8.vercel.app](https://rev-add8.vercel.app). Deploy from `master` with `vercel --prod` after the quality checks pass. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
```

## Send Agentation feedback to Codex

Set `AGENTATION_ENABLED=true` in `.env` to show the desktop dev toolbar. Set it to `false` to hide it. Restart the dev server after changing the setting.

Run `npm run agentation` in a second terminal alongside the dev server. Open the desktop dev preview, enable feedback mode in the toolbar, and leave a note on an element. The toolbar syncs notes to the local Agentation server. Codex connects through the workspace's `.codex/config.toml`. Open a fresh Codex session in this workspace to load the connection, then ask it to list pending Agentation feedback.

Hallmark is installed as a workspace skill in `.agents/skills/hallmark`.

## Verify against the reference

With the app running at port 3000 and Google Chrome installed, run `npm run verify:reference`. Playwright tests the responsive layout and replays desktop and mobile viewport interactions. It writes screenshots, pixel diffs, and a JSON report to `artifacts/frontend-parity/`. Use `ADD8_REFERENCE_URL` and `ADD8_LOCAL_URL` to select different capture targets.

The recorded comparison used a pinned reference snapshot because the live CDN served two stylesheet revisions during testing. To use the same baseline, extract the delivered snapshot, run `node server.mjs` in its directory, and set `ADD8_REFERENCE_URL` to `http://127.0.0.1:3101/`.

## Documentation

- [Design system](DESIGN.md) (with sidecar [.impeccable/design.json](.impeccable/design.json))
- [Product context](PRODUCT.md)
- [Brand guidelines](docs/BRAND.md) (from [Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf))
- [Product requirements](docs/PRD.md)
- [Technical requirements](docs/TRD.md)
- [API](docs/API.md)
- [Database](docs/DATABASE.md)
- [Architecture decisions](docs/DECISIONS.md)
- [Hero design reviews](docs/hero-mockups.md)
- [Launch checklist](docs/LAUNCH-CHECKLIST.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](docs/SECURITY.md)
- [Testing](docs/TESTING.md)
- [Architecture](ARCHITECTURE.md)
- [Project structure](PROJECT_STRUCTURE.md)
- [Changelog](CHANGELOG.md)
