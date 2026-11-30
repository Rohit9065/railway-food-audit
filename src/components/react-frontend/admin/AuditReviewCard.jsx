"use client";

import React, { useState } from "react";
import { Badge } from "../common/Badge";
import { StatusUpdateModal } from "./StatusUpdateModal";
import {
  Clock,
  Gavel,
  Image as ImageIcon,
  ShieldAlert,
  Star,
  Train,
  User,
} from "lucide-react";

export const AuditReviewCard = ({ audit }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showImageZoom, setShowImageZoom] = useState(false);

  if (!audit) return null;

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition overflow-hidden">
        {/* Card Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2.5 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-bold text-xs text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
              {audit.id}
            </span>
            <div className="flex items-center gap-1.5">
              <Badge variant={audit.severity} />
              <Badge variant={audit.status} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{new Date(audit.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">{new Date(audit.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="space-y-0.5">
              <span className="text-slate-400 text-[11px] block">Train & Route:</span>
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-orange-600" />
                {audit.packageInfo?.trainName}
              </span>
              <span className="text-slate-500 text-[11px] block font-mono">
                Coach: {audit.packageInfo?.coach} | Seat: {audit.packageInfo?.seat}
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-slate-400 text-[11px] block">Caterer:</span>
              <span className="font-semibold text-slate-800 block">{audit.packageInfo?.vendorName}</span>
              <span className="text-slate-500 text-[10px] block font-mono">
                Batch: {audit.packageInfo?.batchNumber}
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-slate-400 text-[11px] block">Passenger:</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {audit.passengerName}
              </span>
              <span className="text-slate-500 text-[11px] block">
                PNR: <span className="font-mono">{audit.packageInfo?.pnrExample}</span>
              </span>
            </div>
          </div>

          {/* Foreign Object Alert */}
          {audit.hygieneIssues?.foreignObject && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-red-900 block">
                  Foreign Object Detected
                </span>
                <p className="text-xs text-red-700 mt-0.5">
                  {audit.hygieneIssues?.foreignObjectType || "Foreign object in food packaging"}
                </p>
              </div>
            </div>
          )}

          {/* Ratings and Feedback */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded">
                <span className="text-slate-500">Hygiene:</span>
                <span className="font-bold text-slate-800 flex items-center gap-0.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {audit.ratings?.hygiene} / 5
                </span>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded">
                <span className="text-slate-500">Taste:</span>
                <span className="font-bold text-slate-800">{audit.ratings?.taste} / 5</span>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded">
                <span className="text-slate-500">Temp:</span>
                <span className="font-bold text-slate-800">{audit.ratings?.temperature}</span>
              </div>

              {audit.penaltyAmount && audit.penaltyAmount > 0 ? (
                <div className="font-bold text-xs text-red-700 bg-red-100 px-2 py-0.5 rounded border border-red-200">
                  Penalty: ₹{audit.penaltyAmount.toLocaleString()}
                </div>
              ) : null}
            </div>

            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700">
              <p className="italic">"{audit.comments}"</p>
            </div>
          </div>

          {/* Photo Evidence */}
          {audit.evidenceImageUrl && (
            <div className="flex items-center gap-2.5 p-2 bg-slate-50 rounded-lg border border-slate-200">
              <img
                src={audit.evidenceImageUrl}
                alt="Complaint Food Evidence"
                className="w-12 h-12 object-cover rounded border border-slate-300 cursor-pointer hover:opacity-90 transition"
                onClick={() => setShowImageZoom(true)}
              />
              <div className="text-xs">
                <span className="font-semibold text-slate-800 block">Photo Attached</span>
                <button
                  type="button"
                  onClick={() => setShowImageZoom(true)}
                  className="text-orange-600 hover:underline text-[11px] inline-flex items-center gap-1"
                >
                  <ImageIcon className="w-3 h-3" /> View Photo
                </button>
              </div>
            </div>
          )}

          {/* Officer Action Record */}
          {audit.officialResolutionNotes && (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-0.5">
              <span className="font-bold text-slate-900 block">Inspector Action Notes:</span>
              <p className="text-slate-700 leading-relaxed">{audit.officialResolutionNotes}</p>
              <span className="text-[10px] text-slate-500 block">
                Inspector: {audit.assignedInspector || "Railway Food Safety Officer"}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-[11px] text-slate-400">
            Updated: {new Date(audit.updatedAt || audit.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition flex items-center gap-1.5 shadow-xs"
          >
            <Gavel className="w-3.5 h-3.5 text-orange-400" /> Review & Action
          </button>
        </div>
      </div>

      <StatusUpdateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        audit={audit}
      />

      {showImageZoom && audit.evidenceImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
          onClick={() => setShowImageZoom(false)}
        >
          <div className="max-w-2xl bg-white p-2 rounded-xl overflow-hidden shadow-2xl">
            <img
              src={audit.evidenceImageUrl}
              alt="Evidence Food Zoom"
              className="max-h-[80vh] w-auto rounded-lg object-contain"
            />
            <div className="p-2 text-center text-xs text-slate-600">
              Click anywhere to close
            </div>
          </div>
        </div>
      )}
    </>
  );
};
