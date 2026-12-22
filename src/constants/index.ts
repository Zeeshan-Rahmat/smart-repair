// export const STATUS_BADGE: Record<string, string> = {
//   Submitted: "bg-gray-100 text-gray-800",
//   "In Process": "bg-blue-100 text-blue-800",
//   Ready: "bg-green-100 text-green-800",
//   Returned: "bg-amber-100 text-amber-800",
//   Completed: "bg-emerald-100 text-emerald-800",
//   Cancelled: "bg-red-100 text-red-800",
// };

export const STATUSES = [
  "All",
  "Submitted",
  "In Process",
  "Ready",
  "Returned",
  "Completed",
  "Cancelled",
] as const;

export const REPAIR_STATUSES = [
  "Submitted",
  "In Process",
  "Ready",
  "Returned",
  "Completed",
  "Cancelled",
] as const;

export const PAYMENT_METHODS = [
  "Cash",
  "Bank Transfer",
  "Card",
  "Other",
] as const;

export const STATUS_BADGE: Record<string, string> = {
  Submitted: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
  "In Process": "bg-info/15 text-info",
  Ready: "bg-success/15 text-success",
  Returned: "bg-warning/15 text-warning",
  Completed: "bg-success/20 text-success",
  Cancelled: "bg-danger-soft text-danger",
};
