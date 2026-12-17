"use client";

import { suiteConfig } from "@/suite.config";
import { RegistrationForm } from "@conferencesuite/ui";

/**
 * Conference registration, rendered by the Conference Suite SDK. Whether it is open, which tiers and add-ons
 * are on sale, what is left, and whether this person is already registered all come from the suite; checkout
 * returns to `/payment` (the SDK's `PaymentStatus`).
 */
export const ConferenceRegistration = () => (
  <section>
    <div className="w-3/4 xl:w-1/2 mx-auto space-y-5">
      <div className="flex flex-col items-center my-5 gap-3">
        <h2 className="font-semibold leading-tight text-4xl text-center">
          MCBIOS Conference Registration
        </h2>
        <hr className="w-full border-t" />
        <p className="text-zinc-600 dark:text-zinc-300">
          If you haven&apos;t already and plan on attending this year&apos;s
          conference please pay your registration fees. Registration fees
          include access to all scientific sessions, meals, receptions, banquet,
          and 1 year of MCBIOS membership. Membership gives you access to past
          conference recordings, upcoming elections, and more!
        </p>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm">
          Please enter the name and email address of the person who will be
          attending, not the purchaser&apos;s details if they differ.
        </p>
      </div>
      <RegistrationForm config={suiteConfig} returnPath="/payment" />
    </div>
  </section>
);
