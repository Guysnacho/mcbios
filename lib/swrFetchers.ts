import { SupabaseClient } from "@supabase/supabase-js";
import { getBaseServiceURL } from "./common";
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
      `${getBaseServiceURL()}/api/videos?org_id=${process.env.NEXT_PUBLIC_ORG_ID}`,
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
  const { data: token } = await client.auth.getClaims();
  const { data } = await client
    .from("member")
    .select("*")
    .eq("user_id", token!.claims.sub)
    .eq("org_id", process.env.NEXT_PUBLIC_ORG_ID)
    .single();
  const videos = await fetchRecordings(client);
  // What the suite says this person's registration is: the database decides "registered this
  // conference" and "ever registered"; nothing here works it out from dates.
  const { data: membership } = await client.rpc("my_membership", {
    p_org: process.env.NEXT_PUBLIC_ORG_ID!,
  });
  const m = membership?.[0];
  const user = await client.auth.getUser();

  if (data) {
    return {
      user: {
        ...data,
        email: user.data.user?.email,
        /** Registered for the UPCOMING conference (not just ever registered) */
        paidThisCycle: m?.paid_this_cycle === true,
        /** Recordings stay available to anyone who has ever registered */
        everRegistered: m?.ever_registered === true,
        registration: m?.registration_id
          ? {
              tierName: m.tier_name,
              status: m.registration_status,
              addons: (m.addons ?? []) as { addonId: string; name: string; quantity: number }[],
            }
          : null,
      },
      videos: videos ?? [],
    };
  }
  return { user: undefined, videos: [] };
};

/** One row of the admin's registrations table. */
export type Registration = {
  user_id: string;
  fname: string;
  lname: string;
  email: string | null;
  institution: string | null;
  tierName: string | null;
  status: string;
  addons: { name: string; quantity: number }[];
};

/**
 * Everyone registered for this year's conference, for an admin: the suite's `members_registration`
 * (tier, state, add-ons for this conference; readable only by the org's admins) joined to the members' names.
 */
export const memberRegistrationFetcher = async (
  client: SupabaseClient<Database>,
): Promise<Registration[]> => {
  const org = process.env.NEXT_PUBLIC_ORG_ID!;
  const [{ data: regs }, { data: members }] = await Promise.all([
    client.rpc("members_registration", { p_org: org }).throwOnError(),
    client.from("member").select("user_id, fname, lname, email, institution").eq("org_id", org).throwOnError(),
  ]);
  const byUser = new Map((members ?? []).map((m) => [m.user_id, m]));
  return (regs ?? [])
    .filter((r) => r.status !== "refunded")
    .map((r) => {
      const m = byUser.get(r.user_id);
      return {
        user_id: r.user_id,
        fname: m?.fname ?? "",
        lname: m?.lname ?? "",
        email: m?.email ?? null,
        institution: m?.institution ?? null,
        tierName: r.tier_name,
        status: r.status,
        addons: (r.addons ?? []) as { name: string; quantity: number }[],
      };
    })
    .sort((a, b) => `${a.lname} ${a.fname}`.localeCompare(`${b.lname} ${b.fname}`));
};
