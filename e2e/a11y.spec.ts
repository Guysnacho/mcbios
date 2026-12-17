import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { json, mockOrg } from "./support/mock";

/** Every page passes axe in both themes, and the site's own menus work from the keyboard. */

const ROUTES = [
  "/",
  "/bylaws",
  "/events",
  "/forms",
  "/leadership",
  "/membership",
  "/membership/reset",
  "/confirm",
  "/publications",
  "/payment?session_id=cs_test_x",
];

async function open(page: Page, route: string, theme: "light" | "dark" = "light") {
  await mockOrg(page);
  await page.route("**/api/registration/catalog**", (r) =>
    json(r, 200, {
      currency: "usd",
      stripeAccount: "acct_x",
      publishableKey: "pk_test_x",
      subscriptionActive: true,
      registration: { startDate: "2026-01-08", endDate: "2099-01-01", windowOpen: true },
      tiers: [],
      addons: [],
    }),
  );
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  await page.goto(route);
  await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
}

for (const theme of ["light", "dark"] as const) {
  for (const route of ROUTES) {
    test(`${route} has no axe violations (${theme})`, async ({ page }) => {
      test.setTimeout(90_000);
      await open(page, route, theme);
      // the theme and any entrance animation must have settled before colours are measured; the retry covers
      // the dev server reloading a page the first time it compiles it
      await expect(async () => {
        await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)));
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("nextjs-portal").analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      }).toPass({ timeout: 30_000 });
    });
  }
}

test("the mobile menu opens, traps focus and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page, "/bylaws");
  const trigger = page.getByRole("button", { name: "Open Navigation" });
  const dialog = page.getByRole("dialog", { name: "Navigation" });
  await expect(async () => {
    await trigger.press("Enter");
    await expect(dialog).toBeVisible({ timeout: 1000 });
  }).toPass();
  for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  await expect(dialog.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the event tabs move with the arrow keys", async ({ page }) => {
  await open(page, "/events");
  const first = page.getByRole("tab", { name: "Upcoming Events" });
  const second = page.getByRole("tab", { name: "Career Development" });
  await expect(async () => {
    await first.focus();
    await page.keyboard.press("ArrowRight");
    await expect(second).toHaveAttribute("aria-selected", "true", { timeout: 1000 });
  }).toPass();
  await expect(page.getByAltText("Career Development Series")).toBeVisible();
});
