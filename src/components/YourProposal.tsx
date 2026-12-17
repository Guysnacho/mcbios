"use client";

import { PROPOSAL_FORM_ID } from "@/lib/site";
import { suiteConfig } from "@/suite.config";
import { EntryHistory } from "@conferencesuite/ui";

/**
 * A signed-in person's proposal as the suite holds it, with its earlier versions. Proposals go through a
 * Google Form now, so this is for those sent through the native form before; for everyone else it is nothing.
 */
export function YourProposal() {
  if (!PROPOSAL_FORM_ID) return null;
  return <EntryHistory config={suiteConfig} formId={PROPOSAL_FORM_ID} heading="Your proposal" />;
}
