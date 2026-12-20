import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import CustomerFormModal from "../../components/CustomerFormModal";
import type { Customer } from "../../types/appTypes";

const Customers = () => {
  document.title = "Customers | Smart Repair";

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const fetchCustomers = useCallback(async (query = "") => {
    setLoading(true);
    setError("");
    try {
      const qs = query.trim()
        ? `?search=${encodeURIComponent(query.trim())}`
        : "";
      const data = await apiRequest<{ count: number; customers: Customer[] }>(
        `/api/customers${qs}`,
      );
      setCustomers(data.customers);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load customers");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const openAddModal = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete customer "${name}"?`)) return;
    setError("");
    try {
      await apiRequest(`/api/customers/${id}`, { method: "DELETE" });
      await fetchCustomers(search);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete customer",
      );
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCustomers(search);
  };

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-5 mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Customers</h1>
        <button
          onClick={openAddModal}
          className="rounded-md bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90 cursor-pointer"
        >
          + Add Customer
        </button>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="bg-card border border-border rounded-lg p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">
            Customer List ({customers.length})
          </h2>
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Search name, phone, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-md border border-border px-3 py-1.5 bg-background text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="rounded-md bg-primary text-white px-3 py-1.5 text-sm hover:opacity-90 cursor-pointer"
            >
              Search
            </button>
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  fetchCustomers("");
                }}
                className="rounded-md border border-border px-3 py-1.5 text-sm cursor-pointer"
              >
                Clear
              </button>
            )}
          </form>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">Loading customers...</p>
        ) : customers.length === 0 ? (
          <p className="text-sm text-gray-500">
            No customers found. Click <strong>+ Add Customer</strong> to add
            one.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-border text-gray-500">
                <tr>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Address</th>
                  <th className="py-2 pr-4">Notes</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr
                    key={c._id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="py-3 pr-4 font-medium">{c.name}</td>
                    <td className="py-3 pr-4">{c.phone}</td>
                    <td className="py-3 pr-4">{c.address || "—"}</td>
                    <td className="py-3 pr-4 text-gray-600">
                      {c.notes || "—"}
                    </td>
                    <td className="py-3 text-right space-x-3 whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(c)}
                        className="text-blue-600 hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(c._id, c.name)}
                        className="text-red-600 hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <CustomerFormModal
        isOpen={isModalOpen}
        customer={editingCustomer}
        onClose={() => setIsModalOpen(false)}
        onSaved={() => fetchCustomers(search)}
      />
    </main>
  );
};

export default Customers;
