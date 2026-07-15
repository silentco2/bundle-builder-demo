# Wyze Bundle Builder

A React prototype of a multi-step security-system bundle builder with a live review panel,
rebuilt from the provided Figma design.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build (dist/)
npm run preview    # serve the production build
npm test           # data sanity check (seeded totals match the design)
```

## Stack

- **React 19 + Vite** — no router, no state library needed.
- **Tailwind CSS v4** — design tokens (colors, font) live in `@theme` in `src/index.css`.
- **React Context** (`src/context/BuilderContext.jsx`) — single global store for quantities,
  active variants, selected plan, open accordion step, and derived review lines/totals.
- **Data-driven** — everything renders from `src/data/products.json` (steps, products,
  variants, plan, shipping, financing). No per-product markup.

## How it works

- **Accordion** — 4 steps, step 1 open on load. Collapsed steps show a chevron
  (plus the "N selected" count on mobile, matching the mobile frame); the open step shows
  "N selected" with an up-chevron. "Next: …" advances.
- **Variants** — each color variant has its own quantity (`productId:variantId` keys).
  The card's stepper is bound to the active chip; switching chips switches which count the
  stepper shows/edits. Every variant with qty > 0 appears as its own review line
  (labelled with its color only when several variants of the same product are present).
- **Review panel** — fully derived from state; steppers there edit the same quantities,
  so card and panel stay in sync in both directions. Totals are computed in integer cents.
- **Persistence** — "Save my system for later" writes the state to `localStorage`;
  on load, a saved state (if any) is restored exactly, otherwise the seeded design state loads.
- **Checkout** — placeholder confirmation message (per the brief).

## Decisions & tradeoffs

- **Price inconsistency in the design.** The Figma card for Wyze Cam Pan v3 shows
  $39.98 → $34.98, but the review panel shows $57.98 → $47.98 *for qty 2* — a $28.99 → $23.99
  unit price. Those can't both come from one unit price. I used the review-panel prices so all
  the visible math (total $187.89, compare $238.81, savings $50.92) is coherent and matches
  the design exactly. The card therefore shows $28.99 → $23.99 instead of the design's values.
- **Assets.** The Figma file is view-only (no export, no dev mode), so product photos come
  from Wyze's public CDN — they're the same renders the design uses. The typeface is
  **Gilroy** (Wyze's brand font, confirmed via wyze.com CSS); its woff2 files are bundled for
  demo fidelity only — Gilroy is a commercial font licensed to Wyze, not for production reuse.
  Line icons and the "100% satisfaction" stamp are hand-recreated SVGs; colors were matched
  visually against high-zoom captures of the design, since exact values weren't inspectable.
- **Steps 2–4 expanded layouts aren't in the Figma** (only step 1 is shown open). Sensors and
  extra protection reuse the step-1 card grid; the plan step gets a simple selectable card in
  the same visual language. Short descriptions for sensor/accessory products are invented,
  as the design only shows their review-panel lines.
- **Sense Hub (Required)** is seeded at qty 1 with disabled steppers, like the design.
- **"N selected"** counts distinct products in the step (matches the design: 2 cameras
  selected with 3 total units).
- **Saving is explicit** (on link click) rather than auto-persist, matching the brief's
  configure → save → leave → return flow. The saved state also restores which accordion step
  was open.
- **No backend** — the brief marks it a bonus; a local JSON keeps the clean-clone setup to
  `npm install && npm run dev`.

## Not finished / known gaps

- The variant chips use a mint "active" border per the design; the brief said not to worry
  about selected-chip styling, so it hasn't been pixel-tuned.
- Icons are close recreations, not exports (view-only file).
- `Save 12%` on Cam Pan v3 is kept from the design even though $28.99 → $23.99 is ~17% off —
  another artifact of the design's price inconsistency (see above).
