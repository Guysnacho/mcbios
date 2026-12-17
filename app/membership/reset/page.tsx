"use client";

import { toaster } from "@/components/toaster";
import { Field } from "@ark-ui/react/field";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Events, useAnalytics } from "@/lib";
import { createClient } from "@/lib/supabase/client";
import { Database } from "@/lib/supabase/types";
import { SupabaseClient } from "@supabase/supabase-js";
import { Eye, EyeOff } from "lucide-react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { LuKeyRound, LuShieldCheck } from "react-icons/lu";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = use(searchParams);
  const router = useRouter();
  const client = createClient();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [valid, setValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const { trackEvent } = useAnalytics();

  async function verifyResetSession(client: SupabaseClient<Database>) {
    const { error } = await client.auth.verifyOtp({
      type: "recovery",
      token_hash: params.tokenHash as string,
    });

    trackEvent(Events.AUTH.PASSWORD_RESET_ATTEMPT, {
      error: error ? error.message : false,
    });
    if (error) {
      toaster.create({
        type: "error",
        title: "Ran into an issue verifying your email session",
        description: error.message,
      });
      return;
    } else {
      setValid(true);
    }
  }

  async function handleUpdate(client: SupabaseClient<Database>) {
    setLoading(true);
    const { error } = await client.auth.updateUser({
      password,
    });

    trackEvent(Events.AUTH.PASSWORD_RESET_RESULT, {
      error: error ? error.message : false,
    });
    if (error) {
      toaster.create({
        type: "error",
        title: "Ran into an issue updating your password",
        description:
          "If an issue persists, please reach out to team@tunjiproductions.com - " +
          error.message,
      });
      setLoading(false);
    } else {
      toaster.create({
        type: "success",
        title: "Your request has been recieved",
        description: "Feel free to login using your new credentials!",
      });
      router.replace("/membership?reset=true");
    }
  }

  useEffect(() => {
    if (params.tokenHash && params.email && params.token) {
      verifyResetSession(client).finally(() => setLoading(false));
    } else setLoading(false);

    return () => {
      client.auth.signOut({
        scope: "global",
      });
    };
  }, [router]);

  const passwordsMatch = password === confirm;
  const passwordValid = password.length >= 6;

  return (
    <>
      <PageViewTracker event={Events.NAV.MEMBERSHIP_RESET} />
      <Head>
        <title>MCBIOS Account Recovery</title>
        <meta content="MCBIOS Membership Recovery | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>

      {/* Hero Section */}
      <section className="pt-40 pb-16 bg-slate-50 dark:bg-zinc-950">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            {/* Left - Illustration */}
            <div className="flex-1 max-w-[300px] lg:max-w-[400px] order-2 lg:order-1">
              <img
                src="https://blush.design/api/download?shareUri=zp2x6bt35MyJr384&c=Hair_0%7Ef3ddb4-0.0.2%7E765227-0.0.3%7E765227-0.0.4%7Eee4e2f-0.0.5%7E8ae0d3_Skin_0%7Ea15122-0.0.2%7Effd4aa-0.0.3%7Edb8c5c-0.0.4%7Effc280-0.0.5%7Edb8c5c&bg=ffffff&w=800&h=800&fm=png"
                alt="People collaborating"
                className="w-full h-auto"
              />
            </div>

            {/* Right - Content */}
            <div className="flex-1 order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex p-3 bg-red-100 rounded-xl items-center justify-center dark:bg-red-950">
                  <LuKeyRound className="shrink-0 text-red-800 size-6 dark:text-red-300" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-red-800 dark:text-red-300">
                  Account Recovery
                </p>
              </div>
              <h1 className="font-semibold text-4xl md:text-5xl text-slate-900 mb-4 leading-tight dark:text-zinc-100">
                Reset Your Password
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed dark:text-zinc-300">
                Enter a new password below to regain access to your MCBIOS
                account and continue engaging with our bioinformatics community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-white dark:bg-zinc-900">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-xl px-4 sm:px-6">
          {loading ? (
            <div className="flex justify-center items-center min-h-[200px]">
              <span className="loading loading-spinner text-red-800 dark:text-red-300" />
            </div>
          ) : valid ? (
            <form
              onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                handleUpdate(client);
              }}
              className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-200 dark:bg-zinc-900 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-6">
                <Field.Root required className="flex flex-col gap-1">
                  <Field.Label className="text-sm font-medium">
                    New Password
                  </Field.Label>
                  <div className="relative w-full">
                    <Field.Input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      onChange={(e) => setPassword(e.currentTarget.value)}
                      value={password}
                      placeholder="Enter your new password"
                      className="input input-lg w-full pr-12"
                    />
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm absolute top-1/2 right-1 z-[1] -translate-y-1/2"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                  {password && !passwordValid && (
                    <p className="text-sm text-orange-700 mt-1 dark:text-orange-400">
                      Password must be at least 6 characters
                    </p>
                  )}
                </Field.Root>

                <Field.Root required className="flex flex-col gap-1">
                  <Field.Label className="text-sm font-medium">
                    Confirm Password
                  </Field.Label>
                  <Field.Input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    onChange={(e) => setConfirm(e.currentTarget.value)}
                    value={confirm}
                    placeholder="Confirm your new password"
                    className="input input-lg w-full"
                  />
                  {confirm && !passwordsMatch && (
                    <p className="text-sm text-orange-700 mt-1 dark:text-orange-400">
                      Passwords do not match
                    </p>
                  )}
                </Field.Root>

                <button
                  type="submit"
                  disabled={loading || !passwordsMatch || !passwordValid}
                  className="btn btn-lg bg-red-800 text-white font-bold hover:bg-red-950 mt-4"
                >
                  Update Password
                </button>

                <div className="flex bg-emerald-50 p-4 rounded-xl border border-emerald-200 items-center gap-3 dark:bg-emerald-950">
                  <LuShieldCheck className="shrink-0 text-emerald-600 size-5 dark:text-emerald-400" />
                  <p className="text-sm text-emerald-800 dark:text-emerald-300">
                    Your password is securely encrypted and never stored in
                    plain text.
                  </p>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-orange-50 p-8 rounded-2xl border border-orange-200 text-center dark:bg-orange-950">
              <h3 className="font-semibold leading-tight text-xl text-orange-800 mb-3 dark:text-orange-300">
                Invalid or Expired Link
              </h3>
              <p className="text-orange-800 mb-6 dark:text-orange-300">
                This password reset link is no longer valid. Please request a
                new one.
              </p>
              <button
                type="button"
                onClick={() => router.push("/membership")}
                className="btn bg-orange-700 text-white"
              >
                Return to Membership
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
