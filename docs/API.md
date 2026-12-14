# API Documentation

**rev-add8** is a client-rendered Next.js storefront with **no backend REST, GraphQL, or tRPC API endpoints**.

## Routing & Asset Negotiation

| Route / Pattern | Method | Behavior | Source |
| --- | --- | --- | --- |
| `/` | `GET` | Renders the single-page add8 storefront (`HomePage`) | `src/app/page.tsx` |
| `/our-story` | `GET` | Renders the founder and Governing Council page | `src/app/our-story/page.tsx` |

## Client-Side Interactions (No Network Calls)

- **Cart & Checkout**: Managed in-memory via `Add8Provider` (`src/components/add8-state.tsx`). Clicking checkout displays a confirmation toast and clears/updates client state without calling a payment or order API.
- **Newsletter Form**: `#newsletter-form` validates email format in the browser and renders feedback in `#newsletter-feedback` without submitting to an external mailing list endpoint.
- **Keyword Search**: `#search-input` matches predefined keywords (`searchRoutes` in `src/components/add8-state.tsx`) and scrolls to matching page section anchors (`#essentials`, `#ingredients`, `#why-add8`, `#our-story`, `#how-it-works`, `#faqs`).

## Development-Only Tooling

- **Agentation MCP**: `npm run agentation` starts `agentation-mcp server --host 127.0.0.1` for local UI feedback collection during development when `AGENTATION_ENABLED=true`. This is never active in production builds.
