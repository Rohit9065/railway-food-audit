"use client";

import React from "react";
import { useAuditStore } from "@/store/auditStore";
import { useAuditFilter } from "@/hooks/useAuditFilter";
import { AuditReviewCard } from "./AuditReviewCard";
import { AsyncStateWrapper } from "../common/AsyncStateWrapper";
import { calculateAuditKPIs } from "@/lib/utils/immutabilityHelpers";
import {
  Download,
  Flame,
  Gavel,
  RefreshCw,
  Search,
  ShieldAlert,
  Star,
  Train,
  FileSpreadsheet,
} from "lucide-react";

export const InspectorFeedClient = () => {
  const audits = useAuditStore((state) => state.audits);
  const resetToSampleData = useAuditStore((state) => state.resetToSampleData);

  const {
    searchTerm,
    setSearchTerm,
    selectedSeverity,
    setSelectedSeverity,
    selectedStatus,
    setSelectedStatus,
    sortBy,
    setSortBy,
    filteredAudits,
    resetFilters,
    totalCount,
    filteredCount,
  } = useAuditFilter(audits);

  const kpis = calculateAuditKPIs(audits);

  // Real CSV Export Function for Railway Quality Records
  const handleExportCSV = () => {
    if (!audits || audits.length === 0) return;

    const headers = [
      "Ticket ID",
      "Created At",
      "Train Number",
      "Train Name",
      "PNR",
      "Coach",
      "Seat",
      "Passenger Name",
      "Passenger Phone",
      "Caterer Name",
      "FSSAI License",
      "Packaging Batch",
      "Hygiene Rating",
      "Taste Rating",
      "Packaging Rating",
      "Temperature",
      "Foreign Object Flag",
      "Severity",
      "Status",
      "Penalty INR",
      "Official Notes",
    ];

    const rows = audits.map((a) => [
      `"${a.id}"`,
      `"${a.createdAt}"`,
      `"${a.packageInfo?.trainNumber}"`,
      `"${a.packageInfo?.trainName}"`,
      `"${a.packageInfo?.pnrExample}"`,
      `"${a.packageInfo?.coach}"`,
      `"${a.packageInfo?.seat}"`,
      `"${a.passengerName}"`,
      `"${a.passengerPhone}"`,
      `"${a.packageInfo?.vendorName}"`,
      `"${a.packageInfo?.fssaiLicense}"`,
      `"${a.packageInfo?.batchNumber}"`,
      a.ratings?.hygiene || 0,
      a.ratings?.taste || 0,
      a.ratings?.packaging || 0,
      `"${a.ratings?.temperature || ''}"`,
      a.hygieneIssues?.foreignObject ? "YES" : "NO",
      `"${a.severity}"`,
      `"${a.status}"`,
      a.penaltyAmount || 0,
      `"${(a.officialResolutionNotes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IRCTC_Food_Quality_Audit_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Audits */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Total Complaints
            </span>
            <span className="text-2xl font-black text-slate-900 mt-0.5 block">{kpis.total}</span>
            <span className="text-[10px] text-slate-400">All passenger audits</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0f284e] flex items-center justify-center">
            <Train className="w-5 h-5" />
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="p-4 bg-white rounded-2xl border border-red-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider block">
              Critical Alerts
            </span>
            <span className="text-2xl font-black text-red-700 mt-0.5 block">
              {kpis.criticalCount}
            </span>
            <span className="text-[10px] text-red-500">Foreign object / high risk</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        {/* Penalties Levied */}
        <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
              Penalties Levied
            </span>
            <span className="text-xl sm:text-2xl font-black text-amber-800 mt-0.5 block">
              ₹{kpis.totalPenaltiesINR.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-400">Contractor fines</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Gavel className="w-5 h-5" />
          </div>
        </div>

        {/* Average Hygiene Score */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Avg Hygiene Score
            </span>
            <span className="text-2xl font-black text-slate-900 mt-0.5 block flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400 inline" />
              {kpis.avgHygieneScore} / 5
            </span>
            <span className="text-[10px] text-slate-400">Fleet sensory score</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
            <Star className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar with CSV Export */}
      <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Train No., PNR, Passenger, Ticket ID, or Caterer..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 shrink-0">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white font-medium"
            >
              <option value="newest">Newest First</option>
              <option value="severity">Highest Severity First</option>
              <option value="hygiene-asc">Lowest Hygiene First</option>
            </select>

            {/* Export CSV Button */}
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 bg-[#0f284e] hover:bg-[#133363] text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
              title="Export Complaints to CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={resetToSampleData}
              className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
              title="Reset records to default sample"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Severity Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-500 uppercase mr-1">
            Severity:
          </span>
          {["ALL", "Critical", "High", "Medium", "Low"].map((sev) => (
            <button
              key={sev}
              onClick={() => setSelectedSeverity(sev)}
              className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
                selectedSeverity === sev
                  ? "bg-[#0f284e] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {sev === "Critical" && <Flame className="w-3 h-3 inline mr-1 text-red-400" />}
              {sev}
            </button>
          ))}

          <span className="text-[11px] font-bold text-slate-500 uppercase ml-2 sm:ml-4 mr-1">
            Status:
          </span>
          {[
            "ALL",
            "Reported",
            "Under Review",
            "Lab Sample Dispatched",
            "Vendor Show-Caused",
            "Penalty Imposed",
            "Resolved",
          ].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-2 py-0.5 text-[11px] rounded-lg font-medium transition ${
                selectedStatus === st
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}

          {(searchTerm || selectedSeverity !== "ALL" || selectedStatus !== "ALL") && (
            <button
              onClick={resetFilters}
              className="text-xs text-blue-600 hover:underline font-bold ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>
            Displaying <strong className="text-slate-900">{filteredCount}</strong> of{" "}
            <strong className="text-slate-900">{totalCount}</strong> inspection records
          </span>
        </div>

        <AsyncStateWrapper
          isLoading={false}
          isError={false}
          isEmpty={filteredAudits.length === 0}
          emptyTitle="No Complaints Matching Criteria"
          emptyDescription="Try clearing your search query or adjusting the filters above."
        >
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {filteredAudits.map((audit) => (
              <AuditReviewCard key={audit.id} audit={audit} />
            ))}
          </div>
        </AsyncStateWrapper>
      </div>
    </div>
  );
};
