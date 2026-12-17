import AxeBuilder from "@axe-core/playwright";
import { type Page, type Route, expect, test } from "@playwright/test";

const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
const json = (route: Route, status: number, body: unknown = {}) =>
  route.fulfill({ status, contentType: "application/json", headers: CORS, body: JSON.stringify(body) });

const ORG = { id: "o", url: "https://mcbios.com", name: "MCBIOS", shortName: "example", shortNameLabel: "MCBIOS", alias: false, timezone: "America/Chicago", theme: {}, currency: "usd", supabase: { url: "https://supabase.test", publishableKey: "test-publishable-key" } };
const USER = { id: "22222222-2222-2222-2222-222222222222", aud: "authenticated", role: "authenticated", email: "grace@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
const SESSION = { access_token: "member-token", token_type: "bearer", expires_in: 3600, refresh_token: "ref", user: USER };

const version = (n: number, title: string) => ({
  version: n, current: n === 2, saved_at: `2026-12-0${n}T12:00:00Z`, files: [], data: [{ id: "q-title", title: "Session title", value: title }],
});

async function mockSuite(page: Page, versions: unknown[]) {
  const asked: string[] = [];
  await page.route("**/api/org/**", (r) => json(r, 200, ORG));
  await page.route("**/api/auth/**", (r) =>
    r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, { authed: true }),
  );
  await page.route("**/api/form/history**", (r) => {
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    asked.push(r.request().headers().authorization ?? "");
    return json(r, 200, { versions });
  });
  await page.route(/\/auth\/v1\/token/, (r) => json(r, 200, SESSION));
  await page.route(/\/auth\/v1\/user/, (r) => json(r, 200, USER));
  await page.route("**/rest/v1/**", (r) => (r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, [])));
  return asked;
}

async function signIn(page: Page) {
  await page.goto("/sessions");
  await page.getByRole("button", { name: "Sign in" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Email").fill("grace@example.com");
  await page.keyboard.press("Enter");
  await dialog.getByLabel("Password", { exact: true }).fill("secret1");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toHaveCount(0);
}

test("a signed-in person sees their proposal and its earlier versions", async ({ page }) => {
  const asked = await mockSuite(page, [version(2, "Weaving numbers, revised"), version(1, "Weaving numbers")]);
  await signIn(page);
  const mine = page.getByRole("region", { name: "Your proposal" });
  await expect(mine.getByText("Weaving numbers, revised")).toBeVisible();
  await mine.getByText(/^Version 1,/).press("Enter");
  await expect(mine.getByText("Weaving numbers", { exact: true })).toBeVisible();
  expect(asked[0]).toBe("Bearer member-token");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    const results = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  }
});

test("a guest sees no history and the suite is not asked", async ({ page }) => {
  const asked = await mockSuite(page, [version(1, "Someone else's")]);
  await page.goto("/sessions");
  await expect(page.getByRole("heading", { name: "Ready to submit?" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Your proposal" })).toHaveCount(0);
  expect(asked).toEqual([]);
});
