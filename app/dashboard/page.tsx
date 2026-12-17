"use client";

import { Dialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { UserAvatar } from "@/components/UserAvatar";

import { AdminPanel } from "@/components/dashboard/admin/AdminPanel";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { MemberContent } from "@/components/dashboard/admin/MemberContent";
import { suiteConfig } from "@/suite.config";
import { RegistrationForm } from "@conferencesuite/ui";
import { authFetcher } from "@/lib";
import { useUserStore, UserStore } from "@/lib/store/userStore";
import useStore from "@/lib/store/useStore";
import { createClient } from "@/lib/supabase/client";
import Head from "next/head";
import { Menu, Shield, User, Video, X } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";

type DashboardSection = "admin" | "content" | "profile";

/**
 * The badge next to a name: an admin is "Admin" (access); everyone else shows what they registered as (their
 * tier, an organizer's own word), or "Member" before they have.
 */
function badgeFor(
  user:
    | {
        access?: string | null;
        registration?: { tierName: string | null } | null;
      }
    | undefined
    | null,
) {
  if (user?.access === "admin") return { label: "Admin", color: "purple" };
  if (user?.registration?.tierName)
    return { label: user.registration.tierName, color: "blue" };
  return { label: "Member", color: "gray" };
}

export default function Page() {
  const client = createClient();
  const store = useStore(useUserStore, (store) => store);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data, error } = useSWR("/auth/user", () => authFetcher(client), {
    onSuccess(data) {
      store?.setId(data.user!.user_id);
      store?.setAccess(data.user!.access);
    },
  });

  const isAdmin = data?.user?.access === "admin";
  // Registered for the upcoming conference (payment inside the org's window)
  const isRegistered = !!data?.user?.paidThisCycle;
  // Conference recordings stay available to anyone who has ever registered
  const isPaid = !!data?.user?.everRegistered;

  const defaultSection: DashboardSection = isAdmin ? "admin" : "profile";
  const [activeSection, setActiveSection] = useState<DashboardSection>();

  const section = activeSection ?? defaultSection;

  const navItems: {
    key: DashboardSection;
    label: string;
    icon: typeof Shield;
    show: boolean;
  }[] = [
    { key: "admin", label: "Admin", icon: Shield, show: isAdmin },
    {
      key: "content",
      label: "Conference Content",
      icon: Video,
      show: isPaid,
    },
    { key: "profile", label: "Profile", icon: User, show: true },
  ];

  const visibleNavItems = navItems.filter((item) => item.show);

  const handleNavClick = (key: DashboardSection) => {
    setActiveSection(key);
    setDrawerOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col gap-6">
      {/* User card */}
      <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800">
        <div className="flex items-center gap-3">
          <UserAvatar name={
              data?.user ? `${data.user.fname} ${data.user.lname}` : undefined
            } size="lg" />
          <div className="overflow-hidden">
            <p className="font-bold text-sm text-zinc-900 dark:text-white truncate">
              {data?.user
                ? `${data.user.fname} ${data.user.lname}`
                : "Loading..."}
            </p>
            {data?.user && (
              <span className="badge badge-soft mt-1">
                {badgeFor(data.user).label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-1">
        {visibleNavItems.map((item) => {
          const isActive = section === item.key;
          return (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${isActive ? "bg-blue-50 dark:bg-blue-950" : "bg-transparent"} ${isActive ? "text-blue-800 dark:text-blue-300" : "text-zinc-600 dark:text-zinc-400"} ${isActive ? "" : "hover:bg-zinc-100 hover:dark:bg-zinc-800"}`}
            >
              <item.icon className="shrink-0 size-5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <PageViewTracker event={Events.NAV.DASHBOARD} />
      <Head>
        <title>Dashboard</title>
        <meta content="Dashboard | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>

      <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl py-6 px-4 lg:px-8">
        {error && (
          <div className="flex justify-center py-8">
            <div className="text-center max-w-md">
              <h5 className="leading-tight text-lg font-semibold text-zinc-900 dark:text-white mb-4">
                We ran into an issue
              </h5>
              <p className="text-zinc-600 dark:text-zinc-300">
                There was an error fetching your account information. If an
                issue persists, please reach out to{" "}
                <a
                  href="mailto:team@tunjiproductions.com"
                  className="underline-offset-2 hover:underline text-blue-600 dark:text-blue-400 underline"
                >
                  team@tunjiproductions.com
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {!error && (
          <div className="gap-8 hidden lg:flex">
            {/* Desktop Sidebar */}
            <div className="w-[250px] shrink-0 sticky top-24 self-start">
              {sidebarContent}
            </div>

            {/* Desktop Content */}
            <div className="flex-1 min-w-0">
              <DashboardContent
                section={section}
                client={client}
                data={data}
                store={store}
              />
            </div>
          </div>
        )}

        {/* Mobile Layout */}
        {!error && (
          <div className="block lg:hidden">
            {/* Mobile header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <UserAvatar name={
                    data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : undefined
                  } size="sm" />
                <div>
                  <p className="font-bold text-sm text-zinc-900 dark:text-white">
                    {data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : "Loading..."}
                  </p>
                  {data?.user && (
                    <span className="badge badge-soft">
                      {badgeFor(data.user).label}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation"
                className="btn btn-ghost btn-sm"
              >
                <Menu className="shrink-0 size-5" />
              </button>
            </div>

            {/* Mobile Drawer */}
            <Dialog.Root
              open={drawerOpen}
              onOpenChange={(e) => setDrawerOpen(e.open)}
              lazyMount
              unmountOnExit
            >
              <Portal>
                <Dialog.Backdrop className="fixed inset-0 z-[1100] bg-black/50" />
                <Dialog.Positioner className="fixed inset-0 z-[1100] flex justify-start">
                  <Dialog.Content className="flex h-full w-80 max-w-full flex-col gap-4 overflow-y-auto bg-white p-6 dark:bg-zinc-900">
                    <div className="flex items-center justify-between">
                      <Dialog.Title className="text-lg font-semibold">
                        Navigation
                      </Dialog.Title>
                      <Dialog.CloseTrigger
                        aria-label="Close navigation"
                        className="btn btn-ghost btn-square btn-sm"
                      >
                        <X className="size-5" />
                      </Dialog.CloseTrigger>
                    </div>
                    {sidebarContent}
                  </Dialog.Content>
                </Dialog.Positioner>
              </Portal>
            </Dialog.Root>

            {/* Mobile Content */}
            <DashboardContent
              section={section}
              client={client}
              data={data}
              store={store}
            />
          </div>
        )}
      </div>
    </>
  );
}

function DashboardContent({
  section,
  client,
  data,
  store,
}: {
  section: DashboardSection;
  client: ReturnType<typeof createClient>;
  data: Awaited<ReturnType<typeof authFetcher>> | undefined;
  store: UserStore | undefined;
}) {
  return (
    <>
      {section === "admin" && data?.user?.access === "admin" && (
        <AdminPanel client={client} />
      )}

      {section === "content" && data?.user?.everRegistered && (
        <MemberContent videos={data?.videos} />
      )}

      {section === "profile" && (
        <div className="flex flex-col gap-6 py-4">
          {/* Profile Card */}
          <div className="flex flex-col rounded-lg border bg-white dark:bg-black border-zinc-200 dark:border-zinc-700">
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-4">
                <UserAvatar name={
                    data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : undefined
                  } size="xl" />
                <div>
                  <h2 className="leading-tight text-xl font-bold text-zinc-900 dark:text-white">
                    {data?.user?.fname} {data?.user?.lname}
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                    {data?.user?.email}
                  </p>
                  <span className="badge badge-soft">
                    MCBIOS {badgeFor(data?.user).label}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Registration / Payment Section */}
          {(!data?.user || !data.user.paidThisCycle) && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col rounded-lg border bg-white dark:bg-black border-zinc-200 dark:border-zinc-700">
                <div className="flex flex-col gap-1.5 px-6 pt-6">
                  <h3 className="font-semibold text-lg text-zinc-900 dark:text-white">
                    Welcome to MCBIOS Registration!
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-col gap-6">
                    <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                      If you haven&apos;t already, please pay your registration
                      fees to finish MCBIOS onboarding. Registration fees
                      include access to all scientific sessions, meals,
                      receptions, banquet, and 1 year of MCBIOS membership.
                      Membership gives you access to past conference recordings,
                      upcoming elections, and more!
                    </p>
                  </div>
                </div>
              </div>

              {/* What to register for */}
              <div className="flex flex-col rounded-lg border bg-white dark:bg-black border-zinc-200 dark:border-zinc-700">
                <div className="flex flex-col gap-1.5 px-6 pt-6">
                  <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                    Choose your registration
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-col gap-4">
                    <RegistrationForm
                      config={suiteConfig}
                      returnPath="/payment"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
