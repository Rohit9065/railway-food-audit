"use client";

import React, { useState } from "react";
import { Badge } from "../common/Badge";
import {
  Copy,
  Printer,
  QrCode,
  Train,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileText,
  Download,
  AlertTriangle,
} from "lucide-react";

export const TicketReceiptCard = ({ audit }) => {
  const [copied, setCopied] = useState(false);

  if (!audit) return null;

  const handleCopyTicket = () => {
    navigator.clipboard.writeText(audit.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Status timeline stages
  const statusStages = [
    { title: "Reported", desc: "Logged via passenger portal" },
    { title: "Under Review", desc: "Assigned to Sector Inspector" },
    { title: "Lab Sample Dispatched", desc: "Retention batch analyzed" },
    { title: "Vendor Show-Caused", desc: "Contractor served notice" },
    { title: "Penalty Imposed", desc: "Financial fine deducted" },
    { title: "Resolved", desc: "Corrective audit complete" },
  ];

  const currentStageIdx = statusStages.findIndex((s) => s.title === audit.status);

  return (
    <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-xl overflow-hidden print:shadow-none print:border-none relative">
      {/* Official Government / IRCTC Watermark in Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none select-none">
        <span className="text-8xl font-black rotate-[-25deg] text-slate-900 tracking-widest">
          INDIAN RAILWAYS
        </span>
      </div>

      {/* Top Header Strip with Ashoka / Tricolor */}
      <div className="h-1.5 w-full flex">
        <div className="h-full flex-1 bg-[#FF9933]" />
        <div className="h-full flex-1 bg-white" />
        <div className="h-full flex-1 bg-[#138808]" />
      </div>

      {/* Official Ticket Header */}
      <div className="p-5 sm:p-6 bg-[#0f284e] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-400/40">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold">
            <Train className="w-4 h-4 text-amber-400" />
            <span>INDIAN RAILWAYS CATERING & TOURISM CORPORATION (IRCTC)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black flex items-center gap-2">
            <span>Grievance Ticket:</span>
            <span className="font-mono text-amber-300 bg-black/40 px-2 py-0.5 rounded-lg border border-amber-400/30">
              {audit.id}
            </span>
          </h3>
          <p className="text-xs text-slate-300">
            Registered: {new Date(audit.createdAt).toLocaleString("en-IN")} | PNR:{" "}
            <strong className="text-white font-mono">{audit.packageInfo?.pnrExample}</strong>
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2">
          <div className="flex items-center gap-1.5">
            <Badge variant={audit.severity} />
            <Badge variant={audit.status} />
          </div>
          <span className="text-[10px] text-amber-200 font-mono">
            REF: IRCTC/QC/{audit.packageInfo?.trainNumber}/2026
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Journey Coordinates & Digital Barcode Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs">
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">Train Service:</span>
              <span className="font-bold text-slate-900">{audit.packageInfo?.trainName}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">Coach & Berth:</span>
              <span className="font-bold text-slate-900">
                Coach {audit.packageInfo?.coach} • Berth {audit.packageInfo?.seat}
              </span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">Passenger Name:</span>
              <span className="font-bold text-slate-900">{audit.passengerName}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">Pantry Contractor:</span>
              <span className="font-bold text-slate-900">{audit.packageInfo?.vendorName}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">Packaging Batch:</span>
              <span className="font-mono font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                {audit.packageInfo?.batchNumber}
              </span>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block font-medium">FSSAI License No:</span>
              <span className="font-mono font-bold text-slate-900">
                {audit.packageInfo?.fssaiLicense}
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 pl-0 md:pl-4 text-center">
            <div className="w-22 h-22 bg-white p-2 rounded-xl border border-slate-300 shadow-sm flex items-center justify-center">
              <QrCode className="w-18 h-18 text-slate-900" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1.5 font-bold">
              IRCTC DIGITAL PASSENGER SEAL
            </span>
          </div>
        </div>

        {/* Live Complaint Resolution Timeline */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600" /> Redressal Progression Lifecycle
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-[10px]">
            {statusStages.map((stage, idx) => {
              const isPastOrCurrent = currentStageIdx >= idx;
              const isCurrent = currentStageIdx === idx;
              return (
                <div
                  key={stage.title}
                  className={`p-2 rounded-xl border transition ${
                    isCurrent
                      ? "bg-blue-50 border-blue-500 text-blue-900 font-bold ring-1 ring-blue-500 shadow-xs"
                      : isPastOrCurrent
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold"
                      : "bg-slate-50 border-slate-200 text-slate-400"
                  }`}
                >
                  <div className="flex items-center justify-center mb-1">
                    {isPastOrCurrent ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-slate-300 flex items-center justify-center text-[9px]">
                        {idx + 1}
                      </span>
                    )}
                  </div>
                  <span className="block font-bold truncate">{stage.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sensory Scores & Feedback */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Passenger Assessment & Sensory Scores
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Hygiene Score:</span>
              <span className="font-black text-blue-700 text-base">{audit.ratings?.hygiene} / 5</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Taste Rating:</span>
              <span className="font-black text-amber-700 text-base">{audit.ratings?.taste} / 5</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Packaging Seal:</span>
              <span className="font-black text-slate-800 text-base">{audit.ratings?.packaging} / 5</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Temperature:</span>
              <span className="font-black text-slate-800 text-base">{audit.ratings?.temperature}</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800">
            <span className="font-bold text-slate-900 block mb-1">Passenger Feedback Recorded:</span>
            <p className="italic bg-white p-2.5 rounded-lg border border-slate-200">"{audit.comments}"</p>
          </div>
        </div>

        {/* Official Resolution Notes & Official Stamp */}
        <div className="p-4 bg-blue-50/80 border border-blue-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-950 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-700" /> Railway Safety Officer Action Record:
              </span>
              {audit.penaltyAmount && audit.penaltyAmount > 0 ? (
                <span className="font-black text-red-800 bg-red-100 px-2 py-0.5 rounded border border-red-300">
                  Penalty Imposed: ₹{audit.penaltyAmount.toLocaleString()}
                </span>
              ) : null}
            </div>
            <p className="text-blue-950 leading-relaxed font-medium">
              {audit.officialResolutionNotes || "Grievance queued for pantry car supervisor inspection."}
            </p>
            <div className="text-[11px] text-blue-800">
              Assigned Officer: <span className="font-semibold">{audit.assignedInspector || "Chief Food Safety Officer, Northern Railway"}</span>
            </div>
          </div>

          {/* Official Stamp Graphical Element */}
          <div className="shrink-0 p-2.5 rounded-xl border-2 border-dashed border-blue-600 bg-white/90 text-center font-mono text-[10px] text-blue-900 rotate-[-4deg] shadow-xs">
            <div className="font-bold">INDIAN RAILWAYS</div>
            <div className="text-[9px] text-blue-700">FOOD SAFETY OFFICER</div>
            <div className="text-emerald-700 font-bold">DIGITALLY VERIFIED</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <button
            onClick={handleCopyTicket}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition"
          >
            <Copy className="w-3.5 h-3.5 text-slate-600" />
            {copied ? "Ticket ID Copied to Clipboard!" : "Copy Ticket ID"}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0f284e] hover:bg-[#133363] text-white rounded-xl text-xs font-bold transition shadow-sm"
            >
              <Printer className="w-3.5 h-3.5 text-amber-300" /> Print Official Slip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
