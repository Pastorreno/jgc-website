import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Welcome back, {user?.email}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-1">Total Entries</h3>
          <p className="text-3xl font-bold text-blue-600">—</p>
          <p className="text-sm text-gray-400 mt-1">
            Connect Supabase to see data
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-1">This Week</h3>
          <p className="text-3xl font-bold text-green-600">—</p>
          <p className="text-sm text-gray-400 mt-1">
            New entries this week
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-1">Status</h3>
          <p className="text-3xl font-bold text-yellow-600">Active</p>
          <p className="text-sm text-gray-400 mt-1">
            App is running
          </p>
        </div>
      </div>

      <div className="mt-10 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/form"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition-colors font-medium"
          >
            New Entry
          </Link>
          <Link
            href="/admin"
            className="border border-gray-300 hover:border-gray-400 text-gray-700 px-5 py-2.5 rounded-lg transition-colors font-medium"
          >
            View All Records
          </Link>
        </div>
      </div>
    </div>
  );
}
