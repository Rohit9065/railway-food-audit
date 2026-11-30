import React from "react";
import Link from "next/link";
import { Train, ShieldCheck, PhoneCall, ExternalLink } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Platform Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <div className="p-1.5 bg-orange-600 rounded-lg">
                <Train className="w-4 h-4 text-white" />
              </div>
              <span>RailAahar Audit Portal</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Passenger food quality audit and catering vigilance platform. Scan packaging QR codes on express trains to review freshness, report hygiene violations, and track grievance resolution.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Complies with FSSAI Railway Catering Regulations</span>
            </div>
          </div>

          {/* Column 2: Passenger Services */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
              Passenger Portals
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link href="/passenger/audit" className="hover:text-orange-400 transition">
                  Scan Food Packaging QR Code
                </Link>
              </li>
              <li>
                <Link href="/passenger/track" className="hover:text-orange-400 transition">
                  Track Grievance Ticket & PNR Status
                </Link>
              </li>
              <li>
                <Link href="/admin/vendors" className="hover:text-orange-400 transition">
                  Authorized Caterers List
                </Link>
              </li>
              <li>
                <span className="text-slate-500">Emergency Food Quality Desk</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quality Control & Audit */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
              Inspection Team
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link href="/admin/dashboard" className="hover:text-amber-400 transition">
                  Central Inspection Command Feed
                </Link>
              </li>
              <li>
                <Link href="/admin/analytics" className="hover:text-amber-400 transition">
                  Hygiene Metrics & Route Defect Rates
                </Link>
              </li>
              <li>
                <Link href="/admin/vendors" className="hover:text-amber-400 transition">
                  Contractor Penalty Ledger
                </Link>
              </li>
              <li>
                <Link href="/api/stats" target="_blank" className="hover:text-blue-400 transition inline-flex items-center gap-1">
                  Public Health REST API <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Helplines & Rules */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
              Assistance & Standards
            </h4>
            <div className="space-y-2 text-[11px] text-slate-400">
              <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
                <span className="font-bold text-white block">RailMadad Toll-Free</span>
                <span className="text-orange-400 font-mono font-bold text-sm">Dial 139</span>
                <p className="text-[10px] text-slate-500 mt-0.5">24x7 Rail Passenger Support</p>
              </div>
              <p className="text-[10px] text-slate-500">
                All food packaged in IRCTC base kitchens is sealed with tamper-evident foil lids and monitored retention batches.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © 2026 RailAahar | Indian Railways Food Quality & Passenger Feedback System
          </div>
          <div>
            Built with React, Next.js & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
};
