"use client";

import { formatMoney } from "@/lib/money";
import { useRegistrationCatalog } from "@/lib/registration";
import { LuStar, LuSparkles, LuZap } from "react-icons/lu";

export type MembershipTier = "professional" | "postdoc" | "student";

export interface MembershipPlan {
  id: MembershipTier;
  name: string;
  subtitle: string;
  benefits: string[];
  icon: typeof LuStar;
  color: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "professional",
    name: "Professional",
    subtitle: "For Researchers & Faculty",
    benefits: ["Full voting rights in society", "Leadership board eligibility"],
    icon: LuZap,
    color: "red",
  },
  {
    id: "postdoc",
    name: "Postdoc",
    subtitle: "For Postdoctoral Researchers",
    benefits: ["Career development resources", "Mentorship opportunities"],
    icon: LuSparkles,
    color: "red",
  },
  {
    id: "student",
    name: "Student",
    subtitle: "For Undergraduates & PhDs",
    benefits: ["Scholarship & award eligibility", "Career networking access"],
    icon: LuStar,
    color: "red",
  },
];

interface MembershipPlansProps {
  onPlanSelect?: (plan: MembershipPlan) => void;
  showNote?: boolean;
  variant?: "card" | "inline";
}

export const MembershipPlans = ({
  onPlanSelect,
  showNote = true,
  variant = "card",
}: MembershipPlansProps) => {
  // Prices come from the tiers the org sells in the Conference Suite: a plan card shows the cheapest
  // offer of the tier whose name starts with the plan's ("Postdoc" matches "Postdoctoral"); "—" when the
  // org sells no such tier
  const { data: catalog } = useRegistrationCatalog();
  const priceFor = (plan: MembershipPlan) => {
    const offers =
      catalog?.tiers.find((t) => t.name.toLowerCase().startsWith(plan.id))
        ?.offers ?? [];
    const cheapest = [...offers].sort((a, b) => a.amount - b.amount)[0];
    return cheapest
      ? (formatMoney(cheapest.amount, cheapest.currency, "en-US") ?? "—")
      : "—";
  };

  if (variant === "inline") {
    return (
      <div className="flex flex-col gap-8">
        {membershipPlans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => onPlanSelect?.(plan)}
            role="group"
            className="group p-8 rounded-[32px] bg-slate-50 border-2 border-transparent transition-all cursor-pointer hover:border-red-200 hover:bg-red-50/30 dark:bg-zinc-950"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-semibold leading-tight text-xl text-slate-900 uppercase tracking-wider dark:text-zinc-100">
                  {plan.name}
                </h4>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1 dark:text-zinc-400">
                  {plan.subtitle}
                </p>

                <div className="flex flex-col gap-3 text-slate-600 text-sm font-medium mt-3 dark:text-zinc-300">
                  {plan.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <plan.icon className="shrink-0 text-[#800000] size-4" />
                      <p>{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-4xl text-[#800000]">{priceFor(plan)}</p>
              </div>
            </div>
          </div>
        ))}

        {showNote && (
          <div className="flex mt-4 p-6 bg-red-50/50 rounded-2xl border border-red-100 items-center gap-4 dark:bg-red-950">
            <LuSparkles className="shrink-0 text-emerald-600 size-6 dark:text-emerald-400" />
            <p className="text-[11px] uppercase tracking-widest text-slate-500 leading-tight dark:text-zinc-400">
              Registration fee for the annual conference includes a
              complimentary one-year membership.
            </p>
          </div>
        )}
      </div>
    );
  }

  // Card variant (for home page)
  return (
    <div className="flex flex-col border bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-6">
          Conference Registration
        </p>

        <div className="flex flex-col gap-4">
          {membershipPlans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => onPlanSelect?.(plan)}
              className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-all cursor-pointer hover:border-red-300 hover:bg-red-50 hover:shadow-[0_0_20px_rgba(185,_28,_28,_0.15)] hover:[transform:translateY(-2px)] hover:dark:border-red-600 hover:dark:bg-red-950"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-zinc-900 dark:text-white text-lg">
                    {plan.name}
                  </p>
                  <p className="text-xs text-zinc-500 uppercase tracking-wide dark:text-zinc-400">
                    {plan.subtitle}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline gap-1">
                    <p className="text-3xl font-bold text-red-800 dark:text-red-400">
                      {priceFor(plan)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {plan.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <LuStar className="shrink-0 text-[#B91C1C] size-3.5" />
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {showNote && (
          <div className="flex bg-red-50 dark:bg-red-950 rounded-lg p-4 gap-3 items-start mt-6">
            <div className="flex w-6 h-6 bg-red-100 dark:bg-red-950 rounded-full items-center justify-center shrink-0 mt-0.5">
              <LuSparkles className="shrink-0 text-[#B91C1C] size-3" />
            </div>
            <p className="text-xs text-red-800 my-auto dark:text-red-200">
              Registration fee includes complimentary one-year MCBIOS
              membership.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
