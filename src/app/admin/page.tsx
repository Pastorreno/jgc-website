import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  // Try to fetch entries — will gracefully handle missing table
  const { data: entries, error } = await supabase
    .from("entries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin</h1>
          <p className="text-gray-500 mt-1">View and manage all records.</p>
        </div>
      </div>

      {error ? (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl">
          <h3 className="font-semibold text-yellow-800 mb-2">
            Supabase Setup Needed
          </h3>
          <p className="text-yellow-700 text-sm mb-4">
            Create an &quot;entries&quot; table in your Supabase dashboard with
            these columns:
          </p>
          <pre className="bg-yellow-100 p-4 rounded-lg text-sm text-yellow-900 overflow-x-auto">
            {`id          uuid      default gen_random_uuid()  (primary key)
name        text
email       text
phone       text
notes       text
created_at  timestamptz  default now()`}
          </pre>
          <p className="text-yellow-600 text-xs mt-3">
            Error: {error.message}
          </p>
        </div>
      ) : entries && entries.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Phone
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Notes
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {entries.map((entry) => (
                <tr key={entry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {entry.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {entry.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {entry.phone || "—"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {entry.notes || "—"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(entry.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-200 text-center">
          <p className="text-gray-400 text-lg">No entries yet.</p>
          <p className="text-gray-400 text-sm mt-1">
            Use the Form page to create your first record.
          </p>
        </div>
      )}
    </div>
  );
}
