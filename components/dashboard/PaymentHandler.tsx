"use client";

import { Events, getBaseServiceURL, useAnalytics } from "@/lib";
import { type Catalog, type Selection, selectionBody } from "@/lib/catalog";
import { createClient } from "@/lib/supabase/client";
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useCallback, useMemo } from "react";

export type PaymentBody = {
  catalog: Catalog;
  /** What to buy: a tier offer and/or add-on offers, and an access code */
  selection: Selection;
  email: string;
  fname?: string;
  lname?: string;
  institution?: string;
  /** Shown when checkout can't start (a sold-out tier, a closed window, ...) */
  onError?: (message: string) => void;
};

/**
 * Embedded registration checkout. What is for sale, and the checkout session, come from the Conference
 * Suite (Stripe Connect): the suite holds the places, checks every rule, and its webhook records the
 * payment, so this site holds no Stripe secret key and no service-role key.
 */
export const PaymentHandler = ({
  catalog,
  selection,
  email,
  fname,
  lname,
  institution,
  onError,
}: PaymentBody) => {
  const { trackEvent } = useAnalytics();
  const formId = process.env.NEXT_PUBLIC_REGISTRATION_FORM_ID;
  const stripe = useMemo(
    () =>
      catalog.publishableKey && catalog.stripeAccount
        ? loadStripe(catalog.publishableKey, { stripeAccount: catalog.stripeAccount })
        : null,
    [catalog.publishableKey, catalog.stripeAccount],
  );

  const fetchClientSecret = useCallback(async () => {
    trackEvent(Events.REGISTRATION.CHECKOUT_FORM_CREATED, undefined);
    // Signed-in members send their access token; the suite derives the member
    // from it (never from the body).
    const { data: sessionData } = await createClient().auth.getSession();
    const token = sessionData.session?.access_token;

    // The registration form's payment field: the suite's registration form is where checkout starts
    const formRes = await fetch(
      `${getBaseServiceURL()}/api/form?id=${formId}&org_id=${process.env.NEXT_PUBLIC_ORG_ID}`,
    );
    const form = await formRes.json();
    const field = (form?.schema as { id: string; type: string }[] | undefined)?.find((f) => f.type === "payment");
    if (!formRes.ok || !field) {
      const message = "Registration isn't set up yet. Please contact the organizers.";
      onError?.(message);
      throw new Error(message);
    }

    const res = await fetch(`${getBaseServiceURL()}/api/stripe/form-checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        org_id: process.env.NEXT_PUBLIC_ORG_ID,
        form_id: formId,
        field_id: field.id,
        is_public: true,
        ...selectionBody(selection),
        email,
        fname,
        lname,
        institution,
        return_url: `${window.location.origin}/payment/{CHECKOUT_SESSION_ID}`,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      const message = data.message ?? "Unable to start checkout";
      onError?.(message);
      throw new Error(message);
    }
    return data.clientSecret as string;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selection, email, fname, lname, institution, formId]);

  if (!formId) return <p role="alert">Registration isn&apos;t set up yet. Please contact the organizers.</p>;
  if (!stripe) return <p role="alert">Payments are not available right now</p>;

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={stripe} options={{ fetchClientSecret }}>
        <EmbeddedCheckout id="stripe-checkout" />
      </EmbeddedCheckoutProvider>
    </div>
  );
};
