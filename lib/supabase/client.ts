import { createBrowserClient } from "@supabase/ssr";
import { clearHostOnlyAuthCookies, cookieDomainFor } from "./cookie-domain";
import { Database } from "./types";

// @supabase/ssr hands out ONE shared browser client per page unless told otherwise, whoever asks first. The
// Conference Suite SDK (SuiteAuth) creates its own, with the org id and Supabase details it looked up, so this
// site keeps a private instance (isSingleton: false) rather than silently sharing, or stealing, the SDK's.
let browserClient: ReturnType<typeof build> | undefined;

export function createClient() {
  if (typeof window === "undefined") return build();
  return (browserClient ??= build());
}

function build() {
  const domain =
    typeof window === "undefined"
      ? undefined
      : cookieDomainFor(window.location.hostname);
  if (domain) clearHostOnlyAuthCookies();

  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUB_KEY!,
    {
      isSingleton: false,
      ...(domain ? { cookieOptions: { domain } } : {}),
      global: {
        headers: {
          org_id: process.env.NEXT_PUBLIC_ORG_ID,
        },
      },
    },
  );
}
