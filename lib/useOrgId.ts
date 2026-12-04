"use client";

import { suiteConfig } from "@/suite.config";
import { useOrgConfig } from "@conferencesuite/react";

/** The org's id in the suite, or undefined while the SDK is still resolving it (or if it could not). */
export function useOrgId(): string | undefined {
  const org = useOrgConfig(suiteConfig);
  return org.status === "ready" ? org.config.orgId : undefined;
}
