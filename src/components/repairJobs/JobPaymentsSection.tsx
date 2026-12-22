import { useState } from "react";
import { apiRequest, formatPKR } from "../../lib/api";
import type { PaymentEntry } from "../../types/appTypes";
import { PAYMENT_METHODS } from "../../constants";

interface JobPaymentsSectionProps {
  jobId: string;
  status: string;
  balanceMinor: number;
  payments: PaymentEntry[];
  onPaymentAdded: () => Promise<void>;
  onError: (msg: string) => void;
}

const JobPaymentsSection = ({
  jobId,
  status,
  balanceMinor,
  payments,
  onPaymentAdded,
  onError,
}: JobPaymentsSectionProps) => {
  const [amountPKR, setAmountPKR] = useState("");
  const [method, setMethod] = useState<string>("Cash");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountMinor = Math.round(Number(amountPKR) * 100);
    if (!Number.isFinite(amountMinor) || amountMinor <= 0) {
      onError("Enter a valid payment amount greater than 0.");
      return;
    }
    setSaving(true);
    onError("");
    try {
      await apiRequest(`/api/repair-jobs/${jobId}/payments`, {
        method: "POST",
        body: JSON.stringify({ amountMinor, method, note }),
      });
      setAmountPKR("");
      setNote("");
      await onPaymentAdded();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to record payment");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-card border border-border rounded-lg p-4 space-y-3">
      <h3 className="text-base font-semibold">Payments</h3>

      {balanceMinor > 0 && status !== "Cancelled" ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min="1"
              step="1"
              required
              placeholder={`Amount PKR (max ${balanceMinor / 100})`}
              value={amountPKR}
              onChange={(e) => setAmountPKR(e.target.value)}
              className="rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
            />
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            placeholder="Note (optional, e.g. Final payment)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-md bg-primary text-white py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {saving ? "Recording..." : "Record Payment"}
          </button>
        </form>
      ) : (
        <p className="text-sm text-success font-medium">
          {status === "Cancelled" ? "Job cancelled." : "Fully paid."}
        </p>
      )}

      <div className="border-t border-border pt-3 space-y-2">
        <h4 className="text-sm font-semibold text-text-muted">
          Payment Ledger ({payments.length})
        </h4>
        {payments.length === 0 ? (
          <p className="text-xs text-text-muted">No payments recorded yet.</p>
        ) : (
          <ul className="space-y-2 text-xs">
            {payments.map((p) => (
              <li
                key={p._id}
                className="flex justify-between gap-2 border-b border-border pb-1.5 last:border-b-0"
              >
                <div>
                  <span className="font-semibold">
                    {formatPKR(p.amountMinor)}
                  </span>
                  <span className="text-text-muted ml-1.5">({p.method})</span>
                  {p.note && <p className="text-text-muted">{p.note}</p>}
                </div>
                <span className="text-text-muted whitespace-nowrap">
                  {new Date(p.receivedAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default JobPaymentsSection;
