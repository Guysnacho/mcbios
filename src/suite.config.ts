import type { SuiteConfig } from "@conferencesuite/core";

/**
 * The only file that reads the suite's environment. Everything in
 * @conferencesuite/* takes this object.
 */
export const suiteConfig: SuiteConfig = {
  orgId: process.env.NEXT_PUBLIC_ORG_ID ?? "",
  suiteUrl: process.env.NEXT_PUBLIC_SUITE_URL || "https://www.conferencesuite.net",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_PUB_KEY ?? "",
  // Optional. When unset the domain is derived from the org's base_url.
  cookieDomain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined,
  registrationFormId: process.env.NEXT_PUBLIC_REGISTRATION_FORM_ID || undefined,
};
