"use client";

import { suiteConfig } from "@/suite.config";
import { PaymentStatus } from "@conferencesuite/ui";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Status() {
  const sessionId = useSearchParams().get("session_id");
  return (
    <main className="mx-auto max-w-lg px-4 py-10">
      <PaymentStatus
        config={suiteConfig}
        sessionId={sessionId}
        registerHref="/events"
        homeHref="/"
      />
    </main>
  );
}

/** Where checkout returns (`?session_id=`). The older `/payment/[id]` keeps serving return URLs already issued. */
export default function Page() {
  return (
    <Suspense>
      <Status />
    </Suspense>
  );
}
