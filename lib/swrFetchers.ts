import { getMembership } from "@conferencesuite/core/registration/member";
import { SupabaseClient } from "@supabase/supabase-js";
import { getBaseServiceURL } from "./common";
import { getOrgId } from "./org";
import { Database } from "./supabase/types";

/**
 * A recording as `GET /api/videos` returns it. `url` is what to play: an embed URL
 * (YouTube, legacy Google Drive) or, for an uploaded file, a signed URL valid for 6 hours.
 */
export type Recording = {
  id: number;
  title: string;
  /** `YYYY-MM-DDTHH:mm:ss`, no zone: the day of the session */
  date: string;
  source: "upload" | "youtube" | "drive";
  url: string | null;
  size_bytes: number | null;
  status: "uploading" | "ready";
};

/** The org's finished recordings, newest first, from the suite (signed in with the member's own token). */
async function fetchRecordings(client: SupabaseClient<Database>): Promise<Recording[]> {
  try {
    const { data } = await client.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return [];
    const res = await fetch(
      `${getBaseServiceURL()}/api/videos?org_id=${await getOrgId()}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!res.ok) return [];
    const body = (await res.json()) as { videos?: Recording[] };
    return (body.videos ?? []).filter((v) => v.status === "ready");
  } catch {
    return [];
  }
}

export const authFetcher = async (client: SupabaseClient<Database>) => {
  const orgId = await getOrgId();
  const { data: token } = await client.auth.getClaims();
  const { data } = await client
    .from("member")
    .select("*")
    .eq("user_id", token!.claims.sub)
    .eq("org_id", orgId)
    .single();
  const videos = await fetchRecordings(client);
  // What the suite says this person's registration is: the database decides "registered this
  // conference" and "ever registered"; nothing here works it out from dates.
  const m = await getMembership(client, orgId);
  const user = await client.auth.getUser();

  if (data) {
    return {
      user: {
        ...data,
        email: user.data.user?.email,
        /** Registered for the UPCOMING conference (not just ever registered) */
        paidThisCycle: m?.paid_this_cycle === true,
        /** Recordings stay available to anyone who has ever registered */
        everRegistered: (m as { ever_registered?: boolean } | null)?.ever_registered === true,
        registration: m?.registration_id
          ? {
              tierName: m.tier_name,
              status: m.registration_status,
              addons: m.addons ?? [],
            }
          : null,
      },
      videos: videos ?? [],
    };
  }
  return { user: undefined, videos: [] };
};
