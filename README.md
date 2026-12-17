# MCBIOS Main Conference Site

[![Netlify Status](https://api.netlify.com/api/v1/badges/e4477398-f378-49cb-99ec-b2b506e0c1dd/deploy-status)](https://app.netlify.com/sites/mcbios/deploys)

The MCBIOS society site: events, membership, forms, member dashboard and conference registration. Built with Next.js (App Router) Tailwind 4 (with daisyUI) and Ark UI for the interactive parts. Palette by [Realtime Colors](https://www.realtimecolors.com/?colors=100217-f4f2f1-ae2a0f-bfd9d0-764091&fonts=Poppins-DM%20Sans).

This site is a client of the [Conference Suite](https://www.conferencesuite.net). It holds **no** Stripe secret key and **no** Supabase service-role key: it talks to Supabase with the anon key + the signed-in user's JWT (RLS applies), and everything that needs server power goes through suite endpoints.

## Getting started

```bash
cp .env.template .env.local   # fill in the values below
yarn dev                      # http://localhost:3000
yarn build                    # production build (webpack)
```

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUB_KEY` | Supabase project (anon key) |
| `NEXT_PUBLIC_ORG` | This conference's short name in the suite (Settings > Short name); the SDK looks up the org id from it |
| `NEXT_PUBLIC_REGISTRATION_FORM_ID` | The suite's registration form (its payment field starts checkout); the same form the `2027` site uses |
| `NEXT_PUBLIC_APP_URL` | This site's origin (must match the org's `base_url` in the suite) |
| `NEXT_PUBLIC_SUITE_URL` | Optional suite override (default `https://www.conferencesuite.net`, `http://localhost:3001` in dev) |
| `NEXT_PUBLIC_COOKIE_DOMAIN` | Optional. The org's base domain (e.g. `mcbios.com`): sites on it and its subdomains (like `2027.mcbios.com`) share one sign-in. Unset = host-only cookies |
| `NEXT_PUBLIC_ANALYTICS_KEY` | Aptabase |

Locally, run the suite on port 3001 and use an org whose `base_url` covers `http://localhost:3000`, or CORS will block the calls.

## How registration works

- **Open/closed, tiers, add-ons and prices come from the suite**, not from code: `GET /api/registration/catalog?org_id=` returns what is on sale (the org's own registration tiers and add-ons, with what is left) plus its registration window. Registration is open only between the org's *registration start date* and *conference date* (set in suite Settings), with an active subscription and something on sale.
- **Checkout:** the suite SDK's `RegistrationForm` (on `/events` and the dashboard) posts to the suite's `/api/stripe/form-checkout` for the form in `NEXT_PUBLIC_REGISTRATION_FORM_ID`; the suite's webhook records the registration. Stripe returns to `/payment?session_id=`.
- **Registered state:** the dashboard reads the suite's `my_membership` (registered this conference, ever registered, tier and add-ons); no dates are worked out here.
- **Dashboard:** a member's registration (the SDK's `RegistrationForm`), their past submissions with each version (`EntryHistory`), and the recordings. Running the conference (members, registrations, content, promotions) happens in the suite; admins get a link there.
- **Auth:** email-first sign-in/up through the suite (`/api/auth`), cross-org accounts are synced on login.

## Deploy

Netlify, on merge to `main`. Deploy order when the suite schema changes: apply the migration, deploy the suite, then this site.
