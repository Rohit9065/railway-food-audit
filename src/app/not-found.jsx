import React from "react";
import Link from "next/link";
import { Train, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 mb-4">
        <Train className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-black text-slate-900">404 - Railway Station / Route Not Found</h2>
      <p className="text-sm text-slate-500 max-w-sm mt-2">
        The requested audit URL, ticket link, or inspection resource does not exist on this portal.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition"
      >
        <Home className="w-4 h-4" /> Return to RailAahar Home
      </Link>
    </div>
  );
}
