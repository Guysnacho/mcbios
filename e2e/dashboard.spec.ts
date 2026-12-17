import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import USER from "./support/user.json";
import { ORG, json, mockOrg } from "./support/mock";

const FORM = "22222222-2222-2222-2222-222222222222";

async function signIn(page: Page, access: "admin" | "member") {
  const encode = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: USER.id, exp, role: "authenticated" })}.${Buffer.alloc(32, 1).toString("base64url")}`;
  const session = { access_token: token, token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "r", user: USER };
  const value = "base64-" + encode(session);
  // this site's client names the cookie after its Supabase URL, the SDK after the one the org lookup gives
  await page.context().addCookies(["sb-127-auth-token", "sb-supabase-auth-token"].map((name) => ({ name, value, url: "http://localhost:3150" })));

  await mockOrg(page);
  await page.route(/\/auth\/v1\/user/, (r) => json(r, 200, USER));
  await page.route(/\/rest\/v1\/member\b/, (r) => json(r, 200, { user_id: USER.id, fname: "Ada", lname: "Lovelace", access }));
  await page.route(/\/rest\/v1\/rpc\/my_membership/, (r) => json(r, 200, null));
  await page.route(/\/rest\/v1\/submission/, (r) =>
    json(r, 200, [{ form_id: FORM, updated_at: "2026-11-02T10:00:00Z", form: { org_id: ORG.id, meta: { title: "Poster abstract", public: true } } }]),
  );
  await page.route("**/api/form/history**", (r) =>
    json(r, 200, { versions: [{ version: 1, current: true, saved_at: "2026-11-02T10:00:00Z", files: [], data: [{ id: "t", title: "Title", value: "Engines" }] }] }),
  );
  await page.route("**/api/registration/catalog**", (r) =>
    json(r, 200, { currency: "usd", stripeAccount: "acct_x", publishableKey: "pk_test_x", subscriptionActive: true, registration: { startDate: "2099-01-08", endDate: "2099-03-17", windowOpen: false }, tiers: [], addons: [] }),
  );
  await page.route("**/api/videos**", (r) => json(r, 200, { videos: [] }));
}

const violations = async (page: Page) =>
  (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("nextjs-portal").analyze()).violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`,
  );

for (const theme of ["light", "dark"] as const) {
  test(`a member sees their registration and submissions (${theme})`, async ({ page }) => {
    test.setTimeout(90_000);
    await signIn(page, "member");
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: "Ada Lovelace" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Registration", exact: true })).toBeVisible();
    await expect(page.getByText(/registration (opens|isn't)/i).first()).toBeVisible();
    await expect(page.getByText("We couldn't load registration")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Manage in Conference Suite" })).toHaveCount(0);
    await page.getByText("Poster abstract").click();
    await expect(page.getByText("Engines")).toBeVisible();
    expect(await violations(page)).toEqual([]);
  });
}

test("an admin is sent to the suite to run things", async ({ page }) => {
  await signIn(page, "admin");
  await page.goto("/dashboard");
  await expect(page.getByRole("link", { name: "Manage in Conference Suite" })).toHaveAttribute("href", /\/dashboard\/example$/);
});

test("a signed-out visitor is sent home", async ({ page }) => {
  await mockOrg(page);
  await page.goto("/dashboard");
  await expect(page).toHaveURL("http://localhost:3150/");
});
