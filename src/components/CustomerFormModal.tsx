import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import type { Customer, CustomerFormModalProps } from "../types/appTypes";

const emptyForm = { name: "", phone: "", email: "", address: "", notes: "" };

const CustomerFormModal = ({
  isOpen,
  customer = null,
  onClose,
  onSaved,
}: CustomerFormModalProps) => {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    if (customer) {
      setForm({
        name: customer.name,
        phone: customer.phone,
        email: customer.email || "",
        address: customer.address || "",
        notes: customer.notes || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [isOpen, customer]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = customer
        ? await apiRequest<{ customer: Customer }>(
            `/api/customers/${customer._id}`,
            {
              method: "PATCH",
              body: JSON.stringify(form),
            },
          )
        : await apiRequest<{ customer: Customer }>("/api/customers", {
            method: "POST",
            body: JSON.stringify(form),
          });

      onSaved(data.customer);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save customer");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-card border border-border p-5 space-y-4 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-lg font-semibold">
            {customer ? "Edit Customer" : "Add New Customer"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl leading-none cursor-pointer"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Name *</label>
            <input
              type="text"
              required
              autoFocus
              placeholder="e.g. Ali Khan"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md border border-border px-3 py-2 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Phone *</label>
            <input
              type="tel"
              required
              placeholder="e.g. 03121112233"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-md border border-border px-3 py-2 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Email (optional)</label>
            <input
              type="email"
              placeholder="e.g. ali@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md border border-border px-3 py-2 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Address (optional)</label>
            <input
              type="text"
              placeholder="e.g. Kohat Road"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-md border border-border px-3 py-2 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Notes (optional)</label>
            <textarea
              rows={2}
              placeholder="Any notes..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-md border border-border px-3 py-2 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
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
              {saving
                ? "Saving..."
                : customer
                  ? "Update Customer"
                  : "Add Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerFormModal;
