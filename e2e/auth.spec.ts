import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";
import { CORS, json, mockOrg } from "./support/mock";

/**
 * Sign-in through the SDK's dialog (@conferencesuite/ui AuthDialog), opened from the Chakra nav. The suite and
 * Supabase are mocked; each step runs axe on the dialog and the keyboard paths are exercised.
 */

const USER = {
  id: "11111111-1111-1111-1111-111111111111",
  aud: "authenticated",
  role: "authenticated",
  email: "ada@example.com",
  app_metadata: {},
  user_metadata: {},
  created_at: "2026-01-01T00:00:00Z",
};
const SESSION = { access_token: "tok", token_type: "bearer", expires_in: 3600, refresh_token: "ref", user: USER };

type Mock = { emailStatus: number; authed?: boolean; signedUpWithSession?: boolean; signupIdentities?: unknown[] };

async function mockBackend(page: Page, m: Mock) {
  const calls = { elevate: [] as { headers: Record<string, string>; body: unknown }[], signup: [] as unknown[], reset: 0, signedIn: false };
  await mockOrg(page);
  await page.route("**/api/auth/**", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    if (req.method() === "PUT") {
      calls.elevate.push({ headers: req.headers(), body: req.postDataJSON() });
      return json(r, 201, { message: "ok" });
    }
    return m.emailStatus === 200 ? json(r, 200, { authed: m.authed ?? true }) : json(r, m.emailStatus, { message: "x" });
  });
  await page.route("**/api/auth", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    calls.elevate.push({ headers: req.headers(), body: req.postDataJSON() });
    return json(r, 201, { message: "ok" });
  });
  await page.route(/\/auth\/v1\/token/, (r) => {
    calls.signedIn = true;
    return json(r, 200, SESSION);
  });
  await page.route(/\/auth\/v1\/signup/, (r) => {
    calls.signup.push(r.request().postDataJSON());
    return json(r, 200, m.signedUpWithSession ? SESSION : { ...USER, ...(m.signupIdentities ? { identities: m.signupIdentities } : {}) });
  });
  await page.route(/\/auth\/v1\/recover/, (r) => {
    calls.reset++;
    return json(r, 200, {});
  });
  await page.route(/\/auth\/v1\/user/, (r) => (r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, USER)));
  await page.route(/\/auth\/v1\/logout/, (r) => r.fulfill({ status: 204, headers: CORS }));
  // This site reads the member's permission from my_membership once signed in
  await page.route(/\/rest\/v1\/rpc\/my_membership/, (r) =>
    r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, [{ access: "member", paid_this_cycle: false, registration_open: true, registration_id: null, tier_id: null, tier_name: null, registration_status: null, addons: [] }]),
  );
  // The dashboard reads the member's own row with the old client (single object)
  await page.route(/supabase\.test\/rest\/v1\/member/, (r) =>
    r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, { user_id: USER.id, org_id: "o", access: "member", fname: "Ada", lname: "Lovelace", institution: "MIT" }),
  );
  // Whatever else the dashboard asks Supabase for after sign-in
  await page.route(/supabase\.test\/rest\/v1\/(?!rpc\/my_membership|member)/, (r) => (r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 200, [])));
  return calls;
}

/** axe on the SDK's dialog (the Chakra nav behind it has its own, older, gaps) */
async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).include('[role="dialog"]').withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(
    results.violations.map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(" ")}: ${n.any[0]?.message ?? n.failureSummary}`) })),
  ).toEqual([]);
}

async function openSignIn(page: Page) {
  await page.goto("/bylaws");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByRole("dialog", { name: "Sign in" })).toBeVisible();
  // Not keyed on the name: it changes with the mode (sign in / create account / reset)
  return page.getByRole("dialog");
}

async function signIn(page: Page, dialog: ReturnType<Page["getByRole"]>) {
  await dialog.getByLabel("Email").fill("ada@example.com");
  await page.keyboard.press("Enter");
  await dialog.getByLabel("Password", { exact: true }).fill("secret1");
  await page.keyboard.press("Enter");
}

test.describe("sign in", () => {
  test("email, then password, then signed in and sent to the dashboard (axe on every step)", async ({ page }) => {
    await mockBackend(page, { emailStatus: 200, authed: true });
    const dialog = await openSignIn(page);
    await expect(dialog.getByLabel("Email")).toBeFocused();
    // The SDK's utilities must beat Chakra's reset (`* { padding: 0 }`): the CSS layer order in app/suite.css
    expect(await dialog.getByRole("button", { name: "Continue" }).evaluate((b) => getComputedStyle(b).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)");
    await expectNoViolations(page);

    await dialog.getByLabel("Email").fill("ada@example.com");
    await page.keyboard.press("Enter");
    await expect(dialog.getByLabel("Password", { exact: true })).toBeFocused();
    await expect(dialog.getByRole("status")).toContainText("Email verified");
    await expectNoViolations(page);

    // Signing in lands on /dashboard, as the old modal did. The dev server's own proxy checks the session
    // against a Supabase that is not there in this test and bounces back to /, so assert the navigation.
    const toDashboard = page.waitForRequest((r) => new URL(r.url()).pathname === "/dashboard");
    await dialog.getByLabel("Password", { exact: true }).fill("secret1");
    await page.keyboard.press("Enter");
    await toDashboard;
    await expect(page.getByRole("dialog")).toHaveCount(0);
    // The nav's account menu appears once my_membership answered
    await expect(page.getByRole("button", { name: "Account menu" })).toBeVisible();
  });

  test("the password can be shown, and the toggle says what it does", async ({ page }) => {
    await mockBackend(page, { emailStatus: 200 });
    const dialog = await openSignIn(page);
    await dialog.getByLabel("Email").fill("ada@example.com");
    await page.keyboard.press("Enter");
    const toggle = dialog.getByRole("button", { name: "Show password" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(dialog.getByRole("button", { name: "Hide password" })).toHaveAttribute("aria-pressed", "true");
  });

  test("an unregistered email stays on step one with an announced error", async ({ page }) => {
    await mockBackend(page, { emailStatus: 404 });
    const dialog = await openSignIn(page);
    await dialog.getByLabel("Email").fill("new@example.com");
    await page.keyboard.press("Enter");
    await expect(dialog.getByRole("alert")).toContainText("not registered");
    await expect(dialog.getByLabel("Email")).toBeVisible();
    await expectNoViolations(page);
  });

  test("a bad email is caught inline before any request", async ({ page }) => {
    const calls: string[] = [];
    page.on("request", (r) => r.url().includes("/api/auth/") && calls.push(r.url()));
    await mockBackend(page, { emailStatus: 200 });
    const dialog = await openSignIn(page);
    await dialog.getByLabel("Email").fill("nope");
    await page.keyboard.press("Enter");
    await expect(dialog.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
    await expect(dialog.getByText("Enter a valid email address")).toBeVisible();
    expect(calls).toEqual([]);
    await expectNoViolations(page);
  });

  test("an account from another organization (406) is explained, then linked after sign-in", async ({ page }) => {
    const calls = await mockBackend(page, { emailStatus: 406 });
    const dialog = await openSignIn(page);
    await dialog.getByLabel("Email").fill("ada@example.com");
    await page.keyboard.press("Enter");
    await expect(dialog.getByRole("status")).toContainText("another organization");
    await expectNoViolations(page);
    await dialog.getByLabel("Password", { exact: true }).fill("secret1");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect.poll(() => calls.elevate.length).toBe(1);
    expect(calls.elevate[0].body).toMatchObject({ token: "tok" });
  });
});

test.describe("sign up", () => {
  test("the nav's Sign Up opens the create-account form; then confirm-your-email", async ({ page }) => {
    const calls = await mockBackend(page, { emailStatus: 404 });
    await page.goto("/bylaws");
    await page.getByRole("button", { name: "Sign Up" }).click();
    const dialog = page.getByRole("dialog", { name: "Create your account" });
    await expect(dialog).toBeVisible();
    await dialog.getByLabel("Email").fill("new@example.com");
    await page.keyboard.press("Enter");
    await expect(dialog.getByLabel("Given name")).toBeFocused();
    await expectNoViolations(page);
    await dialog.getByLabel("Given name").fill("Ada");
    await dialog.getByLabel("Family name").fill("Lovelace");
    await dialog.getByLabel("Institution").fill("MIT");
    await dialog.getByLabel("Choose a password").fill("secret123");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("status").filter({ hasText: "Check your email" })).toBeVisible();
    expect(calls.signup[0]).toMatchObject({ email: "new@example.com", data: { fname: "Ada", lname: "Lovelace", institution: "MIT" } });
  });
});

test("reset: sends a link and announces it", async ({ page }) => {
  const calls = await mockBackend(page, { emailStatus: 200 });
  const dialog = await openSignIn(page);
  await dialog.getByRole("button", { name: "Forgot your password?" }).click();
  await expect(page.getByRole("dialog", { name: "Reset your password" })).toBeVisible();
  await expectNoViolations(page);
  await dialog.getByLabel("Email").fill("ada@example.com");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "reset link" })).toBeVisible();
  expect(calls.reset).toBe(1);
});

test.describe("keyboard and focus", () => {
  test("opens from the keyboard, traps focus, and Escape returns focus to the button", async ({ page }) => {
    await mockBackend(page, { emailStatus: 200 });
    await page.goto("/bylaws");
    const trigger = page.getByRole("button", { name: "Sign In" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(page.getByRole("dialog", { name: "Sign in" })).toBeVisible();
    await expect(dialog.getByLabel("Email")).toBeFocused();
    for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("log out from the nav menu signs the SDK out", async ({ page }) => {
    await mockBackend(page, { emailStatus: 200 });
    const dialog = await openSignIn(page);
    await signIn(page, dialog);
    const menu = page.getByRole("button", { name: "Account menu" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("menuitem", { name: "Log Out" }).click();
    await expect(page.getByRole("status").filter({ hasText: "signed out" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
  });
});

test("the dialog has no violations in the dark theme either", async ({ page }) => {
  await mockBackend(page, { emailStatus: 406 });
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.goto("/bylaws");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Sign In" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Email").fill("ada@example.com");
  await page.keyboard.press("Enter");
  await expect(dialog.getByRole("status")).toContainText("another organization");
  await expectNoViolations(page);
});

test("/membership?registration=1 opens the create-account dialog for a visitor", async ({ page }) => {
  await mockBackend(page, { emailStatus: 404 });
  await page.goto("/membership?registration=1");
  await expect(page.getByRole("dialog", { name: "Create your account" })).toBeVisible();
  await expectNoViolations(page);
});
