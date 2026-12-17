import { getBaseServiceURL } from "@/lib";
import { Database } from "@/lib/supabase/types";
import { suiteConfig } from "@/suite.config";
import { SupabaseClient } from "@supabase/supabase-js";
import { ChevronLeft, Ticket, Upload, UserCheck, Users } from "lucide-react";
import { useState } from "react";
import Registrations from "./Registrations";

type AdminPanelProps = {
  client: SupabaseClient<Database>;
};

type AdminSection =
  "overview" | "registrations" | "members" | "content" | "coupon";

const adminCards = [
  {
    key: "registrations" as const,
    title: "Registrations",
    description: "View everyone registered for the conference",
    icon: Users,
    tone: "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-950",
    hover: "hover:border-blue-300 dark:hover:border-blue-600",
  },
  {
    key: "members" as const,
    title: "Members",
    description:
      "Access, registrations, comps and add-ons, in the Conference Suite",
    icon: UserCheck,
    tone: "text-green-700 bg-green-50 dark:text-green-300 dark:bg-green-950",
    hover: "hover:border-green-300 dark:hover:border-green-600",
  },
  {
    key: "content" as const,
    title: "Content Update",
    description: "Add conference session recordings",
    icon: Upload,
    tone: "text-purple-700 bg-purple-50 dark:text-purple-300 dark:bg-purple-950",
    hover: "hover:border-purple-300 dark:hover:border-purple-600",
  },
  {
    key: "coupon" as const,
    title: "Promotions",
    description: "Create and manage discount codes in the Conference Suite",
    icon: Ticket,
    tone: "text-orange-700 bg-orange-50 dark:text-orange-300 dark:bg-orange-950",
    hover: "hover:border-orange-300 dark:hover:border-orange-600",
  },
];

export function AdminPanel({ client }: AdminPanelProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");

  if (activeSection !== "overview") {
    return (
      <div className="flex flex-col gap-6 py-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveSection("overview")}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-zinc-100 hover:dark:bg-zinc-800 transition"
          >
            <ChevronLeft className="shrink-0 size-4" />
            Back to Admin
          </button>
          <h2 className="font-semibold leading-tight text-xl text-zinc-900 dark:text-white">
            {adminCards.find((c) => c.key === activeSection)?.title}
          </h2>
        </div>

        {activeSection === "registrations" && (
          <div className="flex flex-col gap-8 max-w-6xl mx-auto w-full">
            <div className="flex flex-col rounded-lg border bg-white dark:bg-black border-zinc-200 dark:border-zinc-700">
              <div className="flex flex-col gap-1.5 px-6 pt-6">
                <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                  Registrations
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-0">
                <Registrations />
              </div>
            </div>
          </div>
        )}

        {activeSection === "members" && (
          <div className="flex flex-col rounded-lg border bg-white dark:bg-black max-w-4xl mx-auto w-full border-zinc-200 dark:border-zinc-700">
            <div className="flex flex-col gap-1.5 px-6 pt-6">
              <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                Manage members in the Conference Suite
              </h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-col gap-4 items-start">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  Who is an admin, who is registered for what (tier and
                  add-ons), complimentary and offline registrations, and the
                  attendee and add-on exports are managed in the Conference
                  Suite, where payments are recorded as they happen.
                </p>
                <a
                  href={`${getBaseServiceURL()}/dashboard/${suiteConfig.org}/members`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-blue-700 text-white"
                >
                  Open Members
                </a>
              </div>
            </div>
          </div>
        )}

        {activeSection === "content" && (
          <div className="flex flex-col rounded-lg border bg-white dark:bg-black max-w-4xl mx-auto w-full border-zinc-200 dark:border-zinc-700">
            <div className="flex flex-col gap-1.5 px-6 pt-6">
              <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                Manage recordings in the Conference Suite
              </h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-col gap-4 items-start">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  Recordings are uploaded (or linked from YouTube) in the
                  Conference Suite, which tracks your video storage. Existing
                  recordings keep playing here.
                </p>
                <a
                  href={`${getBaseServiceURL()}/dashboard/${suiteConfig.org}/videos`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-blue-700 text-white"
                >
                  Open Videos
                </a>
              </div>
            </div>
          </div>
        )}

        {activeSection === "coupon" && (
          <div className="flex flex-col rounded-lg border bg-white dark:bg-black max-w-4xl mx-auto w-full border-zinc-200 dark:border-zinc-700">
            <div className="flex flex-col gap-1.5 px-6 pt-6">
              <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                Manage promotions in the Conference Suite
              </h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-col gap-4 items-start">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  Discount codes for registration are created and managed in the
                  Conference Suite, so they apply to this conference&apos;s
                  checkout.
                </p>
                <a
                  href={`${getBaseServiceURL()}/dashboard/${suiteConfig.org}/promotions`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-blue-700 text-white"
                >
                  Open Promotions
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-6">
      <div>
        <h2 className="font-semibold leading-tight text-xl text-zinc-900 dark:text-white mb-1">
          Admin Dashboard
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage registrations, members, content, and promotions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {adminCards.map((card) => (
          <button
            key={card.key}
            onClick={() => setActiveSection(card.key)}
            className={` ${card.hover} flex flex-col rounded-lg border bg-white dark:bg-black cursor-pointer transition-all border-zinc-200 dark:border-zinc-700 hover:shadow-md hover:[transform:translateY(-2px)] text-left`}
          >
            <div className="flex flex-1 flex-col p-6">
              <div className="flex gap-4 items-start">
                <div className={` ${card.tone} flex w-12 h-12 rounded-lg items-center justify-center shrink-0`}>
                  <card.icon className="shrink-0 size-6" />
                </div>
                <div>
                  <p className="font-semibold text-base text-zinc-900 dark:text-white mb-1">
                    {card.title}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
