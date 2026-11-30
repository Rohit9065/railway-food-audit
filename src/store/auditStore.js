import { create } from "zustand";
import { INITIAL_AUDIT_RECORDS, INITIAL_VENDORS, SAMPLE_MEAL_PACKAGES } from "@/lib/data/mockData";
import { updateAuditStatusImmutable, prependAuditImmutable, computeVendorScoreImmutable } from "@/lib/utils/immutabilityHelpers";

// Global application store for managing complaints, caterers, and active selections
export const useAuditStore = create((set) => ({
  audits: INITIAL_AUDIT_RECORDS,
  vendors: INITIAL_VENDORS,
  activeRole: "PASSENGER",
  selectedPackage: SAMPLE_MEAL_PACKAGES[0],
  notification: null,

  setRole: (role) => set({ activeRole: role }),

  setSelectedPackage: (pkg) => set({ selectedPackage: pkg }),

  addAudit: (newRecord) =>
    set((state) => {
      const updatedAudits = prependAuditImmutable(state.audits, newRecord);

      let updatedVendors = state.vendors;
      if (newRecord.severity === "Critical" || newRecord.hygieneIssues?.foreignObject) {
        updatedVendors = state.vendors.map((v) =>
          v.id === newRecord.packageInfo.vendorId
            ? computeVendorScoreImmutable(v, 1, 0)
            : v
        );
      }

      return {
        audits: updatedAudits,
        vendors: updatedVendors,
        notification: {
          message: `Audit Ticket #${newRecord.id} lodged successfully.`,
          type: "success",
        },
      };
    }),

  updateAuditStatus: (ticketId, status, notes, penaltyINR, inspectorName) =>
    set((state) => {
      const targetAudit = state.audits.find((a) => a.id === ticketId);
      const updatedAudits = updateAuditStatusImmutable(
        state.audits,
        ticketId,
        status,
        notes,
        penaltyINR,
        inspectorName
      );

      let updatedVendors = state.vendors;
      if (targetAudit && penaltyINR && penaltyINR > 0) {
        updatedVendors = state.vendors.map((v) =>
          v.id === targetAudit.packageInfo.vendorId
            ? computeVendorScoreImmutable(v, 1, penaltyINR)
            : v
        );
      }

      return {
        audits: updatedAudits,
        vendors: updatedVendors,
        notification: {
          message: `Ticket #${ticketId} updated to '${status}'.`,
          type: "info",
        },
      };
    }),

  setNotification: (notification) => set({ notification }),

  resetToSampleData: () =>
    set({
      audits: INITIAL_AUDIT_RECORDS,
      vendors: INITIAL_VENDORS,
      selectedPackage: SAMPLE_MEAL_PACKAGES[0],
      notification: { message: "State reset to default records.", type: "info" },
    }),
}));
