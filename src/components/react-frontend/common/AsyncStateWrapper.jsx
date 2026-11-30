import React from "react";
import { AlertCircle, RefreshCw, Inbox } from "lucide-react";

export const AsyncStateWrapper = ({
  isLoading,
  isError,
  isEmpty,
  errorMessage = "Unable to connect to Railway Audit servers.",
  onRetry,
  loadingMessage = "Loading records...",
  emptyTitle = "No Complaints Found",
  emptyDescription = "There are currently no records matching your search criteria.",
  children,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-white rounded-xl border border-slate-200">
        <div className="w-8 h-8 border-3 border-orange-200 border-t-orange-600 rounded-full animate-spin mb-3" />
        <p className="text-slate-600 font-medium text-xs animate-pulse">{loadingMessage}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-xl border border-red-200 text-center">
        <AlertCircle className="w-8 h-8 text-red-600 mb-2" />
        <h4 className="text-sm font-semibold text-red-900">Communication Error</h4>
        <p className="text-xs text-red-700 max-w-md mt-1">{errorMessage}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Try Again
          </button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center">
        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center mb-2.5">
          <Inbox className="w-5 h-5 text-slate-500" />
        </div>
        <h4 className="text-sm font-semibold text-slate-800">{emptyTitle}</h4>
        <p className="text-xs text-slate-500 max-w-sm mt-1">{emptyDescription}</p>
      </div>
    );
  }

  return <>{children}</>;
};
