"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/store/AuthContext";
import { useAuditStore } from "@/store/auditStore";
import {
  BarChart3,
  Building2,
  Gavel,
  ShieldCheck,
  Train,
} from "lucide-react";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const { currentUser } = useAuth();
  const audits = useAuditStore((state) => state.audits);
  const criticalCount = audits.filter((a) => a.severity === "Critical").length;

  const sidebarLinks = [
    {
      label: "Incident Command Feed",
      href: "/admin/dashboard",
      icon: Gavel,
      badge: criticalCount > 0 ? `${criticalCount}` : null,
      badgeColor: "bg-red-600 text-white",
    },
    {
      label: "Caterer Vigilance Directory",
      href: "/admin/vendors",
      icon: Building2,
    },
    {
      label: "Hygiene & Route Analytics",
      href: "/admin/analytics",
      icon: BarChart3,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col md:flex-row bg-slate-50">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-60 bg-slate-900 text-white shrink-0 p-4 border-r border-slate-800 space-y-5">
        {/* Officer Profile Badge */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-0.5">
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Inspection Directorate</span>
          </div>
          <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
          <p className="text-[10px] text-slate-400 font-mono">
            {currentUser.badgeId || "IRCTC-FSO-NORTH-049"}
          </p>
        </div>

        {/* Navigation Items */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">
            Inspection Sections
          </span>
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? "bg-orange-600 text-white shadow-xs"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span
                    className={`px-1.5 py-0.2 text-[9px] font-bold rounded-full ${link.badgeColor}`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Quick Link to Passenger View */}
        <div className="pt-3 border-t border-slate-800">
          <Link
            href="/passenger/audit"
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <Train className="w-3.5 h-3.5 text-orange-400" />
            <span>Go to Passenger Audit</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Content Pane */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
