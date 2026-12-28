# Chaos Lab ⚡

A playful, polished web application built around a single central button that triggers unpredictable, entertaining interactions. Press it. See what happens.

**Live demo:** _not yet deployed — see Development below._

---

## What it is

Chaos Lab is two things simultaneously:

1. **A product** — a genuinely entertaining single-page experience with 15 randomised chaos effects, particle explosions, visual glitches, scrambled text, and a persistent press counter.
2. **An engineering experiment** — a playground for developing a semi-autonomous GitHub development ecosystem using GitHub Actions, Dependabot, and AI-assisted issue triage.

---

## Stack

| Concern | Choice | Reason |
|---|---|---|
| Language | TypeScript 5.6 | End-to-end type safety with zero overhead |
| Build tool | Vite 6 | Sub-second HMR, minimal config, first-class TS |
| Runtime deps | **Zero** | The whole app is vanilla TS + CSS — no framework |
| Testing | Vitest 3 + jsdom | Same config as Vite, fast, native ESM |
| Linting | ESLint 9 + typescript-eslint | Flat config, strict rules |
| CI | GitHub Actions | Free for public repos, integrates with everything |
| Dependency updates | Dependabot | Weekly grouped PRs |
| Deployment target | Vercel (free tier) | Zero-config, preview URLs per PR |

Zero production dependencies — the entire app ships as a single ~12 kB JS file.

---

## Project structure

```
chaos-lab/
├── src/
│   ├── effects/
│   │   ├── catalogue.ts   # All 15 chaos effects + weighted picker
│   │   ├── particles.ts   # Canvas particle burst engine
│   │   ├── types.ts       # Shared interfaces
│   │   └── utils.ts       # Pure helpers (randomBetween, scrambleText, …)
│   ├── ui/
│   │   ├── log.ts         # Event log DOM module
│   │   ├── render.ts      # HTML template + DOM helpers
│   │   └── stats.ts       # localStorage-persisted press counter
│   ├── main.ts            # Application bootstrap and button handler
│   └── style.css          # Design tokens, layout, animations, effects
├── tests/
│   ├── setup.ts           # Vitest global setup (rAF polyfill)
│   ├── catalogue.test.ts
│   ├── log.test.ts
│   ├── particles.test.ts
│   ├── render.test.ts
│   ├── stats.test.ts
│   └── utils.test.ts
├── public/
│   └── favicon.svg
├── .github/
│   ├── workflows/
│   │   ├── ci.yml         # Typecheck → lint → test → build on every PR
│   │   └── preview.yml    # Signals preview-ready after CI on PRs
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   └── feature_request.yml
│   ├── CODEOWNERS
│   ├── dependabot.yml
│   └── pull_request_template.md
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.test.json
├── vite.config.ts
└── eslint.config.js
```

---

## Chaos effects

| Effect | Description |
|---|---|
| Chromatic Overload | Floods the screen with cycling random colours |
| Seismic Event | Shakes the entire interface |
| Detonation | Particle burst explosion from the button |
| Button Escape | The button tries to flee across the screen |
| Text Scramble | Scrambles the label into error messages |
| Gravity Flip | Flips the interface upside down |
| Matrix Rain | Katakana character rain across a canvas overlay |
| Dimension Warp | Pulsing scale + rotation distortion |
| Pixel Dissolve | Blur/brightness dissolve filter |
| Message Incoming | Logs a cryptic message from the void |
| Colour Invert | Instant full-page colour inversion |
| Strobe Light | Brief background strobe |
| Supersized | Enlarges the button briefly |
| Count Flash | Highlights the chaos counter |
| Silence | Nothing happens. The cruelest chaos. |

Effects are weighted — common effects fire more often than rare ones. 15% of presses trigger two simultaneous effects; 3% trigger three.

---

## Development

### Prerequisites

- Node.js 22+ (matches CI)
- npm 10+

### Setup

```bash
git clone https://github.com/chaos-lab/chaos-lab.git
cd chaos-lab
npm install
```

### Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at http://localhost:5173 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run typecheck` | TypeScript type check (no emit) |
| `npm run lint` | ESLint check |
| `npm run lint:fix` | ESLint auto-fix |
| `npm run validate` | Full validation: typecheck + lint + test + build |

Run `npm run validate` before every PR. CI runs the same pipeline.

---

## Architecture

### Effects engine

Each effect is a plain object implementing the `Effect` interface:

```ts
interface Effect {
  id: string;
  name: string;
  description: string;
  weight: number;
  execute: (ctx: EffectContext) => void | Promise<void>;
}
```

`EffectContext` injects the button element, canvas, container, and label callbacks so effects remain decoupled from the DOM structure.

`maybeStackEffects()` rolls weighted random picks and occasionally returns multiple effects to run in parallel.

### Persistence

Press counts and per-effect tallies are stored in `localStorage` under the key `chaos-lab:stats`. The module is pure and testable — it never touches the DOM.

### Canvas overlay

The particle system renders into a full-viewport canvas overlay that sits above all other content. It is hidden (`display: none`) when idle and shown only during active particle bursts. The matrix rain effect also uses this canvas.

---

## Testing

62 unit tests across 6 test files. All pure logic is tested; DOM-dependent effects are covered via jsdom.

```
Tests  62 passed (62)
Files   6 passed (6)
```

Coverage targets: `src/effects/`, `src/ui/`.

---

## GitHub automation

### CI pipeline (`.github/workflows/ci.yml`)

Runs on every push to `main`/`develop` and every PR:

1. TypeScript type check
2. ESLint
3. Vitest
4. Vite production build
5. Upload build artefact

### Preview deployments

Connect the repo to Vercel via the [Vercel GitHub App](https://vercel.com/docs/deployments/git/vercel-for-github). Vercel automatically creates preview URLs for every PR once CI passes.

### Dependabot

Weekly grouped PRs for npm packages, monthly updates for GitHub Actions. Groups: `dev-tools` (eslint, vitest, vite, typescript).

### Adding a new chaos effect

1. Write the effect function in `src/effects/catalogue.ts`.
2. Add an entry to the `effects` array with a unique `id`, `name`, `description`, `weight`, and `execute`.
3. Add CSS animation classes to `style.css` if needed.
4. Open a PR — CI validates everything automatically.

---

## Contributing

1. Fork the repo and create a branch from `main`.
2. Run `npm run validate` to confirm everything passes.
3. Submit a PR using the template — it asks for a brief description and confirms `validate` passed.

Bug reports and feature requests use structured GitHub Issue templates.

---

## Licence

MIT — see [LICENSE](./LICENSE).
