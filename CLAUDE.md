# CLAUDE.md

Guidance for Claude Code in this repository.

## Project

MCBIOS main conference site: Next.js (App Router, `--webpack`), Chakra UI v3 + Tailwind, Supabase (`@supabase/ssr`), Zustand + SWR, Aptabase. Yarn 4 (no npm). Deployed on Netlify. Sibling repos: the Conference Suite (`../conf_suite/suite`) and the Soapbox test-bench (`../conf_suite/soapbox`, same architecture), and the new `../2027` site.

## Commands

`yarn dev` (3000), `yarn build`, `yarn lint`, `yarn generate` (Supabase types; or copy the suite's `src/types/database.types.ts` to `lib/supabase/types.ts`).

## Architecture rules

- **No server secrets here.** Anon key + user JWT only; no service-role client, no Stripe secret key. Anything needing server power goes through the suite (`getBaseServiceURL()` in `lib/common.ts`, canonical host `https://www.conferencesuite.net`: browsers won't follow redirects on CORS preflights).
- **Database-first, in the suite only.** This repo makes **no database changes** and adds no rules: a missing rule is requested in the suite and consumed here (the SDK, later). Rules and rails (registration guards, plan/quota limits, paid state, member invariants) live in the suite's Postgres functions, triggers and RLS, not in this site's code. Don't add new client-side copies of such logic: read the answer (suite endpoints or RLS-readable views/RPCs such as `my_membership`) and render it. The old `lib/paid.ts` is gone; the window labels in `lib/registration.ts` only word what the suite's catalog already decided (see the suite's `CLAUDE.md`, "Database-first").
- **Registration is tiers and add-ons, driven by the suite** and rendered by the SDK's `RegistrationForm` (`components/ConferenceRegistration.tsx` on `/events`, and the dashboard's registration card): details, the form's questions, tiers, add-ons, access code, then Stripe embedded checkout, with open/closed/full/already-registered decided by the suite. Stripe returns to `/payment?session_id=` (the SDK's `PaymentStatus`, `app/payment/page.tsx`); `/payment/[id]` stays for return URLs already issued. `lib/registration.ts` (`useRegistrationCatalog`, `registrationPhase`, `useRegistrationStatus`) is only for CTA wording (home, membership, plans) from `GET /api/registration/catalog`; `lib/catalog.ts` has its shapes. There are no roles: an org names its own tiers. Don't add price IDs, "coming soon" flags or env toggles. The registration form id is `NEXT_PUBLIC_REGISTRATION_FORM_ID` (`suite.config.ts`). Tests: `e2e/registration.spec.ts`.
- **Payments:** the SDK posts to the suite's `POST /api/stripe/form-checkout` (Bearer token when signed in); the suite holds the places and its webhook records the payment. `@stripe/*` browser packages only; no Stripe secret key here.
- **Public forms:** `/forms/<form id>` (`app/forms/[id]/page.tsx`) renders any public suite form natively with the SDK's `ProposalForm` (no embeds or iframes); a form with a payment field falls back to a link to the suite. Link to it from wherever a form is announced; the id comes from the suite. Test in `e2e/registration.spec.ts`.
- **Registered state:** read `my_membership` (`authFetcher` in `lib/swrFetchers.ts`): `paid_this_cycle`, `ever_registered` (recordings stay available to anyone who has ever registered), the tier, state and add-ons. There is no payment date and no role any more (removed 2026-12-04): never work "paid" out from dates and never cache it. A registration bank transfer that hasn't arrived is `pending`, not paid. Permission is `member.access` (`admin` | `member`). An admin records comps and offline payments, and sees add-on manifests, in the suite's Members page (the admin panel links there).
- **Auth:** the Conference Suite SDK's `AuthProvider` (`components/SuiteProviders.tsx`, config in `suite.config.ts`) and its `AuthDialog`/`AuthNotice` (`@conferencesuite/ui`) replace the old `AuthModal`. Open the dialog anywhere with `useAuth().open("signin" | "signup")`; success lands on `/dashboard`. The SDK handles the suite's `GET /api/auth/[org_id]?email=` answers (200 sign in or sign up, 404 sign up, 406 an account from another organization: sign in, then `PUT /api/auth` adds it here) and shows an error when linking fails. `components/AuthListener.tsx` copies `my_membership` access into the user store. Covered by `e2e/auth.spec.ts` (keyboard and axe).
- **Shared sign-in:** `NEXT_PUBLIC_COOKIE_DOMAIN` (e.g. `mcbios.com`) makes the Supabase session cookie cover subdomains (`lib/supabase/cookie-domain.ts`, used by the browser, server and proxy clients). It only applies on hosts inside that domain, and the browser client clears old host-only auth cookies once (members sign in again one time). Same rule as the suite's CORS: an org's `base_url` covers its subdomains.
- Keep `lib/supabase/types.ts` identical to the suite's generated types.
- `NEXT_PUBLIC_ORG_ID` is the org in the suite (new MCBIOS org `522ab88a-5093-43ae-bea9-313d630233d5`); `NEXT_PUBLIC_APP_URL` must match that org's `base_url` or CORS fails.
- Server components can't import `lib/common.ts` (it pulls a client hook); inline the suite URL as `app/payment/[id]/page.tsx` does.

## SDK adoption (in progress)

`@conferencesuite/*` ^0.2.0 is installed; `suite.config.ts` holds the config (`NEXT_PUBLIC_ORG` = the org's short name, `MCBIOS-2027`) and `SuiteAuth` is mounted in `app/layout.tsx` next to the Chakra provider. Nothing renders from it yet. `app/suite.css` is the SDK's stylesheet only: no Tailwind preflight, utilities generated only for the SDK's own classes (`source(none)` + `@source` on `node_modules/@conferencesuite/ui/dist`), daisyUI's global base excluded; the rest of the site stays Chakra. `lib/supabase/client.ts` uses `isSingleton: false`: `@supabase/ssr` otherwise shares one browser client per page, and the SDK needs its own. Tests: `yarn test:e2e` (Playwright, suite mocked in `e2e/support/mock.ts`). Installing the SDK needs `YARN_NPM_MINIMAL_AGE_GATE=0` until the packages are older than the age gate.

## Conventions

Chakra dark mode via `_dark` props, e.g. `color={{ base: "gray.800", _dark: "gray.100" }}`; brand red `#800000`/`red.700`. Page-view analytics via `PageViewTracker` + `Events` in `lib/constants.ts`. Videos/content upload still writes directly via the anon client under RLS.

## Tracking work

Open work is tracked as GitHub issues in the `conferencesuite` org: [SDK roadmap](https://github.com/orgs/conferencesuite/projects/1) (repo `conferencesuite/sdk`; this site's adoption items carry the `adoption` label) and [Suite todo](https://github.com/orgs/conferencesuite/projects/2) (repo `conferencesuite/suite`). Before changing a feature, search for its issue (`gh issue list -R conferencesuite/sdk --search "<words>" --state all`); when you finish, close it with a comment and the commit; when you find new work or need a decision, open an issue with a milestone and labels and add it to the project. **No personal data or customer and conference names in issues.** The full rules are in the suite's `CLAUDE.md`, "Tracking work". **Work isn't done until the paperwork is:** before reporting something finished, update the docs it touches (this file, the suite's `todo.md` and `docs/sdk-roadmap.md` changelog) and close or comment on the issues it affects, in the same session, and say in the report what was and wasn't updated. This repo is public: nothing private goes in a commit message either.

## Roadmap: SDK extraction

Auth, registration and paid-state logic here is the source being ported into a shared SDK (first built in `../2027/src/suite/`, then extracted to a package, with this site as the second consumer). **Canonical plan: `../conf_suite/suite/docs/sdk-roadmap.md`** (milestones M0-M5; tick the checkbox when you finish one). Until M4, keep the logic here working and don't restructure it; when porting, fix the a11y gaps listed in M1 rather than copying them (links without `href`, unlabeled icon buttons, no Enter on the email step, toast-only status). Chakra is being phased out in favour of Tailwind + Ark UI, page by page, only behind passing axe/keyboard tests.
