import { getOrgId } from "@/lib/org";

/**
 * `fetch` for the Supabase clients that adds the `org_id` header the suite's rules read. The org id comes from the
 * SDK's lookup of the short name, so it is not an environment variable; the clients stay synchronous to create.
 */
export const orgFetch: typeof fetch = async (input, init) => {
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
  headers.set("org_id", await getOrgId());
  return fetch(input, { ...init, headers });
};
