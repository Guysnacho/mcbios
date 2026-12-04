import { suiteConfig } from "@/suite.config";
import { resolveOrg } from "@conferencesuite/core";

/**
 * The org's id in the suite, looked up from the short name (`NEXT_PUBLIC_ORG`) by the SDK: one request per page
 * load, shared with the SDK's own components, cached for ten minutes. Use this in async code (fetchers, server
 * components, request headers); in components use `useOrgId` (lib/useOrgId.ts).
 */
export const getOrgId = async () => (await resolveOrg(suiteConfig)).orgId;
