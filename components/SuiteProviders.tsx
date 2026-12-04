"use client";

import { Events, useAnalytics } from "@/lib";
import { suiteConfig } from "@/suite.config";
import { AuthProvider } from "@conferencesuite/react";
import { AuthDialog, AuthNotice } from "@conferencesuite/ui";
import { useRouter } from "next/navigation";

/**
 * The Conference Suite SDK's auth state plus its sign-in dialog and the announcement ("Welcome back"). Open the
 * dialog from anywhere with `useAuth().open("signin" | "signup")`. A successful sign-in or sign-up lands on the
 * dashboard, as the old modal did.
 */
export function SuiteProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { trackEvent } = useAnalytics();
  return (
    <AuthProvider
      config={suiteConfig}
      onSignedIn={() => {
        trackEvent(Events.AUTH.LOGIN_ATTEMPT, { error: false });
        router.push("/dashboard");
      }}
    >
      {children}
      <AuthDialog />
      <AuthNotice />
    </AuthProvider>
  );
}
