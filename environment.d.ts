declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      NODE_ENV: "development" | "production" | "test";

      NEXT_PUBLIC_SUPABASE_PUB_KEY: string;
      NEXT_PUBLIC_SUPABASE_URL: string;
      NEXT_PUBLIC_APP_URL: string;
      /** The org's short name in the suite (MCBIOS-2027); the SDK looks up the org id and Supabase details from it */
      NEXT_PUBLIC_ORG?: string;
      NEXT_PUBLIC_REGISTRATION_FORM_ID?: string;
      NEXT_PUBLIC_SUITE_URL?: string;
      NEXT_PUBLIC_COOKIE_DOMAIN?: string;
      NEXT_PUBLIC_ANALYTICS_KEY: string;
    }
  }
}

export {};
