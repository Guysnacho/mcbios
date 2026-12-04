/**
 * Organization-defined registration tiers and add-ons, as the suite's `GET /api/registration/catalog` returns
 * them. The rules (windows, caps, codes, eligibility) are the suite's database's: nothing here decides who may
 * buy what; it only shapes the answer. Checkout and the picker are the SDK's `RegistrationForm`.
 */
export type AddonCategory = "excursion" | "food" | "transport" | "workshop" | "merchandise" | "other";

export const ADDON_CATEGORIES: { value: AddonCategory; label: string }[] = [
  { value: "excursion", label: "Excursions" },
  { value: "food", label: "Food" },
  { value: "transport", label: "Transport" },
  { value: "workshop", label: "Workshops" },
  { value: "merchandise", label: "Merchandise" },
  { value: "other", label: "Other" },
];

export type CatalogOffer = {
  id: string;
  label: string;
  /** Minor units of the currency */
  amount: number;
  currency: string;
  startsAt: string | null;
  endsAt: string | null;
  /** Places left on this offer; null when uncapped */
  remaining: number | null;
};

export type CatalogTier = {
  id: string;
  name: string;
  description: string;
  hidden: boolean;
  remaining: number | null;
  offers: CatalogOffer[];
};

export type CatalogAddon = {
  id: string;
  category: AddonCategory;
  name: string;
  description: string;
  maxPerPerson: number;
  requiresRegistration: boolean;
  eligibleTierIds: string[] | null;
  remaining: number | null;
  offers: CatalogOffer[];
};

export type RegistrationWindow = { startDate: string | null; endDate: string | null; windowOpen: boolean };

export type Catalog = {
  currency: string;
  registration: RegistrationWindow;
  subscriptionActive: boolean;
  /** What an embedded checkout needs: the account to charge on and the platform's publishable key */
  stripeAccount: string | null;
  publishableKey: string | null;
  /** Present when a code was sent: whether it unlocked anything */
  codeValid?: boolean;
  tiers: CatalogTier[];
  addons: CatalogAddon[];
};
