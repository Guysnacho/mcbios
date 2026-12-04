import type { Page, Route } from "@playwright/test";

/** The suite lives on another origin from the site, so every mocked route answers CORS. */
export const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };

export const json = (route: Route, status: number, body: unknown = {}) =>
  route.fulfill({ status, contentType: "application/json", headers: CORS, body: JSON.stringify(body) });

/** The short name the site is configured with (`NEXT_PUBLIC_ORG`, set in playwright.config.ts). */
export const TEST_ORG = "example";

/** What `GET /api/org/by-name/{name}` answers: the org's public details and the Supabase connection details. */
export const ORG = {
  id: "00000000-0000-4000-8000-0000000000aa",
  url: "https://example.org",
  name: "Example",
  shortName: "Example",
  shortNameLabel: "Example",
  alias: false,
  timezone: "America/Chicago",
  theme: {},
  currency: "usd",
  supabase: { url: "https://supabase.test", publishableKey: "test-publishable-key" },
};

/** Mock the org lookup (the SDK resolves the org id and Supabase details from the short name). Returns the paths asked for. */
export async function mockOrg(page: Page) {
  const asked: string[] = [];
  await page.route("**/api/org/**", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    asked.push(new URL(req.url()).pathname);
    return json(r, 200, ORG);
  });
  return asked;
}
