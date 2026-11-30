"use client";

import React, { useState } from "react";
import { Badge } from "../common/Badge";
import { useAuditStore } from "@/store/auditStore";
import { updateAuditStatusServerAction } from "@/actions/auditActions";
import {
  CheckCircle2,
  FileCheck,
  Gavel,
  X,
} from "lucide-react";

export const StatusUpdateModal = ({ isOpen, onClose, audit }) => {
  const updateAuditStatus = useAuditStore((state) => state.updateAuditStatus);

  const [selectedStatus, setSelectedStatus] = useState(audit?.status || "Under Review");
  const [penaltyINR, setPenaltyINR] = useState(audit?.penaltyAmount || 0);
  const [officialNotes, setOfficialNotes] = useState(audit?.officialResolutionNotes || "");
  const [inspectorName, setInspectorName] = useState("Chief Food Safety Officer (WR/NR)");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen || !audit) return null;

  const handleApplyPenaltyPreset = (amount) => {
    setPenaltyINR(amount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await updateAuditStatusServerAction({
        ticketId: audit.id,
        status: selectedStatus,
        officialNotes,
        penaltyINR: Number(penaltyINR),
        inspectorName,
      });
    } catch (err) {
      console.warn("Server action handled:", err);
    }

    updateAuditStatus(
      audit.id,
      selectedStatus,
      officialNotes,
      Number(penaltyINR),
      inspectorName
    );

    setIsSubmitting(false);
    setSuccessMsg("Inspection Action logged successfully!");
    setTimeout(() => {
      setSuccessMsg("");
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-slate-800 rounded-lg">
              <Gavel className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Review Complaint & Action</h3>
              <p className="text-[11px] text-slate-300">
                Ticket #{audit.id} | {audit.packageInfo?.trainName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {successMsg}
            </div>
          )}

          {/* Ticket Snapshot */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs grid grid-cols-2 gap-2">
            <div>
              <span className="text-slate-500 block text-[11px]">Severity:</span>
              <Badge variant={audit.severity} />
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Caterer:</span>
              <span className="font-semibold text-slate-800">{audit.packageInfo?.vendorName}</span>
            </div>
            <div className="col-span-2 pt-1 text-slate-700 text-[11px]">
              <span className="font-semibold">Passenger Comment: </span>
              <span className="italic">"{audit.comments}"</span>
            </div>
          </div>

          {/* New Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 bg-white"
            >
              <option value="Under Review">Under Review</option>
              <option value="Lab Sample Dispatched">Lab Sample Dispatched</option>
              <option value="Vendor Show-Caused">Vendor Show-Caused</option>
              <option value="Penalty Imposed">Penalty Imposed</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Penalty */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                Penalty Fine on Caterer (₹ INR)
              </label>
              <span className="text-[10px] text-slate-400">Optional</span>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-2 text-xs text-slate-500 font-bold">₹</span>
              <input
                type="number"
                min={0}
                step={5000}
                value={penaltyINR}
                onChange={(e) => setPenaltyINR(Number(e.target.value))}
                placeholder="0"
                className="w-full pl-7 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 font-mono font-bold"
              />
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              <button
                type="button"
                onClick={() => handleApplyPenaltyPreset(10000)}
                className="px-2 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded border border-slate-200 font-medium"
              >
                ₹10,000 (Packaging)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPenaltyPreset(25000)}
                className="px-2 py-0.5 text-[10px] bg-amber-50 hover:bg-amber-100 text-amber-800 rounded border border-amber-200 font-medium"
              >
                ₹25,000 (Stale Food)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPenaltyPreset(50000)}
                className="px-2 py-0.5 text-[10px] bg-red-50 hover:bg-red-100 text-red-800 rounded border border-red-200 font-bold"
              >
                ₹50,000 (Foreign Object)
              </button>
            </div>
          </div>

          {/* Action Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Resolution Notes <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={officialNotes}
              onChange={(e) => setOfficialNotes(e.target.value)}
              placeholder="Record sample test code, contractor show-cause reference, or inspection notes..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
              required
            />
          </div>

          {/* Inspector Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Inspector Name
            </label>
            <input
              type="text"
              value={inspectorName}
              onChange={(e) => setInspectorName(e.target.value)}
              className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-slate-50 text-slate-700"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50"
            >
              <FileCheck className="w-3.5 h-3.5 text-white" /> Save Inspection Action
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
