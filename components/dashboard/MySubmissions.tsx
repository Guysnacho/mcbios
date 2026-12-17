"use client";

import { getOrgId } from "@/lib/org";
import { createClient } from "@/lib/supabase/client";
import { suiteConfig } from "@/suite.config";
import { EntryHistory } from "@conferencesuite/ui";
import { ChevronDown } from "lucide-react";
import NextLink from "next/link";
import { useState } from "react";
import useSWR from "swr";

type Entry = {
  formId: string;
  title: string;
  isPublic: boolean;
  savedAt: string;
};

/** The signed-in person's latest entry on each of this org's forms. Row policies allow only their own rows. */
async function fetchEntries(userId: string): Promise<Entry[]> {
  const { data } = await createClient()
    .from("submission")
    .select("form_id, updated_at, form!inner(org_id, meta)")
    .eq("user_id", userId)
    .eq("form.org_id", await getOrgId())
    .order("updated_at", { ascending: false })
    .throwOnError();
  const latest = new Map<string, Entry>();
  for (const row of data ?? []) {
    if (latest.has(row.form_id)) continue;
    const meta = row.form.meta as { title?: string; public?: unknown } | null;
    latest.set(row.form_id, {
      formId: row.form_id,
      title: meta?.title || "Untitled form",
      isPublic: String(meta?.public) === "true",
      savedAt: row.updated_at,
    });
  }
  return [...latest.values()];
}

function EntryRow({ entry }: { entry: Entry }) {
  // The history is only asked for once the row is opened
  const [opened, setOpened] = useState(false);
  return (
    <details
      className="group rounded-lg border p-4"
      onToggle={(e) => e.currentTarget.open && setOpened(true)}
    >
      <summary className="flex items-center justify-between gap-4">
        <span>
          <span className="block font-medium">{entry.title}</span>
          <span className="block text-sm text-zinc-600 dark:text-zinc-400">
            Saved {new Date(entry.savedAt).toLocaleDateString()}
          </span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      {opened && (
        <div className="mt-4 flex flex-col gap-3">
          <EntryHistory
            config={suiteConfig}
            formId={entry.formId}
            heading="Versions"
          />
          {entry.isPublic && (
            <NextLink
              href={`/forms/${entry.formId}`}
              className="text-sm underline"
            >
              Open the form
            </NextLink>
          )}
        </div>
      )}
    </details>
  );
}

export function MySubmissions({ userId }: { userId: string }) {
  const { data, error } = useSWR(["my-submissions", userId], () =>
    fetchEntries(userId),
  );
  if (error)
    return <p role="alert">We couldn&apos;t load your submissions.</p>;
  if (!data) return <p role="status">Loading your submissions...</p>;
  if (!data.length)
    return (
      <p className="text-zinc-600 dark:text-zinc-400">
        Nothing yet. Forms you send while signed in show up here.
      </p>
    );
  return (
    <div className="flex flex-col gap-3">
      {data.map((entry) => (
        <EntryRow key={entry.formId} entry={entry} />
      ))}
    </div>
  );
}
