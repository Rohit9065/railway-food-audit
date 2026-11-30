import React from "react";

export const Badge = ({ variant, className = "" }) => {
  const getBadgeStyle = () => {
    switch (variant) {
      // Severities
      case "Critical":
        return "bg-red-100 text-red-800 border-red-300 font-bold";
      case "High":
        return "bg-orange-100 text-orange-800 border-orange-300 font-semibold";
      case "Medium":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "Low":
        return "bg-blue-100 text-blue-800 border-blue-300";

      // Statuses
      case "Reported":
        return "bg-slate-100 text-slate-700 border-slate-300";
      case "Under Review":
        return "bg-indigo-100 text-indigo-800 border-indigo-300";
      case "Lab Sample Dispatched":
        return "bg-purple-100 text-purple-800 border-purple-300 font-medium";
      case "Vendor Show-Caused":
        return "bg-rose-100 text-rose-800 border-rose-300 font-semibold";
      case "Penalty Imposed":
        return "bg-red-200 text-red-900 border-red-400 font-bold";
      case "Resolved":
        return "bg-emerald-100 text-emerald-800 border-emerald-300 font-medium";

      // Vendor Status
      case "Active - Approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Under Watchlist":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Suspended":
        return "bg-red-50 text-red-700 border-red-200 font-bold";

      // Categories
      case "Veg":
        return "bg-emerald-50 text-emerald-800 border-emerald-400 font-bold";
      case "Non-Veg":
        return "bg-rose-50 text-rose-800 border-rose-400 font-bold";

      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] border tracking-wide ${getBadgeStyle()} ${className}`}
    >
      {variant}
    </span>
  );
};
