"use client";

import React from "react";
import { useAuditStore } from "@/store/auditStore";
import {
  ShieldAlert,
  Star,
  Train,
} from "lucide-react";

export const AnalyticsCharts = () => {
  const audits = useAuditStore((state) => state.audits);
  const vendors = useAuditStore((state) => state.vendors);

  // Compute hygiene rating distribution (1 to 5)
  const hygieneCounts = [1, 2, 3, 4, 5].map((star) => {
    const count = audits.filter((a) => (a.ratings?.hygiene || 3) === star).length;
    const percentage = audits.length > 0 ? Math.round((count / audits.length) * 100) : 0;
    return { star, count, percentage };
  });

  // Compute complaints breakdown by train
  const trainBreakdown = audits.reduce((acc, audit) => {
    const train = audit.packageInfo?.trainName || "Unknown Train";
    if (!acc[train]) {
      acc[train] = { count: 0, critical: 0, name: train, number: audit.packageInfo?.trainNumber };
    }
    acc[train].count += 1;
    if (audit.severity === "Critical") acc[train].critical += 1;
    return acc;
  }, {});

  const trainList = Object.values(trainBreakdown).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Hygiene Star Distribution */}
        <div className="p-5 sm:p-6 bg-white rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Hygiene Star Rating Distribution
            </h3>
            <span className="text-xs text-slate-400">{audits.length} Audits Total</span>
          </div>

          <div className="space-y-2.5">
            {hygieneCounts.reverse().map((item) => (
              <div key={item.star} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 font-semibold text-slate-700">
                    <span>{item.star} Star</span>
                    {item.star <= 2 && (
                      <span className="text-[10px] text-red-600 bg-red-50 px-1.5 py-0.2 rounded font-bold">
                        Unacceptable
                      </span>
                    )}
                  </span>
                  <span className="text-slate-500 text-[11px]">
                    {item.count} complaints ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.star >= 4
                        ? "bg-emerald-500"
                        : item.star === 3
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            Ratings of 1 or 2 stars trigger automated inspection flags at destination railway stations.
          </p>
        </div>

        {/* Complaints by Train Service */}
        <div className="p-5 sm:p-6 bg-white rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Train className="w-4 h-4 text-orange-600" />
              Complaints by Train Route
            </h3>
            <span className="text-xs text-slate-400">Route Breakdown</span>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {trainList.map((train, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-slate-800 block">{train.name}</span>
                  <span className="text-[11px] text-slate-500">
                    Train No. <strong className="font-mono text-slate-700">{train.number}</strong>
                  </span>
                </div>

                <div className="text-right space-y-0.5">
                  <span className="text-xs font-bold text-slate-900 block">
                    {train.count} reports
                  </span>
                  {train.critical > 0 ? (
                    <span className="text-[10px] text-red-700 bg-red-100 px-1.5 py-0.5 rounded font-bold">
                      {train.critical} Critical
                    </span>
                  ) : (
                    <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-medium">
                      0 Critical
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Caterer Penalty & Trust Scores */}
      <div className="p-5 sm:p-6 bg-white rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            Catering Contractor Trust Index & Penalties
          </h3>
          <span className="text-xs text-slate-400">IRCTC Vigilance Standard</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {vendors.map((v) => (
            <div
              key={v.id}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 block">{v.id}</span>
                <h4 className="text-xs font-bold text-slate-900 mt-0.5">{v.name}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Base: {v.kitchenBaseStation}</p>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Trust Score</span>
                  <span
                    className={`font-black text-sm ${
                      v.hygieneScore >= 90
                        ? "text-emerald-600"
                        : v.hygieneScore >= 75
                        ? "text-amber-600"
                        : "text-red-600"
                    }`}
                  >
                    {v.hygieneScore} / 100
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Total Penalties</span>
                  <span className="font-bold text-xs text-slate-800 font-mono">
                    ₹{v.penaltiesTotalINR.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
