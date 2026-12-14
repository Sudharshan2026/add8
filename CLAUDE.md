# add8 storefront

Next.js + Tailwind storefront. Project docs: @README.md, @ARCHITECTURE.md, @DESIGN.md, @PRODUCT.md.

## Agent toolkit

The shared toolkit lives in `.agents/` (originally for Codex/Antigravity) and is the source of truth.
Claude Code uses a mirrored copy:

- `.claude/skills/` ← `.agents/skills/`
- `.claude/agents/` ← `.agents/agent/` (subagents)
- `.claude/commands/` ← `.agents/workflows/` (`init` → `/kit-init`, `status` → `/kit-status`, to avoid built-in commands)

Edit files in `.agents/`, then run `node .claude/sync-from-agents.mjs` to refresh `.claude/`.

## Rules

@.agents/rules/universal-rules.md
@.agents/rules/core-protocol.md
@.agents/rules/code-rules.md
@.agents/rules/design-rules.md
@.agents/rules/request-routing.md
@.agents/rules/quick-reference.md

## Project memory

@.agents/memory/MEMORY.md
@.agents/memory/project-conventions.md
@.agents/memory/tech-decisions.md
@.agents/memory/user-preferences.md
@.agents/memory/feedback-history.md

<!-- claude-reflect: learned rules (saved from the band; edit freely) -->
## Learned rules
- Treat the mascot and site images as AI-generated placeholders, not official brand assets; real product images will be provided later.
- Use placeholder photos from the web freely, and note each one in the project so it gets replaced later.
- The site is not final and the product is still in development. Add every placeholder (images, copy, links, policies, features) to `docs/LAUNCH-CHECKLIST.md`, and remind the user of it before any public launch.
<!-- end claude-reflect -->
