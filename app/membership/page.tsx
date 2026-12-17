"use client";

import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { useRegistrationStatus } from "@/lib/registration";
import { MembershipPlan, MembershipPlans } from "@/components/MembershipPlans";
import { DnaHelix } from "@/components/svg/DnaHelix";
import { membershipBenefits } from "@/lib/constants";
import { useUserStore } from "@/lib/store";
import useStore from "@/lib/store/useStore";
import { useAuth } from "@conferencesuite/react";
import { useRouter } from "next/navigation";
import { use, useEffect } from "react";
import { LuCircleCheck, LuShieldCheck } from "react-icons/lu";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const store = useStore(useUserStore, (store) => store);
  const router = useRouter();
  const registration = useRegistrationStatus();
  const params = use(searchParams);
  const auth = useAuth();

  // Joining needs an account: signed-in members go to their dashboard instead of the dialog
  const openAuth = (mode: "signin" | "signup") => {
    if (auth.user || store?.id) router.push("/dashboard");
    else auth.open(mode);
  };

  useEffect(() => {
    if (!auth.ready) return;
    if (params.registration) openAuth("signup");
    else if (params.reset) openAuth("signin");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, auth.ready]);

  const handlePlanSelect = (_plan: MembershipPlan) => openAuth("signup");

  const handleJoinClick = () => openAuth("signup");

  return (
    <>
      <PageViewTracker event={Events.NAV.MEMBERSHIP} />
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-slate-50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-700">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-semibold leading-tight text-4xl md:text-6xl text-slate-900 dark:text-white mb-6">
              Membership
            </h1>
            <p className="text-xl text-slate-600 dark:text-zinc-300 leading-relaxed">
              Join the premier bioinformatics network of the MidSouth and unlock
              exclusive benefits for your career and research.
            </p>
          </div>
        </div>
      </section>

      {/* Main Membership Section */}
      <section className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden">
        <div className="absolute -left-[50px] -bottom-[100px] opacity-5 [transform:rotate(12deg)] hidden lg:block">
          <DnaHelix className="w-64 h-[500px]" color="#4a6b8a" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="bg-[#1a1a1a] rounded-[48px] overflow-hidden shadow-2xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr]">
              {/* Left Panel - Benefits */}
              <div className="p-10 lg:p-24 text-white bg-linear-to-br from-[#800000] to-[#600000]">
                <h2 className="font-semibold leading-tight text-4xl mb-8 tracking-tight">
                  Join the MCBIOS Community
                </h2>
                <p className="text-red-100 text-xl mb-12 leading-relaxed font-medium">
                  Unlock exclusive benefits and professional networking in the
                  premier bioinformatics network of the MidSouth.
                </p>

                <div className="flex flex-col gap-6 mb-16">
                  {membershipBenefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="flex p-1 bg-white/8 rounded-full">
                        <LuCircleCheck className="shrink-0 text-red-200 size-5 shrink-0" />
                      </div>
                      <p className="font-bold tracking-wide text-sm uppercase">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <button
                    type="button"
                    onClick={handleJoinClick}
                    disabled={!registration.open}
                    className="btn bg-white text-[#800000] px-10 py-5 rounded-xl uppercase tracking-widest text-xs hover:bg-slate-50 shadow-2xl dark:bg-zinc-900"
                  >
                    {registration.open ? "Join for 2027" : registration.label}
                  </button>
                </div>
              </div>

              {/* Right Panel - Pricing */}
              <div className="bg-white dark:bg-zinc-950 p-10 lg:p-24 lg:border-l-1 border-slate-100 dark:border-zinc-800 relative">
                <div className="absolute top-10 right-10 opacity-5 hidden md:block">
                  <DnaHelix className="w-24 h-48" color="#800000" opacity="1" />
                </div>

                <h3 className="font-semibold leading-tight text-2xl text-slate-900 dark:text-white mb-10 uppercase tracking-widest">
                  Membership Plans
                </h3>

                <MembershipPlans
                  variant="inline"
                  onPlanSelect={handlePlanSelect}
                  showNote={true}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-slate-50 dark:bg-zinc-900">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 text-center">
            <h3 className="leading-tight text-2xl font-bold text-slate-900 dark:text-white">
              Simple and Affordable Membership Options
            </h3>
            <div className="flex flex-col gap-4">
              <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-slate-200 dark:border-zinc-700">
                <p className="text-slate-700 dark:text-zinc-300">
                  <span className="font-bold">Conference Attendees: </span>
                  Your annual conference registration fee automatically includes
                  a one-year society membership.
                </p>
              </div>
              <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-slate-200 dark:border-zinc-700">
                <p className="text-slate-700 dark:text-zinc-300">
                  <span className="font-bold">Direct Membership: </span>
                  Prefer to join or renew without attending? For 2027, enjoy our
                  introductory rates starting at a low{" "}
                  <span className="font-bold">$10 for Students</span>. Direct
                  membership registration will be made available after upcomming
                  conferences.
                </p>
              </div>
            </div>

            <div className="flex bg-emerald-50 dark:bg-emerald-950 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800 items-center justify-center gap-4">
              <LuShieldCheck className="shrink-0 text-emerald-600 dark:text-emerald-400 size-6" />
              <p className="text-emerald-800 dark:text-emerald-200 font-medium">
                MCBIOS site and conference registration now available
              </p>
            </div>

            <button
              type="button"
              onClick={handleJoinClick}
              className="btn btn-lg bg-red-800 text-white font-semibold hover:bg-red-950 self-center"
            >
              Sign Up Now
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
