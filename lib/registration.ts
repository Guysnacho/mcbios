import { getCatalog } from "@conferencesuite/core/registration/api";
import { resolveOrg } from "@conferencesuite/core/org";
import { useRegistrationState } from "@conferencesuite/react";
import useSWR from "swr";
import { suiteConfig } from "@/suite.config";

/** The tiers and add-ons on sale now, read through the SDK (the plan cards show their prices). */
export const useRegistrationCatalog = () =>
  useSWR("suite/registration-catalog", async () => getCatalog(await resolveOrg(suiteConfig)), {
    revalidateOnFocus: false,
  });

/** This site's wording for the suite's registration state: `open` is undefined while loading. */
export function useRegistrationStatus() {
  const state = useRegistrationState(suiteConfig);
  return {
    open: state === null ? undefined : state.kind === "open",
    /** Button / badge text */
    label:
      state === null
        ? "Registration"
        : state.kind === "open"
          ? "Register Now"
          : state.kind === "opens_soon"
            ? "Registration Opens Soon"
            : "Registration Closed",
  };
}
