"use server";

import { revalidatePath } from "next/cache";
import { RailwayAuditService } from "@/backend-next/services/auditService";
import { AuditFormSchema } from "@/lib/validations/auditSchema";

// Server action for processing new passenger audit submissions
export async function submitAuditServerAction(formData) {
  try {
    const parsed = AuditFormSchema.safeParse(formData);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validation failed: " + parsed.error.issues.map((i) => i.message).join(", "),
      };
    }

    const data = parsed.data;

    let severity = "Low";
    if (data.foreignObject) {
      severity = "Critical";
    } else if (data.foulSmell || data.expiredFood || data.hygieneRating <= 2) {
      severity = "High";
    } else if (data.unsealedPackaging || data.undercooked || data.temperature === "Cold") {
      severity = "Medium";
    }

    const ticketId = `RAIL-AUD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newRecord = {
      id: ticketId,
      createdAt: new Date().toISOString(),
      packageInfo: {
        packageId: `PKG-${data.trainNumber}-${Date.now().toString().slice(-4)}`,
        trainNumber: data.trainNumber,
        trainName: data.trainName,
        pnrExample: data.pnr,
        coach: data.coach,
        seat: data.seat,
        vendorId: data.vendorId,
        vendorName: data.vendorName,
        kitchenLocation: "Central Railway Base Kitchen Hub",
        fssaiLicense: "10014011002233",
        batchNumber: data.batchNumber,
        packagedDate: new Date().toISOString().split("T")[0],
        packagedTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        mealType: data.mealType,
        category: data.category,
        menuItems: ["Official Approved IRCTC Packaged Meal"],
      },
      passengerName: data.passengerName,
      passengerPhone: data.passengerPhone,
      passengerEmail: data.passengerEmail,
      ratings: {
        overall: data.overallRating,
        hygiene: data.hygieneRating,
        taste: data.tasteRating,
        packaging: data.packagingRating,
        temperature: data.temperature,
      },
      hygieneIssues: {
        foreignObject: data.foreignObject,
        foreignObjectType: data.foreignObjectType,
        foulSmell: data.foulSmell,
        unsealedPackaging: data.unsealedPackaging,
        expiredFood: data.expiredFood,
        undercooked: data.undercooked,
        cleanlinessRating: data.hygieneRating,
      },
      comments: data.comments,
      evidenceImageUrl: data.evidenceImageUrl,
      status: severity === "Critical" ? "Under Review" : "Reported",
      severity,
      assignedInspector: "Inspector On-Duty (Northern/Western Railway)",
      penaltyAmount: 0,
      officialResolutionNotes: "Registered via RailAahar server action.",
      updatedAt: new Date().toISOString(),
    };

    const saved = await RailwayAuditService.createAudit(newRecord);

    revalidatePath("/admin/dashboard");
    revalidatePath("/passenger/track");

    return {
      success: true,
      ticket: saved,
      message: `Audit Ticket #${saved.id} successfully lodged.`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to process audit submission.",
    };
  }
}

// Server action for railway inspectors to update ticket resolution and levy fines
export async function updateAuditStatusServerAction(params) {
  try {
    const updated = await RailwayAuditService.updateAuditStatus(
      params.ticketId,
      params.status,
      params.officialNotes,
      params.penaltyINR,
      params.inspectorName
    );

    if (!updated) {
      return { success: false, error: "Audit ticket not found." };
    }

    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/analytics");
    revalidatePath("/admin/vendors");

    return {
      success: true,
      updatedRecord: updated,
      message: `Ticket #${params.ticketId} updated to ${params.status}.`,
    };
  } catch (error) {
    return { success: false, error: error.message || "Failed to update audit ticket status." };
  }
}
