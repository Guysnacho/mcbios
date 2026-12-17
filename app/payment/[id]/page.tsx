import NextLink from "next/link";
import { PaymentAnalyticsTrigger } from "@/components/payment/PaymentAnalyticsTrigger";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { getOrgId } from "@/lib/org";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "MCBIOS Payment Confirmation | MidSouth Computational Biology and Bioinformatics Society",
  description: "MCBIOS is a non-profit organization founded in 2003.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch the checkout session from the Conference Suite (payment is on the
  // org's Stripe Connect account; the suite's webhook applies it)
  const suiteUrl =
    process.env.NEXT_PUBLIC_SUITE_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3001"
      : "https://www.conferencesuite.net");
  const { customer_email, status } = await fetch(
    `${suiteUrl}/api/stripe/registration-checkout?org_id=${await getOrgId().catch(() => "")}&session_id=${encodeURIComponent(id)}`,
    { cache: "no-store" },
  )
    .then(async (res) =>
      res.ok
        ? ((await res.json()) as {
            status: "open" | "complete" | "expired" | null;
            customer_email: string | null;
          })
        : { status: null, customer_email: null },
    )
    .catch(() => ({ status: null, customer_email: null }));

  const isComplete = status === "complete";

  return (
    <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-lg py-10">
      <PageViewTracker event={Events.NAV.PAYMENT} />
      <div className="flex items-center justify-center">
        <div className="flex flex-col gap-6 text-center">
          {/* Logo */}
          <div>
            <img
              src="/images/logo.jpg"
              alt="MCBIOS Logo"
              style={{
                maskImage:
                  "linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
              }}
              className="mx-auto"
            />
          </div>

          {isComplete && <PaymentAnalyticsTrigger />}

          {/* Title */}
          <h2 className="font-semibold leading-tight text-xl">
            {isComplete ? "Payment Confirmed" : "Payment Issue"}
          </h2>

          {/* Status Message */}
          <div
            className={`alert text-left ${isComplete ? "alert-success alert-soft" : "alert-error alert-soft"}`}
          >
            <div>
              {isComplete ? (
                <>
                  Thank you for your contribution to the society! A confirmation
                  email has been sent to{" "}
                  <span className="font-medium">
                    {customer_email
                      ? customer_email + "."
                      : "the provided email."}
                  </span>
                </>
              ) : (
                <>
                  Something went wrong while verifying your payment. Please
                  confirm your transaction history and allow some time before
                  attempting another purchase.
                </>
              )}
            </div>
          </div>

          {/* Navigation */}
          <NextLink href="/" className="btn bg-teal-700 text-white mx-auto gap-2 underline-offset-2 hover:underline hover:no-underline">
            <ChevronLeft size={18} />
            Home
          </NextLink>

          {/* Support */}
          <p className="text-sm">
            If you have any questions, please email{" "}
            <a
              href="mailto:team@tunjiproductions.com"
              className="underline-offset-2 hover:underline text-blue-600 underline dark:text-blue-400"
            >
              team@tunjiproductions.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
