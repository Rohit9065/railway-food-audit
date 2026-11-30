"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/store/AuthContext";
import { useAuditStore } from "@/store/auditStore";
import {
  Train,
  ShieldCheck,
  Search,
  Building2,
  Menu,
  X,
  PhoneCall,
  Clock,
  QrCode,
  ShieldAlert,
  Globe,
} from "lucide-react";

export const Navbar = () => {
  const pathname = usePathname();
  const { switchRole, isOfficer } = useAuth();
  const audits = useAuditStore((state) => state.audits);
  const criticalCount = audits.filter((a) => a.severity === "Critical").length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [liveTime, setLiveTime] = useState("");
  const [lang, setLang] = useState("EN");

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) + " | " + now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }) + " IST";
      setLiveTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { label: "Home", labelHi: "होम", href: "/" },
    { label: "Scan & Audit", labelHi: "क्यूआर स्कैन", href: "/passenger/audit" },
    { label: "Track Grievance", labelHi: "शिकायत स्थिति", href: "/passenger/track" },
    {
      label: "Inspector Command",
      labelHi: "निरीक्षक डैशबोर्ड",
      href: "/admin/dashboard",
      badge: criticalCount > 0 ? `${criticalCount}` : null,
    },
    { label: "Authorized Caterers", labelHi: "खानपान ठेकेदार", href: "/admin/vendors" },
    { label: "Hygiene Analytics", labelHi: "स्वच्छता आँकड़े", href: "/admin/analytics" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* 1. Indian National Flag Tricolor Accent Bar */}
      <div className="h-1 w-full flex">
        <div className="h-full flex-1 bg-[#FF9933]" />
        <div className="h-full flex-1 bg-white" />
        <div className="h-full flex-1 bg-[#138808]" />
      </div>

      {/* 2. Official Government of India & Ministry of Railways Top Bar */}
      <div className="bg-[#0b1e36] text-white px-3 sm:px-6 py-1.5 text-[11px] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Ashoka Lion Emblem Representation */}
          <div className="flex items-center gap-1.5 font-medium text-slate-300">
            <span className="font-bold text-amber-400">भारत सरकार</span>
            <span className="text-slate-500">|</span>
            <span>Government of India</span>
          </div>
          <span className="hidden md:inline text-slate-600">•</span>
          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <span className="font-bold text-amber-400">रेल मंत्रालय</span>
            <span className="text-slate-500">|</span>
            <span>Ministry of Railways</span>
          </div>
        </div>

        {/* Live IST Clock & Helplines */}
        <div className="flex items-center gap-3 text-slate-300">
          <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
            <Clock className="w-3 h-3 text-amber-400" />
            <span>{liveTime || "19 Nov 2026 | 18:16 IST"}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
            <PhoneCall className="w-3 h-3 text-green-400" />
            <span className="font-bold text-white">RailMadad: 139</span>
          </div>

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "EN" ? "HI" : "EN")}
            className="flex items-center gap-1 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[10px] font-semibold transition"
          >
            <Globe className="w-3 h-3 text-blue-400" />
            <span>{lang === "EN" ? "हिन्दी" : "English"}</span>
          </button>
        </div>
      </div>

      {/* 3. Main Railways Masthead Bar */}
      <div className="bg-[#0f284e] text-white border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2">
            {/* Official Logo Brand Group */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-orange-600 to-red-700 p-0.5 shadow-md flex items-center justify-center shrink-0">
                <div className="w-full h-full rounded-full bg-[#0b1e36] flex items-center justify-center border border-amber-400/40">
                  <Train className="w-6 h-6 text-amber-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    RailAahar
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-amber-500 text-slate-950 rounded-sm">
                    IRCTC Portal
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-300 font-medium">
                  {lang === "EN"
                    ? "Indian Railways Food Quality, Packaging QR Audit & Grievance Platform"
                    : "भारतीय रेल खानपान गुणवत्ता, पैकेजिंग क्यूआर ऑडिट एवं शिकायत निवारण"}
                </p>
              </div>
            </Link>

            {/* Role Switcher Pill */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="bg-[#08182c] p-1 rounded-xl border border-slate-700 flex items-center text-xs">
                <button
                  onClick={() => switchRole("PASSENGER")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${!isOfficer
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "text-slate-400 hover:text-white"
                    }`}
                >
                  <Train className="w-3.5 h-3.5" />
                  <span>Passenger View</span>
                </button>
                <button
                  onClick={() => switchRole("RAILWAY_OFFICER")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${isOfficer
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                    }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>Quality Officer</span>
                </button>
              </div>

              <Link
                href="/passenger/audit"
                className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl text-xs font-bold transition shadow-sm flex items-center gap-1.5 active:scale-95"
              >
                <QrCode className="w-4 h-4 text-white" />
                <span>Scan Food Box</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex sm:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Navigation Menu Bar */}
      <div className="bg-[#133363] border-b border-blue-900/60 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 py-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition relative flex items-center gap-1.5 ${isActive
                    ? "bg-[#0b1e36] text-amber-400 border border-amber-400/30 shadow-xs"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                    }`}
                >
                  <span>{lang === "EN" ? link.label : link.labelHi}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.2 text-[9px] font-black bg-red-600 text-white rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0b1e36] border-t border-slate-800 px-4 pt-3 pb-5 space-y-2">
          {/* Mobile Role Switcher */}
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <button
              onClick={() => switchRole("PASSENGER")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg ${!isOfficer ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300"
                }`}
            >
              Passenger View
            </button>
            <button
              onClick={() => switchRole("RAILWAY_OFFICER")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg ${isOfficer ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
            >
              Quality Officer
            </button>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800"
            >
              <span>{lang === "EN" ? link.label : link.labelHi}</span>
              {link.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold bg-red-600 text-white rounded-full">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
