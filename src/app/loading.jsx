import React from "react";
import { Train } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-3 animate-pulse">
        <Train className="w-6 h-6" />
      </div>
      <h3 className="text-sm font-semibold text-slate-800">Loading Railway Audit Portal...</h3>
    </div>
  );
}
