"use client";

import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { suiteConfig } from "@/suite.config";
import { ProposalForm } from "@conferencesuite/ui";
import { use } from "react";

/**
 * Any public form of the org, rendered natively by the SDK (no embed): `/forms/<form id>`. Who may answer, the
 * questions and the limits are the suite's. A form the SDK can't render (one with a payment field) links to the suite.
 */
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const formId = decodeURIComponent(id);
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-32">
      <PageViewTracker event={Events.NAV.FORMS} />
      <ProposalForm
        config={suiteConfig}
        formId={formId}
        fallbackUrl={`${suiteConfig.suiteUrl}/form/${encodeURIComponent(formId)}`}
      />
    </main>
  );
}
