import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import ErrorAlert from "../../components/common/ErrorAlert";
import RepairJobsTable from "../../components/repairJobs/RepairJobsTable";
import CreateRepairJobModal from "../../components/repairJobs/CreateRepairJobModal";
import { REPAIR_STATUSES } from "../../constants/index";
import type { Customer, RepairJobListItem } from "../../types/appTypes";

const FILTER_TABS = ["All", ...REPAIR_STATUSES] as const;

const RepairJobs = () => {
  document.title = "Repair Jobs | Smart Repair";

  const [jobs, setJobs] = useState<RepairJobListItem[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const fetchJobs = useCallback(
    async (status = statusFilter, query = search) => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (status && status !== "All") params.set("status", status);
        if (query.trim()) params.set("search", query.trim());
        const qs = params.toString() ? `?${params.toString()}` : "";

        const data = await apiRequest<{ repairJobs: RepairJobListItem[] }>(
          `/api/repair-jobs${qs}`,
        );
        setJobs(data.repairJobs);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load repair jobs",
        );
      } finally {
        setLoading(false);
      }
    },
    [statusFilter, search],
  );

  useEffect(() => {
    fetchJobs(statusFilter, search);
  }, [statusFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    apiRequest<{ customers: Customer[] }>("/api/customers")
      .then((data) => setCustomers(data.customers))
      .catch(() => {});
  }, []);

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-5 mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Repair Jobs</h1>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="rounded-md bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90 cursor-pointer"
        >
          + New Repair Job
        </button>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError("")} />

      <section className="bg-card border border-border rounded-lg p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {FILTER_TABS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  statusFilter === s
                    ? "bg-primary text-white"
                    : "bg-background border border-border hover:border-primary"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchJobs(statusFilter, search);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Search job #, model, IMEI..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-md border border-border px-3 py-1.5 bg-input text-sm focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-md bg-primary text-white px-3 py-1.5 text-sm hover:opacity-90 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        <RepairJobsTable jobs={jobs} loading={loading} />
      </section>

      <CreateRepairJobModal
        isOpen={isCreateOpen}
        customers={customers}
        onCustomerCreated={(c) => setCustomers((prev) => [c, ...prev])}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => fetchJobs(statusFilter, search)}
      />
    </main>
  );
};

export default RepairJobs;
