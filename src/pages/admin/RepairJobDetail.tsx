import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { path } from "../../constants/path";
import ErrorAlert from "../../components/common/ErrorAlert";
import JobInvoiceCard from "../../components/repairJobs/JobInvoiceCard";
import JobStatusSection from "../../components/repairJobs/JobStatusSection";
import JobPaymentsSection from "../../components/repairJobs/JobPaymentsSection";
import type {
  JobDetail,
  PaymentEntry,
  StatusEntry,
} from "../../types/appTypes";
import { STATUS_BADGE } from "../../constants";

const RepairJobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { shopInfo } = useAuth();

  const [job, setJob] = useState<JobDetail | null>(null);
  const [history, setHistory] = useState<StatusEntry[]>([]);
  const [payments, setPayments] = useState<PaymentEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAll = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      const [jobRes, histRes, payRes] = await Promise.all([
        apiRequest<{ repairJob: JobDetail }>(`/api/repair-jobs/${id}`),
        apiRequest<{ history: StatusEntry[] }>(
          `/api/repair-jobs/${id}/status-history`,
        ),
        apiRequest<{ payments: PaymentEntry[] }>(
          `/api/repair-jobs/${id}/payments`,
        ),
      ]);
      setJob(jobRes.repairJob);
      setHistory(histRes.history);
      setPayments(payRes.payments);
      document.title = `${jobRes.repairJob.jobNumber} | Smart Repair`;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load repair job",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (loading) {
    return (
      <main className="bg-background w-full min-h-screen p-5 mt-14">
        <p className="text-sm text-text-muted">Loading repair job...</p>
      </main>
    );
  }

  if (!job) {
    return (
      <main className="bg-background w-full min-h-screen p-5 space-y-4 mt-14">
        <ErrorAlert message={error || "Repair job not found."} />
        <Link
          to={path.repairJobs}
          className="text-primary hover:underline text-sm"
        >
          ← Back to Repair Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-5 mt-14 print:mt-0 print:bg-white print:text-black print:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            to={path.repairJobs}
            className="text-sm text-text-muted hover:text-primary"
          >
            ← Back
          </Link>
          <h1 className="text-2xl font-semibold">{job.jobNumber}</h1>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              STATUS_BADGE[job.status] || "bg-slate-500/15"
            }`}
          >
            {job.status}
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90 cursor-pointer"
        >
          Print Invoice
        </button>
      </div>

      <div className="print:hidden">
        <ErrorAlert message={error} onDismiss={() => setError("")} />
      </div>

      <JobInvoiceCard job={job} shopInfo={shopInfo} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 print:hidden">
        <JobStatusSection
          jobId={job._id}
          currentStatus={job.status}
          history={history}
          onUpdated={loadAll}
          onError={setError}
        />
        <JobPaymentsSection
          jobId={job._id}
          status={job.status}
          balanceMinor={job.balanceMinor}
          payments={payments}
          onPaymentAdded={loadAll}
          onError={setError}
        />
      </div>
    </main>
  );
};

export default RepairJobDetail;
