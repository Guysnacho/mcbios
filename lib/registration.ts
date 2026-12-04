import useSWR from "swr";
import type { Catalog } from "./catalog";
import { getBaseServiceURL } from "./common";
import { getOrgId } from "./org";

/** The suite's registration window (Settings > dates), YYYY-MM-DD or null, and whether it is open now. */
export type RegistrationPhase =
  | { kind: "loading" }
  | { kind: "open" }
  | { kind: "opens_soon"; startDate: string | null }
  | { kind: "closed"; endDate: string | null }
  | { kind: "unavailable" };

export async function fetchCatalog(code?: string): Promise<Catalog> {
  const qs = new URLSearchParams({ org_id: await getOrgId() });
  if (code?.trim()) qs.set("code", code.trim());
  const res = await fetch(`${getBaseServiceURL()}/api/registration/catalog?${qs}`);
  if (!res.ok) throw new Error("Unable to load registration options");
  return (await res.json()) as Catalog;
}

export const useRegistrationCatalog = () =>
  useSWR("suite/registration-catalog", () => fetchCatalog(), { revalidateOnFocus: false });

/**
 * Can people register right now? Driven entirely by the suite: the org's registration window, an active
 * subscription, a connected Stripe account and something on sale. `today` only words "opens soon" vs
 * "closed"; the suite's `windowOpen` decides whether it is open.
 */
export function registrationPhase(
  catalog: Catalog | undefined,
  today: string = new Date().toISOString().slice(0, 10),
): RegistrationPhase {
  if (!catalog) return { kind: "loading" };
  if (catalog.subscriptionActive === false || !catalog.stripeAccount) return { kind: "unavailable" };
  if (!catalog.registration.windowOpen) {
    const { startDate, endDate } = catalog.registration;
    return startDate && today < startDate ? { kind: "opens_soon", startDate } : { kind: "closed", endDate };
  }
  return catalog.tiers.length > 0 || catalog.addons.length > 0 ? { kind: "open" } : { kind: "unavailable" };
}

/** Live registration state for CTAs: `open` is undefined while loading. */
export function useRegistrationStatus() {
  const { data, isLoading } = useRegistrationCatalog();
  const phase = registrationPhase(data);
  const open = phase.kind === "loading" ? undefined : phase.kind === "open";
  return {
    open,
    isLoading,
    /** Button / badge text */
    label:
      phase.kind === "loading"
        ? "Registration"
        : phase.kind === "open"
          ? "Register Now"
          : phase.kind === "opens_soon"
            ? "Registration Opens Soon"
            : "Registration Closed",
  };
}
