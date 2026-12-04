import { expect, test } from "@playwright/test";
import { CORS, ORG, TEST_ORG, json, mockOrg } from "./support/mock";

/**
 * The SDK's provider is mounted next to Chakra's (nothing else uses it yet). These check that mounting it is
 * invisible: it asks the suite who the org is, reads a session cookie written by @supabase/ssr, and its CSS
 * cannot restyle the Chakra pages.
 */

test("the SDK resolves the org by its short name", async ({ page }) => {
  const asked = await mockOrg(page);
  await page.goto("/bylaws");
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect(asked[0]).toBe(`/api/org/by-name/${TEST_ORG}`);
});

test("a session cookie in @supabase/ssr's format is read, and left in place", async ({ page, context }) => {
  await mockOrg(page);
  const user = { id: "11111111-1111-1111-1111-111111111111", aud: "authenticated", role: "authenticated", email: "ada@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
  const session = { access_token: "tok-from-cookie", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: "ref", user };
  // The cookie @supabase/ssr 0.12.7 writes: `sb-<project ref>-auth-token`, "base64-" + base64url(JSON)
  await context.addCookies([{ name: "sb-supabase-auth-token", value: "base64-" + Buffer.from(JSON.stringify(session)).toString("base64url"), url: "http://localhost:3150" }]);
  const bearer: string[] = [];
  await page.route(/\/auth\/v1\/user/, (r) => {
    bearer.push(r.request().headers()["authorization"] ?? "");
    return json(r, 200, user);
  });
  await page.route(/\/auth\/v1\/(token|logout)/, (r) => r.fulfill({ status: 204, headers: CORS }));
  await page.goto("/bylaws");
  await expect.poll(() => bearer.length).toBeGreaterThan(0);
  expect(bearer[0]).toBe("Bearer tok-from-cookie");
  expect((await context.cookies()).some((c) => c.name.startsWith("sb-supabase-auth-token"))).toBe(true);
});

test("the SDK's styles do not leak onto the Chakra pages", async ({ page }) => {
  await mockOrg(page);
  await page.goto("/bylaws");
  await page.locator("h1, h2").first().waitFor();
  const leak = await page.evaluate(() => {
    const heading = document.querySelector("h1, h2");
    const sizes = heading ? getComputedStyle(heading).fontSize : "";
    const bodySize = getComputedStyle(document.body).fontSize;
    // daisyUI's global bases (root colour, reset, scrollbar) would show up as rules on :root / [data-theme]
    let rootRules = 0;
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try { rules = sheet.cssRules; } catch { continue; }
      const walk = (list: CSSRuleList) => {
        for (const rule of Array.from(list)) {
          if (rule instanceof CSSStyleRule && /(^|,)\s*(:root|\[data-theme\]):?[^,]*$/.test(rule.selectorText) && rule.style.backgroundColor && /root-bg/.test(rule.style.backgroundColor)) rootRules++;
          if ("cssRules" in rule && (rule as CSSGroupingRule).cssRules) walk((rule as CSSGroupingRule).cssRules);
        }
      };
      walk(rules);
    }
    return { headingBigger: heading ? parseFloat(sizes) > parseFloat(bodySize) : true, rootRules };
  });
  expect(leak.rootRules).toBe(0);
  expect(leak.headingBigger).toBe(true);
});

test("this site's own Supabase client and the SDK's are separate instances", async ({ page }) => {
  // @supabase/ssr shares one browser client per page by default; lib/supabase/client.ts opts out so neither
  // side can take the other's org header or cookie handlers. Without that, the SDK's /auth/v1/user call
  // (carrying the org it resolved) would not happen when this site's client is created first.
  await mockOrg(page);
  const orgHeader: (string | undefined)[] = [];
  await page.route(/\/auth\/v1\/user/, (r) => {
    orgHeader.push(r.request().headers()["org_id"]);
    return json(r, 200, {});
  });
  const user = { id: "11111111-1111-1111-1111-111111111111", aud: "authenticated", role: "authenticated", email: "ada@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
  const session = { access_token: "t", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: "r", user };
  await page.context().addCookies([{ name: "sb-supabase-auth-token", value: "base64-" + Buffer.from(JSON.stringify(session)).toString("base64url"), url: "http://localhost:3150" }]);
  await page.goto("/bylaws");
  await expect.poll(() => orgHeader.includes(ORG.id)).toBe(true);
});
