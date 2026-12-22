import { formatPKR } from "../../lib/api";
import type { JobDetail, ShopInfo } from "../../types/appTypes";

interface JobInvoiceCardProps {
  job: JobDetail;
  shopInfo: ShopInfo | null;
}

const JobInvoiceCard = ({ job, shopInfo }: JobInvoiceCardProps) => {
  return (
    <section className="bg-card border border-border rounded-lg p-6 space-y-5 print:border-0 print:shadow-none print:bg-white print:text-black">
      <div className="flex flex-wrap justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-bold">
            {shopInfo?.shopName || "Smart Repair"}
          </h2>
          {shopInfo?.shopAddress && (
            <p className="text-sm text-text-muted print:text-gray-600">
              {shopInfo.shopAddress}
            </p>
          )}
          {shopInfo?.phone && (
            <p className="text-sm text-text-muted print:text-gray-600">
              {shopInfo.phone}
            </p>
          )}
        </div>
        <div className="text-left sm:text-right text-sm">
          <p className="font-bold text-base">INVOICE / RECEIPT</p>
          <p className="font-medium">{job.jobNumber}</p>
          <p className="text-text-muted print:text-gray-600">
            Date: {new Date(job.receivedAt).toLocaleDateString()}
          </p>
          <p className="text-text-muted print:text-gray-600">
            Status:{" "}
            <span className="font-medium text-text-primary print:text-black">
              {job.status}
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-text-muted print:text-gray-500 font-semibold">
            Customer
          </p>
          <p className="font-semibold">{job.customerId?.name || "—"}</p>
          <p>{job.customerId?.phone || "—"}</p>
          {job.customerId?.address && <p>{job.customerId.address}</p>}
        </div>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-text-muted print:text-gray-500 font-semibold">
            Device Details
          </p>
          <p className="font-semibold">
            {job.brand} {job.modelName} ({job.deviceCategory})
          </p>
          {job.imei && <p>IMEI/Serial: {job.imei}</p>}
          <p>Issue: {job.reportedProblem}</p>
        </div>
      </div>

      <div className="border-t border-border pt-4 flex flex-col items-end text-sm space-y-1.5">
        <div className="flex justify-between w-full max-w-xs">
          <span className="text-text-muted print:text-gray-600">Subtotal</span>
          <span>{formatPKR(job.finalCostMinor || job.estimatedCostMinor)}</span>
        </div>
        {job.discountMinor > 0 && (
          <div className="flex justify-between w-full max-w-xs">
            <span className="text-text-muted print:text-gray-600">
              Discount
            </span>
            <span>- {formatPKR(job.discountMinor)}</span>
          </div>
        )}
        <div className="flex justify-between w-full max-w-xs font-bold border-t border-border pt-1.5 text-base">
          <span>Total</span>
          <span>{formatPKR(job.totalMinor)}</span>
        </div>
        <div className="flex justify-between w-full max-w-xs text-success print:text-black">
          <span>Paid</span>
          <span>{formatPKR(job.paidMinor)}</span>
        </div>
        <div className="flex justify-between w-full max-w-xs font-bold">
          <span>Balance Due</span>
          <span
            className={
              job.balanceMinor > 0
                ? "text-danger print:text-black"
                : "text-success print:text-black"
            }
          >
            {formatPKR(job.balanceMinor)}
          </span>
        </div>
      </div>
    </section>
  );
};

export default JobInvoiceCard;
