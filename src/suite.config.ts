import type { SuiteConfig } from "@conferencesuite/core";

/**
 * The only file that reads the suite's environment. Everything in @conferencesuite/* takes this object.
 * A site needs its org's short name (Conference Suite > Settings > Short name) and the suite's address;
 * the org id and the Supabase connection details are looked up from the suite, so none are set here.
 */
export const suiteConfig: SuiteConfig = {
  org: process.env.NEXT_PUBLIC_ORG ?? "",
  suiteUrl: process.env.NEXT_PUBLIC_SUITE_URL || "https://www.conferencesuite.net",
  // Optional. When unset the domain is derived from the org's base_url.
  cookieDomain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined,
  registrationFormId: process.env.NEXT_PUBLIC_REGISTRATION_FORM_ID || undefined,
};
