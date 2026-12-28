"use client";

import { DnaHelix } from "@/components/svg/DnaHelix";
import { useOrgId } from "@/lib/useOrgId";
import {
  AlertTriangle,
  ChevronLeft,
  Globe,
  Handshake,
  Library,
  Medal,
  MicVocal,
  Sparkles,
} from "lucide-react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { LuCircleCheck, LuPartyPopper } from "react-icons/lu";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = use(searchParams);
  // Accept both `token` (legacy) and the token_hash we now embed in the
  // redirect_to when the email-pub edge function builds the confirm URL.
  const isValid = params.token;
  const orgId = params.org_id as string | undefined;
  // The MCBIOS org_id. When a confirmed user's org matches this we route them
  // to the MCBIOS membership dashboard; otherwise we fall back to the home page.
  const suiteOrgId = useOrgId();
  const isMcbiosOrg = !!orgId && orgId === suiteOrgId;

  return (
    <>
      <Head>
        <title>Signup Confirmation</title>
        <meta content="MCBIOS Membership Confirmation | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>

      {/* Hero Section */}
      <section className="pt-40 pb-16 bg-slate-50 dark:bg-zinc-900 relative overflow-hidden">
        <div className="absolute -right-[80px] top-[50%] [transform:translateY(-50%)_rotate(-10deg)] opacity-3 hidden lg:block">
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-6xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left - Image */}
            <div className="flex-1 max-w-[350px] lg:max-w-[450px] order-2 lg:order-1">
              <Image
                src="/images/conferenceroom.avif"
                alt="Wood Conference Room, Photo by Aditya Sethia on Unsplash"
                width={800}
                height={700}
                style={{ borderRadius: "24px", objectFit: "cover" }}
              />
            </div>

            {/* Right - Content */}
            <div className="flex-1 order-1 lg:order-2">
              {isValid ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex p-3 bg-emerald-100 dark:bg-emerald-900 rounded-xl items-center justify-center">
                      <LuPartyPopper className="shrink-0 text-emerald-700 dark:text-emerald-300 size-6" />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                      Welcome Aboard
                    </p>
                  </div>
                  <h1 className="font-semibold text-3xl md:text-4xl text-slate-900 dark:text-white mb-4 leading-tight">
                    Thank You for Joining MCBIOS
                  </h1>
                  <p className="text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
                    We appreciate your contribution and time! Your membership
                    helps advance computational biology and bioinformatics in
                    the MidSouth region.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex p-3 bg-orange-100 dark:bg-orange-900 rounded-xl items-center justify-center">
                      <AlertTriangle className="shrink-0 text-orange-800 dark:text-orange-300 size-6" />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest text-orange-800 dark:text-orange-300">
                      Oops
                    </p>
                  </div>
                  <h1 className="font-semibold text-3xl md:text-4xl text-slate-900 dark:text-white mb-4 leading-tight">
                    Something Went Wrong
                  </h1>
                  <p className="text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
                    If you were in the middle of a registration, please try
                    again later or reach out to us. If you got here by accident,
                    no worries!
                  </p>
                </>
              )}

              <Link
                type="button"
                href={
                  isValid && isMcbiosOrg
                    ? "/membership?confirmed=true"
                    : isValid
                      ? "https://mcbios.com"
                      : "/"
                }
                className={`btn btn-lg mt-8 text-white font-bold ${isValid ? "bg-red-800" : "bg-orange-600"} ${isValid ? "hover:bg-red-950" : "hover:bg-orange-800"}`}
              >
                <ChevronLeft size={18} />
                {isValid && isMcbiosOrg ? "Go to Membership" : "Return Home"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Only show if valid */}
      {isValid && (
        <section className="py-20 bg-white dark:bg-zinc-950 relative overflow-hidden">
          <div className="absolute -left-[60px] -bottom-[80px] opacity-2 [transform:rotate(15deg)] hidden xl:block">
            <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
          </div>

          <div className="mx-auto w-full md:px-6 lg:px-8 max-w-6xl px-4 sm:px-6 lg:px-8 relative z-[10]">
            <div className="flex items-center gap-3 mb-3 justify-center">
              <Sparkles className="shrink-0 text-red-800 size-5 dark:text-red-300" />
              <p className="text-sm font-bold uppercase tracking-widest text-red-800 dark:text-red-300">
                Member Benefits
              </p>
            </div>
            <h2 className="font-semibold leading-tight text-2xl md:text-3xl text-slate-900 dark:text-white mb-12 text-center">
              What You Get as a Member
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {perks.map((perk, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700 transition-all hover:border-red-200 hover:shadow-md"
                >
                  <div className="flex w-12 h-12 bg-red-100 rounded-xl items-center justify-center mb-4 dark:bg-red-950">
                    <perk.icon className="shrink-0 text-red-800 size-6 dark:text-red-300" />
                  </div>
                  <h3 className="leading-tight text-base font-bold text-slate-900 dark:text-white mb-2">
                    {perk.heading}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {perk.blurb}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex mt-12 p-6 bg-emerald-50 dark:bg-emerald-950 rounded-2xl border border-emerald-200 dark:border-emerald-800 items-center justify-center gap-3">
              <LuCircleCheck className="shrink-0 text-emerald-600 dark:text-emerald-400 size-5" />
              <p className="text-emerald-800 dark:text-emerald-200 font-medium">
                Your membership is now active. Check your email for next steps!
              </p>
            </div>
            <div
              role="alert"
              className="mt-4 p-4 rounded-2xl border border-amber-300 bg-amber-50 text-sm text-center text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100"
            >
              <p>
                Our emails come from conferencesuite.net. If you don&apos;t see one, check your spam and junk folders.
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

const perks = [
  {
    icon: Globe,
    heading: "Global Research Network",
    blurb:
      "Connect with leading scientists, data analysts, and bioinformatics innovators. Collaborate, exchange ideas, and build partnerships.",
  },
  {
    icon: MicVocal,
    heading: "Priority Speaker Consideration",
    blurb:
      "Get early consideration for speaker slots at panels, lightning talks, and workshops across our events.",
  },
  {
    icon: Sparkles,
    heading: "Research Spotlight",
    blurb:
      "Feature your publications, lab breakthroughs, or datasets in our monthly Member Highlights newsletter.",
  },
  {
    icon: Library,
    heading: "On-Demand Learning Hub",
    blurb:
      "Unlock a growing library of conference recordings, technical tutorials, and expert interviews.",
  },
  {
    icon: Handshake,
    heading: "Mentorship Programs",
    blurb:
      "Join structured mentorship circles pairing early-career researchers with senior scientists and industry experts.",
  },
  {
    icon: Medal,
    heading: "Annual Awards & Recognition",
    blurb:
      "Be eligible for member-only awards celebrating innovation, leadership, and outstanding contributions.",
  },
];
