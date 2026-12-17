"use client";

import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { DnaHelix } from "@/components/svg/DnaHelix";
import Head from "next/head";
import { LuClipboardList, LuFileText, LuLock } from "react-icons/lu";

export default function Page() {
  return (
    <>
      <PageViewTracker event={Events.NAV.FORMS} />
      <Head>
        <title>MCBIOS Forms</title>
        <meta content="MCBIOS Forms | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>
      {/* Hero Section */}
      <section className="pt-40 pb-16 bg-slate-50 dark:bg-zinc-900 relative overflow-hidden">
        <div className="absolute -right-[80px] top-[50%] [transform:translateY(-50%)_rotate(-10deg)] opacity-3 hidden lg:block">
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-6xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left - Image */}
            <div className="flex-1 max-w-[300px] lg:max-w-[400px] order-2 lg:order-1">
              <img
                src="https://blush.design/api/download?shareUri=unSj1VTUqC9V06JG&c=Hair_0%7E878787-0.2%7Ec38741_Skin_0%7Ec26e5e-0.2%7E7d4439&w=800&h=800&fm=png"
                alt="People talking"
                className="w-full h-auto"
              />
            </div>

            {/* Right - Content */}
            <div className="flex-1 order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex p-3 bg-red-100 rounded-xl items-center justify-center dark:bg-red-950">
                  <LuClipboardList className="shrink-0 text-red-800 size-6 dark:text-red-300" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-red-800 dark:text-red-300">
                  Resources
                </p>
              </div>
              <h1 className="font-semibold text-4xl md:text-5xl text-slate-900 dark:text-white mb-4 leading-tight">
                MCBIOS Forms
              </h1>
              <p className="text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
                Access official forms for conference registration, name tags,
                and other society-related submissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="py-20 bg-white dark:bg-zinc-950 relative overflow-hidden">
        <div className="absolute -left-[60px] -bottom-[80px] opacity-2 [transform:rotate(15deg)] hidden xl:block">
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-3xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="flex flex-col gap-6">
            {/* Name Tag Form Card */}
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex w-12 h-12 bg-red-100 rounded-xl items-center justify-center shrink-0 dark:bg-red-950">
                    <LuFileText className="shrink-0 text-red-800 size-6 dark:text-red-300" />
                  </div>
                  <div>
                    <h3 className="leading-tight text-lg font-bold text-slate-900 dark:text-white mb-1">
                      Name Tag Confirmation
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400">
                      Confirm your name tag details for the upcoming conference
                    </p>
                  </div>
                </div>
                <button type="button" disabled className="btn shrink-0">
                  <LuLock size={16} />
                  Closed
                </button>
              </div>
            </div>

            {/* Placeholder for future forms */}
            <div className="flex p-6 bg-slate-100 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700 border-dashed items-center justify-center min-h-[120px]">
              <p className="text-slate-600 dark:text-zinc-400 text-sm font-medium">
                More forms will be available here as needed
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
