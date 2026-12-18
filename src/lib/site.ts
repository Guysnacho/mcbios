// Conference Suite (canonical host: browsers won't follow redirects on CORS preflights).
export const SUITE_URL =
  process.env.NEXT_PUBLIC_SUITE_URL || "https://www.conferencesuite.net";

// Session proposals go through a Google Form. PROPOSAL_FORM_ID is the suite's native form, kept for later.
export const PROPOSAL_FORM_ID = process.env.NEXT_PUBLIC_PROPOSAL_FORM_ID ?? "";
export const SESSION_PROPOSAL_URL = "https://forms.gle/VDm53L7xTU91XXRi9";

/** Full suite page for a form: signed-in members see and can edit their submission here. */
export const suiteFormUrl = (formId: string) => `${SUITE_URL}/form/${formId}`;

// Extended from Dec 31, 2026. End of day, Jan 8 2027, in the viewer's local time. No time of day has been announced.
export const PROPOSAL_DEADLINE = "2027-01-08T23:59:59";
export const PROPOSAL_DEADLINE_LABEL = "January 8, 2027 (extended)";

export const VENUE_NAME = "University of Dallas";
export const VENUE_LOCATION = "Irving, Texas";

export const MAIN_SITE_URL = "https://mcbios.com";

export const NAV_ITEMS = [
  { href: "/sessions", label: "Session Proposals" },
  { href: "/abstracts", label: "Abstracts" },
  { href: "/ysea", label: "YSEA" },
  { href: "/schedule", label: "Schedule" },
  { href: "/accommodations", label: "Accommodations" },
  { href: "/about", label: "About" },
];

export const KEY_DATES = [
  { date: "Now", label: "Abstract submission opens", tbd: false },
  // The date comes from the suite (the org's registration window), never from here
  { date: "Now", label: "Registration opens", tbd: false, registration: true },
  { date: "Jan 8, 2027", label: "Session proposals due (extended)", tbd: false },
  { date: "Jan 15, 2027", label: "Early registration deadline", tbd: false },
  { date: "Jan 30, 2027", label: "YSEA application deadline", tbd: false },
  { date: "Feb 15, 2027", label: "Abstract submission deadline", tbd: false },
  { date: "Feb 28, 2027", label: "Late-breaking abstract submission deadline", tbd: false },
  { date: "Mar 17-19, 2027", label: "MCBIOS 2027 conference", tbd: false },
];

export const SUGGESTED_TOPICS = [
  {
    id: 1,
    title:
      "Application of Machine Learning in Components of Predictive Public Health",
    category: "Public Health",
  },
  {
    id: 2,
    title:
      "Artificial Intelligence (AI) Shakes Up Drug Discovery & Development",
    category: "Drug Discovery",
  },
  {
    id: 3,
    title: "Barriers and Pitfalls of AI Application in Clinical Medicine",
    category: "Clinical AI",
  },
  {
    id: 4,
    title: "Cancer Informatics & Precision Oncology",
    category: "Oncology",
  },
  {
    id: 5,
    title:
      "Characterization of Microbiome Ecology and Pathogen Virulence via AI/ML",
    category: "Microbiome",
  },
  {
    id: 6,
    title:
      "Computational Approaches in Decoding the Tumor Immune Microenvironment",
    category: "Oncology",
  },
  {
    id: 7,
    title: "Data-Centric AI and Regulatory Science",
    category: "Regulatory Science",
  },
  {
    id: 8,
    title: "Liquid Biopsy Science and Biomarker Discovery",
    category: "Biomarkers",
  },
  {
    id: 9,
    title: "Machine Learning and Single-Cell Genomics in Biology and Medicine",
    category: "Genomics",
  },
  {
    id: 10,
    title: "Machine Learning Applications in Toxicology",
    category: "Toxicology",
  },
  {
    id: 11,
    title: "Network Biology and Systems Medicine",
    category: "Systems Biology",
  },
  {
    id: 12,
    title: "Predicting, Modeling, and Testing of Drug Combinations",
    category: "Drug Discovery",
  },
  {
    id: 13,
    title:
      "Teaching and Learning Resources for Bioinformatics, Machine Learning, and AI",
    category: "Education",
  },
  {
    id: 14,
    title:
      "Terminologies, Standards, and Ethics in AI-Driven Biological Analysis",
    category: "Ethics & Standards",
  },
  {
    id: 15,
    title: "Text Analytics and LLMs for Drug Safety and Health Data",
    category: "LLMs & NLP",
  },
  {
    id: 16,
    title:
      "Toxicogenomics in the Assessment of Pharmacological and Environmental Toxicity",
    category: "Toxicology",
  },
];
