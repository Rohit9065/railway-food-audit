import React from "react";
import { AnalyticsCharts } from "@/components/react-frontend/admin/AnalyticsCharts";
import { BarChart3, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Hygiene Analytics & Route Defect Metrics - RailAahar",
  description: "Sensory scores, star distributions, and contractor violation trends across Indian Railways.",
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-1">
          <BarChart3 className="w-4 h-4 text-blue-600" />
          <span>Quality Analytics Engine</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Hygiene Index & Train Route Analytics
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Distribution of passenger food ratings, train-wise defect rates, and catering contractor trust scores.
        </p>
      </div>

      <AnalyticsCharts />
    </div>
  );
}
