@AGENTS.md

# CLAUDE.md

Guidance for Claude Code in this repository.

## Project

MCBIOS 2027 conference site (`2027.mcbios.com`): Next.js App Router, daisyUI + Tailwind v4, Yarn 4. Same org as the main MCBIOS site (`522ab88a-5093-43ae-bea9-313d630233d5`); backed by the Conference Suite (`../conf_suite/suite`, canonical host `https://www.conferencesuite.net`). Sibling: the main site `../mcbios`. **No server secrets here**: anon key + user JWT only.

## Commands

`yarn dev` (webpack: Turbopack's dev CSS pipeline fails on daisyUI's `@scope` output with a 500, `next build` is fine), `yarn build`, `yarn lint`, `yarn test` (vitest, `src/**`), `yarn test:e2e` (Playwright + axe in `e2e/`, Chromium; first run: `npx playwright install chromium`).

## Where things stand / where to pick up

**Canonical plan: `../conf_suite/suite/docs/sdk-roadmap.md`.** Find the first unchecked milestone, do it, tick the checkbox and note the commit. The SDK now lives in its own repo (`../conf_suite/sdk`, packages `@conferencesuite/core`, `/react`, `/ui`, `/next`; public surface in its `docs/public-api.md`). **This site adopted the published packages and `src/suite/` is gone** (sdk #36); the SDK is the source of truth, so a fix to auth, registration or the schedule goes into the SDK repo, never back into this site.

Rules for using the SDK:
1. Import from the package roots (`@conferencesuite/ui`, `/core`, `/react`); deep imports are internal until 1.0. Only `src/suite.config.ts` reads the suite's environment variables and builds the `SuiteConfig` passed to the components. It holds the org's **short name** (`NEXT_PUBLIC_ORG`, from Conference Suite > Settings) and the suite's address; the org id and the Supabase URL and key are looked up from the suite at startup, so `NEXT_PUBLIC_ORG_ID`, `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUB_KEY` are not used any more (delete them from `.env.local` and the host).
2. Tailwind must scan the SDK's classes: `@source "../../node_modules/@conferencesuite/ui/dist"` in `src/app/globals.css`. The UI needs the peers already installed here (`@ark-ui/react`, `@stripe/stripe-js`, `lucide-react`).
3. Sessions use the SDK's `@supabase/ssr` (0.12.7, its own dependency) with `@supabase/supabase-js` 2.119.2 as a peer; the main site must write the same cookie format, so bump `../mcbios` to the same versions before relying on the shared sign-in between the two (client bumps follow the soapbox rewrite).
4. Database-first: the suite keeps rules (registration guards, limits, paid state, invariants) in Postgres functions and triggers; the SDK renders the answer (`windowOpen`, `my_membership`, the catalog). This repo makes **no database changes**: a missing rule is requested in the suite, then consumed through the SDK. See the suite's `CLAUDE.md`, "Database-first".
5. Accessibility ratchet: a page ships only with axe + keyboard tests passing. `e2e/a11y.spec.ts` scans every page in light and dark (dark is the default theme; light is the navbar toggle) for WCAG 2.x A/AA violations. Add new pages to its `PAGES` list. Theme colors in `globals.css` are contrast-checked (text on both base colors >= 4.5:1), so check a new color before adding it.
6. Adoption status (2026-12-16): on the published SDK `0.5.x` with `@supabase/supabase-js` 2.120.0 (it replaces the 2.119.2 named in 3). Earlier (2026-12-04), on `0.4.0` (short-name config since 0.2.0; 0.4.0 signs file uploads through the suite and PUTs to R2, and `uploadFiles` takes `formId`, no `storage`; this site doesn't call it directly). Install, `tsc` and `yarn build` pass; Chromium e2e is 77/77. The Firefox/WebKit notes below date from 0.2.0 and were not re-run. Firefox (dev server) had 6 failures: five axe specs that time out waiting for network idle (the dev server's HMR stream keeps pages busy) and the shared-cookie spec (`a.mcbios.test` doesn't resolve without hosts entries); the same kinds appeared on 0.1.0, and the old code was not re-run to prove they predate this change. WebKit/Safari runs were skipped by the owner's decision. The shared sign-in cookie check across sites was marked done by the owner without being run.

## Tracking work

Open work is tracked as GitHub issues in the `conferencesuite` org: [SDK roadmap](https://github.com/orgs/conferencesuite/projects/1) (repo `conferencesuite/sdk`) for anything in the SDK or this site's adoption of it, and [Suite todo](https://github.com/orgs/conferencesuite/projects/2) (repo `conferencesuite/suite`) for suite-side work. Before changing a feature, search for its issue (`gh issue list -R conferencesuite/sdk --search "<words>" --state all`); when you finish, close it with a comment and the commit (and tick the roadmap item); when you find new work or need a decision, open an issue with a milestone and labels and add it to the project. **No personal data or customer and conference names in issues** (say "the main client site"). The full rules are in the suite's `CLAUDE.md`, "Tracking work". **Work isn't done until the paperwork is:** before reporting something finished, update the docs it touches (this file, the suite's `todo.md` and `docs/sdk-roadmap.md` changelog) and close or comment on the issues it affects, in the same session, and say in the report what was and wasn't updated.

## Schedule (M3c)

`/schedule` is the SDK's `SchedulePage` (`@conferencesuite/ui`) over its schedule core (fetch with ETag, filters, agenda sync, time zones, theme) and the `useSchedule`/`useAgenda` hooks. Everything comes from the suite's `GET /api/schedule` (published sessions only, speakers without emails, plus the org's `timezone` and `theme`); admins build it in the suite dashboard. Things to keep true:
- **A day is a date in the schedule's zone** (the SDK's schedule time helpers, mirroring the suite's `schedule-time.ts`; same fixtures in both test suites). Never group by the UTC date.
- **"My schedule" is local-first** (`cs:agenda:<org>` in localStorage) and, signed in, synced through `GET/PUT /api/schedule/me` with a 3-way merge (`mergeAgenda`), so removals and adds on either side both survive. Overlaps are flagged only among the sessions you picked.
- **Theme** arrives as `--cs-*` CSS variables on the schedule wrapper (`themeVars`, which accepts only `#rrggbb`); `ui/scheduleClasses.ts` falls back to the site's daisyUI tokens, so no theme means the schedule follows the site. Colors from the network are never put in a style unless they pass `safeColor`/`themeVars`.
- **Layout:** day-by-room grid at `lg` and up, agenda list below (`useMediaQuery`), print layout (`print:` classes, `window.print()`), `prefers-reduced-motion` honored in `globals.css`. The grid is rooms as labelled lists with a roving tabindex (arrows between sessions, Enter opens, B bookmarks); buttons get their accessible name from their visible content (axe `label-content-name-mismatch`).
- e2e: `e2e/schedule.spec.ts` mocks the suite (axe on grid, agenda, dialog, themes; keyboard; signed-in sync; print; other time zone). `yarn test:e2e` can't start its server while a `yarn dev` of this repo is running (Next locks `.next`): stop it, or run from a copy. `/sessions` in `a11y.spec.ts` never reaches network idle while a dev suite is running on the `NEXT_PUBLIC_SUITE_URL` host (its HMR stream keeps the iframe busy).

## Conventions

- Proposal form: **`/sessions` currently links to the interim Google Form** (`SESSION_PROPOSAL_URL` in `src/lib/site.ts`, since 2026-12-12; the native form's e2e tests in `e2e/proposals.spec.ts` are skipped). To switch back, render the SDK's `ProposalForm` in `SubmitPanel` again (see commit `30674c8`). `/sessions` also shows a signed-in person their own native entry and its earlier versions (`components/YourProposal.tsx`, the SDK's `EntryHistory`), and nothing to anyone else. Native form: the suite's public form, rendered natively by the SDK's `ProposalForm` (`NEXT_PUBLIC_PROPOSAL_FORM_ID`; fields from `GET /api/form`, submit with the Bearer token when signed in, guest details otherwise, so account holders can submit). An email that has an account must sign in first (`account_exists`). File fields render natively (SDK 0.3.0+; checked with the suite when picked, uploaded through signed URLs after the answers are saved, with a retry for failed files). Only a payment field falls back to a link to `suiteFormUrl`; editing a submitted proposal also links out. `formId` may be the form's id or short name. No iframes.
- Sign-in is shared with the main site through a cookie on the org's base domain (`NEXT_PUBLIC_COOKIE_DOMAIN`, or derived from the org's `base_url`); it only applies on hosts inside that domain.
- The suite's CORS allows an org's `base_url` and any subdomain (https only; `http://localhost` in dev).
