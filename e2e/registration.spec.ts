import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";
import { CORS, json, mockOrg } from "./support/mock";

/**
 * Registration through the SDK's RegistrationForm (on /events) and PaymentStatus (/payment). The suite and Stripe.js
 * are mocked; the rules (window, tiers, guards) are the suite's, so these tests only check that this site wires it up.
 */

const FORM_ID = "11111111-2222-3333-4444-555555555555";
const offer = (id: string, amount: number) => ({ id, label: "", amount, currency: "usd", startsAt: null, endsAt: null, remaining: null });
const TIERS = [
  { id: "t-student", name: "Student", description: "", hidden: false, remaining: null, offers: [offer("o-student", 25000)] },
  { id: "t-pro", name: "Professional", description: "", hidden: false, remaining: null, offers: [offer("o-pro", 45000)] },
];
const FORM = {
  id: FORM_ID,
  org_id: "o",
  type: "registration",
  meta: { title: "Registration", public: true },
  schema: [{ id: "q-pay", type: "payment", title: "Payment", description: "", required: true }],
};

type Mock = { windowOpen?: boolean; paymentStatus?: "paid" | "unpaid" };

async function mockSuite(page: Page, m: Mock = {}) {
  const calls = { checkout: [] as { body: Record<string, unknown> }[], submit: 0 };
  await mockOrg(page);
  await page.route("**/api/registration/catalog**", (r) =>
    json(r, 200, {
      currency: "usd",
      stripeAccount: "acct_test",
      publishableKey: "pk_test_123",
      subscriptionActive: true,
      registration: { startDate: "2020-01-01", endDate: "2099-03-19", windowOpen: m.windowOpen ?? true },
      tiers: TIERS,
      addons: [],
    }),
  );
  await page.route("**/api/form**", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    if (req.method() === "PATCH") {
      calls.submit++;
      return json(r, 201, { id: "sub-1" });
    }
    return json(r, 200, FORM);
  });
  await page.route("**/api/stripe/form-checkout", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    calls.checkout.push({ body: req.postDataJSON() });
    return json(r, 200, { clientSecret: "cs_test_secret" });
  });
  await page.route("**/api/stripe/registration-checkout**", (r) =>
    json(r, 200, { status: "complete", payment_status: m.paymentStatus ?? "paid", customer_email: "ada@example.com" }),
  );
  await page.route("**/api/auth/**", (r) => (r.request().method() === "OPTIONS" ? r.fulfill({ status: 204, headers: CORS }) : json(r, 404, { message: "x" })));
  await page.route("https://js.stripe.com/**", (r) =>
    r.fulfill({
      contentType: "application/javascript",
      body: `window.Stripe = function () { return { initEmbeddedCheckout: async function () { return { mount: function (el) { el.innerHTML = '<p>Stripe checkout (test double)</p>'; }, destroy: function () {} }; } }; };`,
    }),
  );
  return calls;
}

async function expectNoViolations(page: Page, within: string) {
  const results = await new AxeBuilder({ page }).include(within).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(
    results.violations.map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(" ")}: ${n.any[0]?.message ?? n.failureSummary}`) })),
  ).toEqual([]);
}

test("events: details, then tiers, then Stripe (axe on the SDK's form at each step)", async ({ page }) => {
  const calls = await mockSuite(page);
  await page.goto("/events");
  await expect(page.getByRole("heading", { name: "Your details" })).toBeVisible();
  await expectNoViolations(page, "form");

  await page.getByLabel("First name").fill("Ada");
  await page.getByLabel("Last name").fill("Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Institution").fill("Analytical Engines");
  await page.getByLabel("Institution").press("Enter");

  await expect(page.getByRole("heading", { name: "Choose your registration" })).toBeFocused();
  await expect(page.getByRole("radio")).toHaveCount(2);
  await page.getByRole("radio", { name: /Professional/ }).check({ force: true });
  await page.getByRole("button", { name: "Continue to payment" }).click();
  await expect(page.getByText("Stripe checkout (test double)")).toBeVisible();

  expect(calls.checkout).toHaveLength(1);
  expect(calls.checkout[0].body).toMatchObject({ form_id: FORM_ID, field_id: "q-pay", tier_offer_id: "o-pro", email: "ada@example.com" });
  // Stripe returns to the SDK's status page
  expect(String(calls.checkout[0].body.return_url)).toContain("/payment?session_id={CHECKOUT_SESSION_ID}");
});

test("events: a closed window says so and offers no form", async ({ page }) => {
  await mockSuite(page, { windowOpen: false });
  await page.goto("/events");
  await expect(page.getByRole("status").filter({ hasText: "Registration is closed" })).toBeVisible();
  await expect(page.getByLabel("First name")).toHaveCount(0);
});

test("/payment confirms a paid session; an unpaid one explains and links back", async ({ page }) => {
  const calls = await mockSuite(page);
  await page.goto("/payment?session_id=cs_test_123");
  await expect(page.getByRole("heading", { name: "You're registered" })).toBeVisible();
  expect(calls.submit).toBe(0);
  await expectNoViolations(page, "main");
});

test("/payment with an unpaid session", async ({ page }) => {
  await mockSuite(page, { paymentStatus: "unpaid" });
  await page.goto("/payment?session_id=cs_test_123");
  await expect(page.getByRole("link", { name: "Back to registration" })).toHaveAttribute("href", "/events");
  await expectNoViolations(page, "main");
});

test("/forms/<id> renders a public form natively and submits it", async ({ page }) => {
  const submits: Record<string, unknown>[] = [];
  await mockSuite(page);
  const FID = "99999999-2222-3333-4444-555555555555";
  await page.route("**/api/form**", async (r) => {
    const req = r.request();
    if (req.method() === "OPTIONS") return r.fulfill({ status: 204, headers: CORS });
    if (req.method() === "PATCH") {
      submits.push(req.postDataJSON());
      return json(r, 201, { id: "sub-1" });
    }
    return json(r, 200, {
      id: FID,
      org_id: "o",
      type: "proposal",
      meta: { title: "Proposal", public: true },
      schema: [{ id: "q-title", type: "text", title: "Title", description: "", required: true }],
    });
  });
  await page.goto(`/forms/${FID}`);
  await expect(page.getByLabel("Title")).toBeVisible();
  await expectNoViolations(page, "main");
  await page.getByLabel("First name").fill("Ada");
  await page.getByLabel("Last name").fill("Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Institution").fill("Analytical Engines");
  await page.getByLabel("Title").fill("Notes on the engine");
  await page.getByLabel("Title").press("Enter");
  await expect.poll(() => submits.length).toBe(1);
  expect(submits[0]).toMatchObject({ id: FID });
});
