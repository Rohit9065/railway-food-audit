// Utility helper functions for managing audit state and calculations

// Updates an audit status in an array immutably
export const updateAuditStatusImmutable = (
  audits,
  ticketId,
  newStatus,
  notes,
  penaltyINR,
  inspectorName = "Railway Food Safety Officer"
) => {
  return audits.map((audit) => {
    if (audit.id !== ticketId) {
      return audit;
    }

    return {
      ...audit,
      status: newStatus,
      officialResolutionNotes: notes,
      penaltyAmount: penaltyINR !== undefined ? penaltyINR : audit.penaltyAmount,
      assignedInspector: audit.assignedInspector || inspectorName,
      updatedAt: new Date().toISOString(),
    };
  });
};

// Prepends a newly submitted complaint to the list
export const prependAuditImmutable = (currentList, newRecord) => {
  return [newRecord, ...currentList];
};

// Deep clones an audit record
export const deepCloneAuditRecord = (record) => {
  if (typeof structuredClone === "function") {
    return structuredClone(record);
  }
  return JSON.parse(JSON.stringify(record));
};

// Computes aggregate totals and averages for dashboard cards
export const calculateAuditKPIs = (audits) => {
  const total = audits.length;
  if (total === 0) {
    return {
      total: 0,
      criticalCount: 0,
      resolvedCount: 0,
      pendingCount: 0,
      totalPenaltiesINR: 0,
      avgHygieneScore: 0,
    };
  }

  const criticalCount = audits.filter((a) => a.severity === "Critical").length;
  const resolvedCount = audits.filter((a) => a.status === "Resolved").length;
  const pendingCount = total - resolvedCount;

  const totalPenaltiesINR = audits.reduce((sum, item) => sum + (item.penaltyAmount || 0), 0);
  const totalHygieneScore = audits.reduce((sum, item) => sum + (item.ratings?.hygiene || 3), 0);
  const avgHygieneScore = Number((totalHygieneScore / total).toFixed(1));

  return {
    total,
    criticalCount,
    resolvedCount,
    pendingCount,
    totalPenaltiesINR,
    avgHygieneScore,
  };
};

// Calculates updated vendor trust score after an infraction or penalty
export const computeVendorScoreImmutable = (
  vendor,
  recentViolationsDelta,
  newPenaltyINR = 0
) => {
  const { violationsCount, penaltiesTotalINR, totalAuditsReceived, ...restProperties } = vendor;

  const newViolations = violationsCount + recentViolationsDelta;
  const newPenalties = penaltiesTotalINR + newPenaltyINR;
  const newAudits = totalAuditsReceived + 1;

  const calculatedScore = Math.max(15, 100 - newViolations * 8);

  return {
    ...restProperties,
    violationsCount: newViolations,
    penaltiesTotalINR: newPenalties,
    totalAuditsReceived: newAudits,
    hygieneScore: calculatedScore,
    status:
      calculatedScore < 60
        ? "Suspended"
        : calculatedScore < 80
          ? "Under Watchlist"
          : "Active - Approved",
  };
};
