"use client";

import { useState, useMemo, useCallback } from "react";

// Custom hook to handle searching, severity filtering, and sorting of complaints
export function useAuditFilter(audits) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedVendor, setSelectedVendor] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");

  // Filter complaints based on search query and active dropdown filters
  const filteredAudits = useMemo(() => {
    if (!audits || !Array.isArray(audits)) return [];

    return audits
      .filter((audit) => {
        const query = searchTerm.toLowerCase().trim();
        const matchesSearch =
          query === "" ||
          audit.id.toLowerCase().includes(query) ||
          audit.packageInfo?.trainNumber?.includes(query) ||
          audit.packageInfo?.trainName?.toLowerCase().includes(query) ||
          audit.packageInfo?.pnrExample?.includes(query) ||
          audit.passengerName?.toLowerCase().includes(query) ||
          audit.packageInfo?.vendorName?.toLowerCase().includes(query);

        const matchesSeverity =
          selectedSeverity === "ALL" || audit.severity === selectedSeverity;

        const matchesStatus =
          selectedStatus === "ALL" || audit.status === selectedStatus;

        const matchesVendor =
          selectedVendor === "ALL" || audit.packageInfo?.vendorId === selectedVendor;

        return matchesSearch && matchesSeverity && matchesStatus && matchesVendor;
      })
      .sort((a, b) => {
        if (sortBy === "newest") {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === "severity") {
          const rank = { Critical: 4, High: 3, Medium: 2, Low: 1 };
          return (rank[b.severity] || 0) - (rank[a.severity] || 0);
        }
        if (sortBy === "hygiene-asc") {
          return (a.ratings?.hygiene || 0) - (b.ratings?.hygiene || 0);
        }
        return 0;
      });
  }, [audits, searchTerm, selectedSeverity, selectedStatus, selectedVendor, sortBy]);

  // Reset all filters back to defaults
  const resetFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedSeverity("ALL");
    setSelectedStatus("ALL");
    setSelectedVendor("ALL");
    setSortBy("newest");
  }, []);

  return {
    searchTerm,
    setSearchTerm,
    selectedSeverity,
    setSelectedSeverity,
    selectedStatus,
    setSelectedStatus,
    selectedVendor,
    setSelectedVendor,
    sortBy,
    setSortBy,
    filteredAudits,
    resetFilters,
    totalCount: audits ? audits.length : 0,
    filteredCount: filteredAudits.length,
  };
}
