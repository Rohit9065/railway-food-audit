"use client";

import React from "react";
import { AuditForm } from "@/components/react-frontend/passenger/AuditForm";
import { useAuditStore } from "@/store/auditStore";
import { ShieldCheck } from "lucide-react";

export default function PassengerAuditPage() {
  const selectedPackage = useAuditStore((state) => state.selectedPackage);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-full text-xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-orange-600" /> IRCTC Passenger Redressal
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          Lodge Food Quality & Hygiene Audit
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Scan the QR sticker on your meal box or enter your train and coach coordinates manually.
        </p>
      </div>

      <AuditForm initialPackage={selectedPackage} />
    </div>
  );
}
