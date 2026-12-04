import { useUserStore } from "@/lib/store";
import { suiteConfig } from "@/suite.config";
import { getMembership } from "@conferencesuite/core";
import { useAuth, useOrgConfig } from "@conferencesuite/react";
import { useEffect } from "react";

/** Keeps the user store (id and `member.access`, from `my_membership`) in step with the SDK's session. */
export default function AuthListener() {
  const auth = useAuth();
  const org = useOrgConfig(suiteConfig);
  const { setId, setAccess } = useUserStore();
  const userId = auth.user?.id;
  const orgId = org.status === "ready" ? org.config.orgId : undefined;

  useEffect(() => {
    if (!auth.ready) return;
    if (!userId) {
      setId();
      setAccess(undefined);
      return;
    }
    if (!orgId) return;
    let alive = true;
    getMembership(auth.supabase(), orgId).then((m) => {
      if (alive && m) {
        setId(userId);
        setAccess(m.access);
      }
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.ready, userId, orgId]);
  return null;
}
