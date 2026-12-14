# Security Documentation

## Authentication & Authorization

**rev-add8** is a public marketing and storefront application with no user accounts, login flows, roles, or protected routes.

## Secrets Management

- No API keys, database credentials, or third-party tokens are used by the application.
- `.env` is excluded from Git via `.gitignore`; `.env.example` contains only `AGENTATION_ENABLED=true`.

## Threat Model & Controls

- **Dev Tooling Exposure**: `DevAgentation` in `src/app/layout.tsx` is strictly gated by `process.env.NODE_ENV === "development" && process.env.AGENTATION_ENABLED === "true"`, preventing it from rendering in production.
- **Client-Side Inputs**: Search (`#search-input`) and newsletter (`#newsletter-email`) inputs are handled purely in React state without `dangerouslySetInnerHTML`, `eval`, or database queries.
- **External Links**: Outbound links (e.g., `https://www.pugazhvi.com/` in `src/components/site-footer.tsx`) should retain `rel="noopener noreferrer"` when opening in a new tab.
- **Dependencies**: Keep Next.js, React, Playwright, and dev dependencies up to date and audit via `npm audit` before production releases.

## Logging & Incident Response

- No server-side PII or payment data is collected or logged.
- In development, `artifacts/agentation-server.log` and `artifacts/agentation-server.err.log` store local Agentation server logs and should not be committed if they contain local environment details.
