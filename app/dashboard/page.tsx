"use client";

import { MemberContent } from "@/components/dashboard/MemberContent";
import { MySubmissions } from "@/components/dashboard/MySubmissions";
import { PageViewTracker } from "@/components/PageViewTracker";
import { UserAvatar } from "@/components/UserAvatar";
import { authFetcher, getBaseServiceURL } from "@/lib";
import { Events } from "@/lib/constants";
import { useUserStore } from "@/lib/store/userStore";
import useStore from "@/lib/store/useStore";
import { createClient } from "@/lib/supabase/client";
import { suiteConfig } from "@/suite.config";
import { RegistrationForm } from "@conferencesuite/ui";
import useSWR from "swr";

/**
 * A member's own corner: their registration, what they've sent in, and the recordings. Running the
 * conference (members, registrations, content, promotions) happens in the Conference Suite.
 */
export default function Page() {
  const client = createClient();
  const store = useStore(useUserStore, (store) => store);

  const { data, error } = useSWR("/auth/user", () => authFetcher(client), {
    onSuccess(data) {
      store?.setId(data.user?.user_id);
      store?.setAccess(data.user?.access);
    },
  });
  const user = data?.user;
  const name = user ? `${user.fname} ${user.lname}` : undefined;
  const registration = user?.paidThisCycle ? user.registration : null;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-8">
      <PageViewTracker event={Events.NAV.DASHBOARD} />

      {error ? (
        <div role="alert" className="py-8 text-center">
          <h1 className="mb-4 text-lg font-semibold">We ran into an issue</h1>
          <p>
            There was an error fetching your account information. If an issue
            persists, please reach out to{" "}
            <a href="mailto:team@tunjiproductions.com" className="underline">
              team@tunjiproductions.com
            </a>
            .
          </p>
        </div>
      ) : (
        <>
          <header className="flex flex-wrap items-center gap-4">
            {/* remounted once the name is known, for the initials */}
            <UserAvatar key={name} name={name} size="xl" />
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold">{name ?? "Your dashboard"}</h1>
              {user && (
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {user.email}
                </p>
              )}
            </div>
            {user?.access === "admin" && (
              <a
                href={`${getBaseServiceURL()}/dashboard/${suiteConfig.org}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm"
              >
                Manage in Conference Suite
              </a>
            )}
          </header>

          <section
            aria-labelledby="registration"
            className="flex flex-col gap-4"
          >
            <h2 id="registration" className="text-lg font-semibold">
              Registration
            </h2>
            {registration && (
              <p className="rounded-lg border p-4">
                You&apos;re registered
                {registration.tierName ? ` as ${registration.tierName}` : ""}.
                {registration.addons.length > 0 &&
                  ` Add-ons: ${registration.addons
                    .map((a) => `${a.name} × ${a.quantity}`)
                    .join(", ")}.`}
              </p>
            )}
            {/* open, closed, full or already registered: the suite decides what this shows */}
            <RegistrationForm config={suiteConfig} returnPath="/payment" />
          </section>

          {user && (
            <section
              aria-labelledby="submissions"
              className="flex flex-col gap-4"
            >
              <h2 id="submissions" className="text-lg font-semibold">
                Your submissions
              </h2>
              <MySubmissions userId={user.user_id} />
            </section>
          )}

          {/* recordings stay available to anyone who has ever registered */}
          {user?.everRegistered && <MemberContent videos={data?.videos} />}
        </>
      )}
    </main>
  );
}
