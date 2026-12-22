import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import type { StatusEntry } from "../../types/appTypes";
import { REPAIR_STATUSES } from "../../constants";

interface JobStatusSectionProps {
  jobId: string;
  currentStatus: string;
  history: StatusEntry[];
  onUpdated: () => Promise<void>;
  onError: (msg: string) => void;
}

const JobStatusSection = ({
  jobId,
  currentStatus,
  history,
  onUpdated,
  onError,
}: JobStatusSectionProps) => {
  const [status, setStatus] = useState(currentStatus);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStatus(currentStatus);
  }, [currentStatus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    onError("");
    try {
      await apiRequest(`/api/repair-jobs/${jobId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, note }),
      });
      setNote("");
      await onUpdated();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-card border border-border rounded-lg p-4 space-y-3">
      <h3 className="text-base font-semibold">Update Status</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
        >
          {REPAIR_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Optional note (e.g. Screen replaced, testing)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-md bg-primary text-white py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
        >
          {saving ? "Updating..." : "Save Status"}
        </button>
      </form>

      <div className="border-t border-border pt-3 space-y-2">
        <h4 className="text-sm font-semibold text-text-muted">
          Status History
        </h4>
        <ul className="space-y-2 text-xs">
          {history.map((h) => (
            <li
              key={h._id}
              className="flex justify-between gap-2 border-b border-border pb-1.5 last:border-b-0"
            >
              <div>
                <span className="font-medium">
                  {h.fromStatus
                    ? `${h.fromStatus} → ${h.toStatus}`
                    : h.toStatus}
                </span>
                {h.note && <p className="text-text-muted">{h.note}</p>}
              </div>
              <span className="text-text-muted whitespace-nowrap">
                {new Date(h.createdAt).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default JobStatusSection;
