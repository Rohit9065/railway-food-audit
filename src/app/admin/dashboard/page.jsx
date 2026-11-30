import React from "react";
import { InspectorFeedClient } from "@/components/react-frontend/admin/InspectorFeedClient";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Incident Command - Railway Food Quality Audit",
  description: "Official Railway Quality Team inspection portal for complaint reviews and contractor sanctions.",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-600 mb-1">
            <ShieldCheck className="w-4 h-4 text-orange-600" />
            <span>Chief Food Safety Directorate | Central Incident Command</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Passenger Hygiene Complaints & Incident Feed
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review complaints, examine photo proof, dispatch laboratory retention samples, and levy contractor penalties.
          </p>
        </div>
      </div>

      <InspectorFeedClient />
    </div>
  );
}
