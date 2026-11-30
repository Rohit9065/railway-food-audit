import React from "react";
import { VendorDirectoryTable } from "@/components/react-frontend/admin/VendorDirectoryTable";
import { Building2, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Catering Contractor Vigilance Registry - RailAahar",
  description: "FSSAI licenses, active train kitchen operations, penalties, and blacklist watchlist.",
};

export default function VendorsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-1">
          <Building2 className="w-4 h-4 text-blue-600" />
          <span>Vendor Vigilance Directorate</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Authorized Pantry Caterers & Compliance Ledger
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          FSSAI licensing verification, cumulative penalty deduction ledger, and contractor sanction statuses.
        </p>
      </div>

      <VendorDirectoryTable />
    </div>
  );
}
