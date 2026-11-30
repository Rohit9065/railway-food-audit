import { INITIAL_AUDIT_RECORDS, INITIAL_VENDORS } from "@/lib/data/mockData";

// In-memory data store for complaints and catering contractors
let inMemoryAudits = [...INITIAL_AUDIT_RECORDS];
let inMemoryVendors = [...INITIAL_VENDORS];

export class RailwayAuditService {
  // Fetch audits with optional severity, status, or vendor filter
  static async getAudits(filter) {
    let result = [...inMemoryAudits];
    if (filter?.severity && filter.severity !== "ALL") {
      result = result.filter((a) => a.severity === filter.severity);
    }
    if (filter?.status && filter.status !== "ALL") {
      result = result.filter((a) => a.status === filter.status);
    }
    if (filter?.vendorId && filter.vendorId !== "ALL") {
      result = result.filter((a) => a.packageInfo?.vendorId === filter.vendorId);
    }
    return result;
  }

  // Find a specific complaint by ticket ID
  static async getAuditById(ticketId) {
    const found = inMemoryAudits.find((a) => a.id.toLowerCase() === ticketId.toLowerCase());
    return found || null;
  }

  // Lookup passenger complaints by 10-digit PNR
  static async getAuditsByPnr(pnr) {
    return inMemoryAudits.filter((a) => a.packageInfo?.pnrExample === pnr);
  }

  // Add new passenger audit record
  static async createAudit(record) {
    inMemoryAudits.unshift(record);
    return record;
  }

  // Inspector updates ticket status, logs investigation notes, and applies vendor fine
  static async updateAuditStatus(ticketId, status, officialNotes, penaltyINR, inspectorName) {
    const index = inMemoryAudits.findIndex((a) => a.id === ticketId);
    if (index === -1) return null;

    const existing = inMemoryAudits[index];
    const updated = {
      ...existing,
      status,
      officialResolutionNotes: officialNotes,
      penaltyAmount: penaltyINR !== undefined ? penaltyINR : existing.penaltyAmount,
      assignedInspector: inspectorName || existing.assignedInspector,
      updatedAt: new Date().toISOString(),
    };

    inMemoryAudits[index] = updated;

    // Deduct trust score and add penalty if fine was imposed
    if (penaltyINR && penaltyINR > 0) {
      const vIndex = inMemoryVendors.findIndex((v) => v.id === existing.packageInfo?.vendorId);
      if (vIndex !== -1) {
        const v = inMemoryVendors[vIndex];
        const updatedPenalties = v.penaltiesTotalINR + penaltyINR;
        const updatedViolations = v.violationsCount + 1;
        const newScore = Math.max(10, 100 - updatedViolations * 8);

        inMemoryVendors[vIndex] = {
          ...v,
          penaltiesTotalINR: updatedPenalties,
          violationsCount: updatedViolations,
          hygieneScore: newScore,
          status: newScore < 60 ? "Suspended" : newScore < 80 ? "Under Watchlist" : "Active - Approved",
        };
      }
    }

    return updated;
  }

  // Fetch all catering contractors
  static async getVendors() {
    return inMemoryVendors;
  }

  // Calculate platform metrics and KPIs
  static async getPlatformStats() {
    const total = inMemoryAudits.length;
    const critical = inMemoryAudits.filter((a) => a.severity === "Critical").length;
    const resolved = inMemoryAudits.filter((a) => a.status === "Resolved").length;
    const pending = total - resolved;
    const totalFines = inMemoryAudits.reduce((acc, a) => acc + (a.penaltyAmount || 0), 0);
    const avgScore =
      total > 0
        ? Number((inMemoryAudits.reduce((acc, a) => acc + (a.ratings?.hygiene || 3), 0) / total).toFixed(1))
        : 5.0;

    return {
      totalComplaints: total,
      criticalIncidents: critical,
      resolvedCount: resolved,
      pendingCount: pending,
      totalPenaltiesINR: totalFines,
      avgHygieneScore: avgScore,
      activeVendorsCount: inMemoryVendors.length,
      monitoredTrainsCount: 18,
    };
  }
}
