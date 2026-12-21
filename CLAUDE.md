# Signature Spares Trading — website

Goal: a distinctive, credible company website. Not a templated, "AI-made" page. Every design decision goes through the skills below, in this order.

## Design skill pipeline

| Stage | Skill | What it is used for here |
|---|---|---|
| 1. Brief | `impeccable` → `init` | Writes `PRODUCT.md`: what the business sells, who buys, tone, real facts. Nothing is designed before this exists. |
| 2. Direction | `frontend-design` | Commit to one clear aesthetic point of view (type, colour, material, mood) before any code. |
| | `ui-ux-pro-max` | Search its palettes, font pairings and UX guidelines as *input* to the direction (`python scripts/search.py "<industry> <keywords>" --design-system`). Treat results as candidates, not the answer. |
| | `impeccable` → `shape` / new-work | Turns the direction into `DESIGN.md`, the single source of truth for tokens and components. |
| 3. Build | `design-taste-frontend` | Page plan by business kind, section rhythm, real photographs, hero entrance, dealt moments, hover layer. |
| | `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions` | Code quality, component APIs and page transitions (Next.js / React). |
| | `ui-styling` | shadcn/ui + Tailwind primitives for forms, dialogs and tables, restyled to `DESIGN.md`. Never stock-looking. |
| 4. Check | `impeccable` hook (automatic) | Flags slop patterns on every UI edit and in an end-of-turn deep pass. Fix real findings; never ignore to pass. |
| | taste-skill gate (automatic Stop hook) | Browser check at 1440 / 1024 / 768 / 390. |
| | `impeccable` → `critique`, `audit`, `polish` | Before calling any page done. |
| | `web-design-guidelines`, `writing-guidelines` | Final UI and copy review. |
| 5. Ship | `deploy-to-vercel`, later `vercel-optimize` | Deploy, then tune with real traffic data. |

Not used for the site itself unless asked: `banner-design`, `slides`, `design`, `brand`, `design-system` (slide tooling), `vercel-react-native-skills`.

## When skills disagree

Precedence, highest first:

1. The user's explicit instructions.
2. Real business facts the user supplies (names, products, contact details, photos). taste-skill house rule 9 (placeholder `.example` contacts, no real phone formats) applies **only** until real details are given; real client details are used as given.
3. `PRODUCT.md` and `DESIGN.md`. All tokens live in `DESIGN.md` / one CSS token file; skills feed it and never create parallel token systems.
4. `design-taste-frontend` house rules.
5. Everything else.

## Banned defaults

- No purple/blue gradient heroes, gradient text, glow shadows, glassmorphism-by-default, or emoji icons.
- No Inter/Roboto/system-font-by-default. Type is chosen on purpose in stage 2.
- No generic stock "handshake" or "business people" imagery. Show the actual parts, stock, warehouse and people where possible.
- No invented claims, stats, testimonials or certifications. Ask for real ones or leave the slot out.

## Environment notes

- Skills live in `~/.claude/skills` (global). Windows: call impeccable via `~/.claude/skills/impeccable/scripts/impeccable.cmd`.
- `ui-ux-pro-max`, `ui-styling` and `design` scripts need Python 3 on PATH.
- Chrome is installed, which the taste-skill gate and impeccable screenshots use.
