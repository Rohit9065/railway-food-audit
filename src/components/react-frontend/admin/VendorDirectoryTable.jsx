"use client";

import React from "react";
import { useAuditStore } from "@/store/auditStore";
import { Badge } from "../common/Badge";
import {
  Building2,
} from "lucide-react";

export const VendorDirectoryTable = () => {
  const vendors = useAuditStore((state) => state.vendors);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-orange-600" />
            Authorized Catering Contractors & FSSAI Registry
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Compliance monitoring, active train licenses, and blacklisting status
          </p>
        </div>

        <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 self-start sm:self-auto">
          {vendors.length} Contractors Listed
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4">Contractor / Hub</th>
              <th className="py-3 px-4">FSSAI License</th>
              <th className="py-3 px-4">Active Trains</th>
              <th className="py-3 px-4">Trust Score</th>
              <th className="py-3 px-4">Violations</th>
              <th className="py-3 px-4">Total Penalties (INR)</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-slate-50/70 transition">
                <td className="py-3.5 px-4">
                  <div className="font-bold text-slate-900">{vendor.name}</div>
                  <div className="text-[11px] text-slate-500">{vendor.kitchenBaseStation}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{vendor.contactEmail}</div>
                </td>
                <td className="py-3.5 px-4 font-mono text-slate-700 font-medium">
                  {vendor.fssaiLicense}
                </td>
                <td className="py-3.5 px-4">
                  <div className="space-y-1">
                    {vendor.activeTrains.map((train, i) => (
                      <span
                        key={i}
                        className="inline-block mr-1 text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded border border-slate-200"
                      >
                        {train}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`font-black text-sm ${
                      vendor.hygieneScore >= 90
                        ? "text-emerald-600"
                        : vendor.hygieneScore >= 75
                        ? "text-amber-600"
                        : "text-red-600"
                    }`}
                  >
                    {vendor.hygieneScore} / 100
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  {vendor.violationsCount > 5 ? (
                    <span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                      {vendor.violationsCount} notices
                    </span>
                  ) : (
                    <span className="text-slate-600 font-medium">{vendor.violationsCount} notices</span>
                  )}
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                  ₹{vendor.penaltiesTotalINR.toLocaleString()}
                </td>
                <td className="py-3.5 px-4">
                  <Badge variant={vendor.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
