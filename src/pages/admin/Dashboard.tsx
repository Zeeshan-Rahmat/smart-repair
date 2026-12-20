import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, formatPKR } from "../../lib/api";
import { path } from "../../constants/path";
import type { DashboardSummary, RecentJob } from "../../types/appTypes";
import { STATUS_BADGE } from "../../constants";

const Dashboard = () => {
  document.title = "Dashboard | Smart Repair";

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentJobs, setRecentJobs] = useState<RecentJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await apiRequest<{
          summary: DashboardSummary;
          recentJobs: RecentJob[];
        }>("/api/dashboard/summary");
        setSummary(data.summary);
        setRecentJobs(data.recentJobs);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load dashboard",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-6 mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex gap-2">
          <Link
            to={path.customers}
            className="px-4 py-2 rounded-md border border-border bg-card text-sm hover:opacity-90"
          >
            Manage Customers
          </Link>
          <Link
            to={path.repairJobs}
            className="px-4 py-2 rounded-md bg-primary text-white text-sm hover:opacity-90"
          >
            + Repair Jobs
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-gray-500">Loading dashboard metrics...</div>
      ) : (
        <>
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-gray-500">Open Jobs</p>
              <p className="text-2xl font-bold mt-1">
                {summary?.openJobs ?? 0}
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-gray-500">Customers</p>
              <p className="text-2xl font-bold mt-1">
                {summary?.totalCustomers ?? 0}
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-gray-500">Collected Today</p>
              <p className="text-2xl font-bold mt-1">
                {formatPKR(summary?.revenueTodayMinor ?? 0)}
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-gray-500">Outstanding Balance</p>
              <p className="text-2xl font-bold mt-1">
                {formatPKR(summary?.totalOutstandingMinor ?? 0)}
              </p>
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">Recent Repair Jobs</h2>
            {recentJobs.length === 0 ? (
              <p className="text-sm text-gray-500">
                No repair jobs yet. Create a customer and add your first job.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="border-b border-border text-gray-500">
                    <tr>
                      <th className="py-2 pr-4">Job #</th>
                      <th className="py-2 pr-4">Customer</th>
                      <th className="py-2 pr-4">Device</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4 text-right">Total</th>
                      <th className="py-2 text-right">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentJobs.map((job) => (
                      <tr
                        key={job._id}
                        className="border-b border-border last:border-b-0"
                      >
                        <td className="py-3 pr-4 font-medium">
                          <Link
                            to={`/repair-jobs/${job._id}`}
                            className="text-blue-600 hover:underline"
                          >
                            {job.jobNumber}
                          </Link>
                        </td>
                        <td className="py-3 pr-4">
                          {job.customerId?.name || "—"}
                        </td>
                        <td className="py-3 pr-4">
                          {job.brand} {job.modelName}
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              STATUS_BADGE[job.status] ||
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {job.status}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-right">
                          {formatPKR(job.totalMinor)}
                        </td>
                        <td className="py-3 text-right">
                          {formatPKR(job.balanceMinor)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
};

export default Dashboard;
