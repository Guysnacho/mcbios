import { toaster } from "@/components/toaster";
import { memberRegistrationFetcher } from "@/lib";
import { createClient } from "@/lib/supabase/client";
import useSWR from "swr";

/**
 * Everyone registered for this year's conference (paid guests and signed-in members alike), with their
 * tier, where it stands and their add-ons, as the suite records them.
 */
export const Registrations = () => {
  const client = createClient();

  const { data, isLoading } = useSWR(
    "/admin/registration/member",
    () => memberRegistrationFetcher(client),
    {
      onError(err) {
        toaster.create({
        type: "error",
          title: "Issue fetching registrations",
          description: err.message,
        });
      },
    },
  );

  return (
    <div>
      <div className="overflow-auto max-h-[500px] overflow-y-auto border border-zinc-200 dark:border-zinc-700 rounded-lg">
        {isLoading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <span className="loading loading-spinner text-purple-500" />
          </div>
        ) : (
          <table className="w-full border-collapse text-left text-sm [&_tbody_tr:nth-child(odd)]:bg-zinc-50 dark:[&_tbody_tr:nth-child(odd)]:bg-zinc-900">
            <caption className="caption-bottom py-2 text-slate-600 dark:text-zinc-400">
              A view into all conference registrations.
            </caption>
            <thead>
              <tr className="border-b bg-zinc-50 dark:bg-zinc-800">
                {columns.map((header) => (
                  <th
                    key={header}
                    className="px-3 py-2 text-slate-900 dark:text-white font-bold text-xs uppercase py-3"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {data?.map((user, idx) => (
                <tr key={user.user_id} className="border-b">
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {idx + 1}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.fname} {user.lname}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.email}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.tierName ?? "—"}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.status}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.addons.length
                      ? user.addons
                          .map((a) => `${a.name} × ${a.quantity}`)
                          .join(", ")
                      : "—"}
                  </td>
                  <td className="px-3 py-2 text-sm text-slate-700 dark:text-zinc-300">
                    {user.institution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const columns = [
  "#",
  "Name",
  "Email",
  "Tier",
  "Status",
  "Add-ons",
  "Institution",
];

export default Registrations;
