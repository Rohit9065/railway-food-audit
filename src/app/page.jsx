"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuditStore } from "@/store/auditStore";
import { QrCodeScannerModal } from "@/components/react-frontend/passenger/QrCodeScannerModal";
import { calculateAuditKPIs } from "@/lib/utils/immutabilityHelpers";
import {
  Camera,
  CheckCircle2,
  FileCheck,
  Flame,
  Gavel,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Train,
  Utensils,
  ArrowRight,
  Clock,
  Bell,
  Sparkles,
  PhoneCall,
  Award,
} from "lucide-react";

export default function HomePage() {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [quickPnr, setQuickPnr] = useState("");
  const audits = useAuditStore((state) => state.audits);
  const setSelectedPackage = useAuditStore((state) => state.setSelectedPackage);
  const kpis = calculateAuditKPIs(audits);

  const handleSelectPackageAndNavigate = (pkg) => {
    setSelectedPackage(pkg);
    window.location.href = "/passenger/audit";
  };

  const handleQuickPnrSubmit = (e) => {
    e.preventDefault();
    if (quickPnr.trim()) {
      window.location.href = `/passenger/track?q=${encodeURIComponent(quickPnr.trim())}`;
    }
  };

  return (
    <div className="space-y-10 pb-16 bg-slate-50 min-h-screen">
      {/* 1. Live Urgent Railway Bulletin Ticker */}
      <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center gap-3 overflow-hidden border-b border-amber-600 shadow-xs">
        <div className="flex items-center gap-1.5 shrink-0 bg-slate-950 text-amber-300 px-2 py-0.5 rounded text-[11px] uppercase tracking-wide">
          <Bell className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          <span>LIVE BULLETIN</span>
        </div>
        <div className="truncate text-[11px] sm:text-xs">
          🔴 NOTICE: IRCTC mandates tamper-proof holographic foil seals & QR verification on all Vande Bharat, Rajdhani, Shatabdi and Tejas food casseroles. Report compromised seals immediately via this portal or dial 139.
        </div>
      </div>

      {/* 2. Official Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0a1c35] via-[#0f284e] to-[#133363] text-white p-6 sm:p-12 shadow-xl border border-blue-900/60 overflow-hidden">
          {/* Subtle Railway Track Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-400/30 text-xs font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Ministry of Railways • IRCTC Quality Assurance Directorate</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Passenger Meal Feedback &{" "}
                <span className="text-amber-400">Hygiene Audit</span> Platform
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                Scan the authorized QR code on your meal packaging to check preparation batch time, evaluate hygiene, and report quality issues with photo evidence. Railway Quality Inspection teams review complaints and enforce contractor fines in real time.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => setIsQrModalOpen(true)}
                  className="px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow-lg transition active:scale-95 flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4 text-amber-200" /> Scan Food Packaging QR
                </button>

                <Link
                  href="/passenger/audit"
                  className="px-5 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2"
                >
                  <Utensils className="w-4 h-4 text-amber-400" /> Manual Audit Form
                </Link>

                <Link
                  href="/admin/dashboard"
                  className="px-5 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2"
                >
                  <Gavel className="w-4 h-4 text-orange-400" /> Quality Officer Feed
                </Link>
              </div>

              {/* Quick PNR Track Bar right inside hero */}
              <div className="pt-3 max-w-md mx-auto lg:mx-0">
                <form
                  onSubmit={handleQuickPnrSubmit}
                  className="flex items-center bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20"
                >
                  <Search className="w-4 h-4 text-amber-400 ml-3 shrink-0" />
                  <input
                    type="text"
                    value={quickPnr}
                    onChange={(e) => setQuickPnr(e.target.value)}
                    placeholder="Enter 10-digit PNR to track complaint..."
                    maxLength={10}
                    className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition shrink-0"
                  >
                    Track
                  </button>
                </form>
              </div>
            </div>

            {/* Right Card: Live Audit Metrics Hologram */}
            <div className="lg:col-span-5 bg-[#08182c] rounded-2xl p-6 border border-slate-700/80 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Live Quality Assurance Ticker
                  </span>
                </div>
                <span className="text-[10px] font-mono text-amber-400 font-bold">NORTHERN / WESTERN ZONE</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    Total Audits Logged
                  </span>
                  <span className="text-2xl font-black text-white">{kpis.total}</span>
                </div>
                <div className="p-3 bg-red-950/40 rounded-xl border border-red-900/50">
                  <span className="text-[10px] text-red-300 uppercase font-semibold block">
                    Critical Incidents
                  </span>
                  <span className="text-2xl font-black text-red-400">{kpis.criticalCount}</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    Penalties Levied
                  </span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    ₹{kpis.totalPenaltiesINR.toLocaleString()}
                  </span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    Average Hygiene
                  </span>
                  <span className="text-lg font-bold text-emerald-400 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {kpis.avgHygieneScore} / 5
                  </span>
                </div>
              </div>

              {/* Latest Critical Incident Highlight */}
              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-bold text-amber-300 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> Recent Action:
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">RAIL-AUD-2026-101</span>
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2 italic">
                  "Plastic wrapper piece found in dal container on Mumbai Rajdhani. Penalty fine of ₹50,000 imposed on Western Rail Gourmet Catering."
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                  <span>Caterer: Western Rail Caterers</span>
                  <span className="text-red-400 font-bold bg-red-950/60 px-1.5 py-0.5 rounded">
                    Penalty Imposed
                  </span>
                </div>
              </div>

              <Link
                href="/admin/dashboard"
                className="w-full py-2.5 bg-[#0f284e] hover:bg-[#133363] text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border border-blue-500/30"
              >
                <Gavel className="w-3.5 h-3.5 text-amber-400" /> Open Chief Food Inspector Feed
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four-Step Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f284e] uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-600" /> Standard Operating Procedure
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            How The Passenger Quality Audit Works
          </h2>
          <p className="text-xs text-slate-500">
            From QR packaging scan to inspector laboratory sampling and contractor penalty deduction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 relative hover:border-blue-500 transition">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="text-sm font-bold text-slate-900">Scan Meal Tray QR</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every authorized IRCTC meal tray features a QR code encoding train number, coach, seat, packaging batch, and catering contractor FSSAI license.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 relative hover:border-blue-500 transition">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="text-sm font-bold text-slate-900">Multi-point Audit</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Passengers rate hygiene, freshness, cooking quality, and temperature, or flag foreign particles with camera photographic proof.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 relative hover:border-blue-500 transition">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-800 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="text-sm font-bold text-slate-900">Automated Dispatch</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              An official grievance ticket is created instantly. Severe contamination flags alert the divisional Food Safety Officer via real-time dashboard.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 relative hover:border-blue-500 transition">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-800 flex items-center justify-center font-bold text-sm">
              4
            </div>
            <h3 className="text-sm font-bold text-slate-900">Penalty & Sanctions</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Inspectors dispatch lab retention samples, serve show-cause notices, and impose direct contractor fines (₹10,000 to ₹50,000).
            </p>
          </div>
        </div>
      </section>

      {/* 4. Official Food Safety Regulations Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>IRCTC & FSSAI Mandatory Passenger Food Safety Standards</span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              Section 56, Railways Act
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-900 block">1. 6-Hour Shelf Life Rule</span>
              <p>Cooked meals packaged at base kitchens must be consumed within 6 hours. Check batch time printed on casserole.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-900 block">2. Tamper-evident Hologram</span>
              <p>Do not accept casseroles with torn foil or broken seals. Pantry staff must deliver sealed packaging only.</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-900 block">3. Mandatory Bill / Receipt</span>
              <p>All on-board catering items have MRP printed. If no bill is provided, the meal is free under IRCTC policy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* QR Scanner Modal */}
      <QrCodeScannerModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onSelectPackage={handleSelectPackageAndNavigate}
      />
    </div>
  );
}
