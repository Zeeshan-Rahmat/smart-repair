import { Link } from "react-router-dom";
import { formatPKR } from "../../lib/api";
import type { RepairJobListItem } from "../../types/appTypes";
import { STATUS_BADGE } from "../../constants";
import OpenButton from "../common/OpenButton";

interface RepairJobsTableProps {
  jobs: RepairJobListItem[];
  loading: boolean;
}

const RepairJobsTable = ({ jobs, loading }: RepairJobsTableProps) => {
  if (loading) {
    return <p className="text-sm text-text-muted">Loading repair jobs...</p>;
  }

  if (jobs.length === 0) {
    return (
      <p className="text-sm text-text-muted">
        No repair jobs found. Click <strong>+ New Repair Job</strong> to create
        one.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="border-b border-border text-text-muted">
          <tr>
            <th className="py-2 pr-4">Job #</th>
            <th className="py-2 pr-4">Customer</th>
            <th className="py-2 pr-4">Device</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2 pr-4 text-right">Total</th>
            <th className="py-2 pr-4 text-right">Balance</th>
            <th className="py-2 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr
              key={job._id}
              className="border-b border-border last:border-b-0"
            >
              <td className="py-3 pr-4 font-medium whitespace-nowrap">
                <Link
                  to={`/repair-jobs/${job._id}`}
                  className="text-primary hover:underline"
                >
                  {job.jobNumber}
                </Link>
              </td>
              <td className="py-3 pr-4">
                <p className="font-medium">{job.customerId?.name || "—"}</p>
                <p className="text-xs text-text-muted">
                  {job.customerId?.phone}
                </p>
              </td>
              <td className="py-3 pr-4">
                <p>
                  {job.brand} {job.modelName}
                </p>
                <p className="text-xs text-text-muted truncate max-w-[200px]">
                  {job.reportedProblem}
                </p>
              </td>
              <td className="py-3 pr-4">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                    STATUS_BADGE[job.status] || "bg-slate-500/15"
                  }`}
                >
                  {job.status}
                </span>
              </td>
              <td className="py-3 pr-4 text-right whitespace-nowrap">
                {formatPKR(job.totalMinor)}
              </td>
              <td className="py-3 pr-4 text-right whitespace-nowrap font-medium">
                {formatPKR(job.balanceMinor)}
              </td>
              <td className="py-3 text-right whitespace-nowrap">
                <OpenButton to={`/repair-jobs/${job._id}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RepairJobsTable;
