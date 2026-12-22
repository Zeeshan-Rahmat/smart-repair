import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import CustomerFormModal from "../CustomerFormModal";
import ErrorAlert from "../common/ErrorAlert";
import type { Customer } from "../../types/appTypes";

interface CreateRepairJobModalProps {
  isOpen: boolean;
  customers: Customer[];
  onCustomerCreated: (customer: Customer) => void;
  onClose: () => void;
  onCreated: () => Promise<void>;
}

const emptyForm = {
  customerId: "",
  deviceCategory: "Phone",
  brand: "",
  modelName: "",
  imei: "",
  reportedProblem: "",
  estimatedCostPKR: "",
  discountPKR: "0",
  notes: "",
};

const CreateRepairJobModal = ({
  isOpen,
  customers,
  onCustomerCreated,
  onClose,
  onCreated,
}: CreateRepairJobModalProps) => {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setForm({ ...emptyForm, customerId: customers[0]?._id || "" });
  }, [isOpen, customers]);

  useEffect(() => {
    if (!isOpen || isCustomerModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isCustomerModalOpen, onClose]);

  if (!isOpen) return null;

  const handleCustomerSaved = (newCustomer: Customer) => {
    onCustomerCreated(newCustomer);
    setForm((prev) => ({ ...prev, customerId: newCustomer._id }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.customerId) {
      setError("Please select or add a customer first.");
      return;
    }

    setSaving(true);
    try {
      const estimatedCostMinor = Math.max(
        0,
        Math.round(Number(form.estimatedCostPKR || 0) * 100),
      );
      const discountMinor = Math.max(
        0,
        Math.round(Number(form.discountPKR || 0) * 100),
      );

      await apiRequest("/api/repair-jobs", {
        method: "POST",
        body: JSON.stringify({
          customerId: form.customerId,
          deviceCategory: form.deviceCategory,
          brand: form.brand,
          modelName: form.modelName,
          imei: form.imei,
          reportedProblem: form.reportedProblem,
          estimatedCostMinor,
          discountMinor,
          notes: form.notes,
        }),
      });

      onClose();
      await onCreated();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create repair job",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg bg-card border border-border p-5 space-y-4 shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-lg font-semibold">New Repair Job</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-text-muted hover:text-text-primary text-xl leading-none cursor-pointer"
            >
              ×
            </button>
          </div>

          <ErrorAlert message={error} onDismiss={() => setError("")} />

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-medium">Customer *</label>
                <button
                  type="button"
                  onClick={() => setIsCustomerModalOpen(true)}
                  className="text-xs text-primary font-medium hover:underline cursor-pointer"
                >
                  + New Customer
                </button>
              </div>
              <select
                required
                value={form.customerId}
                onChange={(e) =>
                  setForm({ ...form, customerId: e.target.value })
                }
                className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
              >
                <option value="">Select customer...</option>
                {customers.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} — {c.phone}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">Category *</label>
                <select
                  value={form.deviceCategory}
                  onChange={(e) =>
                    setForm({ ...form, deviceCategory: e.target.value })
                  }
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                >
                  <option value="Phone">Phone</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Tablet">Tablet</option>
                  <option value="Smartwatch">Smartwatch</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">Brand</label>
                <input
                  type="text"
                  placeholder="e.g. Samsung"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">Model *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Galaxy A54"
                  value={form.modelName}
                  onChange={(e) =>
                    setForm({ ...form, modelName: e.target.value })
                  }
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">
                  IMEI / Serial (optional)
                </label>
                <input
                  type="text"
                  placeholder="Optional"
                  value={form.imei}
                  onChange={(e) => setForm({ ...form, imei: e.target.value })}
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Reported Problem *</label>
              <textarea
                rows={2}
                required
                placeholder="e.g. Cracked screen, battery drains fast..."
                value={form.reportedProblem}
                onChange={(e) =>
                  setForm({ ...form, reportedProblem: e.target.value })
                }
                className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">
                  Estimated Cost (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="e.g. 12000"
                  value={form.estimatedCostPKR}
                  onChange={(e) =>
                    setForm({ ...form, estimatedCostPKR: e.target.value })
                  }
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Discount (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={form.discountPKR}
                  onChange={(e) =>
                    setForm({ ...form, discountPKR: e.target.value })
                  }
                  className="w-full rounded-md border border-border px-3 py-2 bg-input text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-border px-4 py-2 text-sm hover:opacity-90 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {saving ? "Creating..." : "Create Job"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <CustomerFormModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onSaved={handleCustomerSaved}
      />
    </>
  );
};

export default CreateRepairJobModal;
