"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAuditStore } from "@/store/auditStore";
import { TicketReceiptCard } from "@/components/react-frontend/passenger/TicketReceiptCard";
import {
  Search,
  Ticket,
  AlertCircle,
  Train,
  CheckCircle2,
} from "lucide-react";

function TrackTicketContent() {
  const searchParams = useSearchParams();
  const audits = useAuditStore((state) => state.audits);
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Check URL query param e.g. ?q=2458913072
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
      executeSearch(q);
    }
  }, [searchParams, audits]);

  const executeSearch = (searchVal) => {
    setHasSearched(true);
    const cleanQuery = searchVal.trim().toLowerCase();

    if (!cleanQuery) {
      setSearchResult(null);
      return;
    }

    const found = audits.find(
      (a) =>
        a.id.toLowerCase() === cleanQuery ||
        a.packageInfo?.pnrExample?.toLowerCase() === cleanQuery ||
        a.packageInfo?.trainNumber?.includes(cleanQuery)
    );

    setSearchResult(found || null);
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    executeSearch(query);
  };

  const handleQuickLookup = (ticketId) => {
    setQuery(ticketId);
    executeSearch(ticketId);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#0f284e] border border-blue-200 rounded-full text-xs font-bold">
          <Ticket className="w-3.5 h-3.5 text-blue-700" /> Real-time Grievance Tracking
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          Track Food Quality Audit Ticket
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Enter your 10-digit Indian Railways PNR number or Complaint Ticket ID to check live pantry inspection progress.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Ticket ID (e.g. RAIL-AUD-2026-101) or 10-digit PNR..."
              className="w-full pl-11 pr-4 py-3 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 font-mono font-medium"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-[#0f284e] hover:bg-[#133363] text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition active:scale-95 flex items-center justify-center gap-2 shrink-0"
          >
            <Search className="w-4 h-4" /> Track Status
          </button>
        </form>

        {/* Quick Sample Buttons */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium text-[11px]">Quick Samples:</span>
          <button
            onClick={() => handleQuickLookup("RAIL-AUD-2026-101")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg border border-slate-200 font-mono text-[11px] transition font-bold"
          >
            RAIL-AUD-2026-101 (Plastic Shard)
          </button>
          <button
            onClick={() => handleQuickLookup("RAIL-AUD-2026-103")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg border border-slate-200 font-mono text-[11px] transition font-bold"
          >
            RAIL-AUD-2026-103 (Foul Odor)
          </button>
          <button
            onClick={() => handleQuickLookup("2458913072")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg border border-slate-200 font-mono text-[11px] transition font-bold"
          >
            PNR: 2458913072
          </button>
        </div>
      </div>

      {/* Result Display */}
      {hasSearched && (
        <div className="space-y-4 animate-fadeIn">
          {searchResult ? (
            <TicketReceiptCard audit={searchResult} />
          ) : (
            <div className="p-10 bg-white rounded-2xl border border-slate-200 text-center space-y-3">
              <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Railway Audit Record Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No complaint ticket matches "{query}". Please verify your 10-digit PNR or ticket code and try again.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackTicketPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading tracker...</div>}>
      <TrackTicketContent />
    </Suspense>
  );
}
