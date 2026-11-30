import { NextResponse } from "next/server";
import { RailwayAuditService } from "@/backend-next/services/auditService";
import { AuditFormSchema } from "@/lib/validations/auditSchema";

// GET /api/audits - Query complaints with optional severity, status, vendor, or PNR
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const severity = searchParams.get("severity") || undefined;
    const status = searchParams.get("status") || undefined;
    const vendorId = searchParams.get("vendorId") || undefined;
    const pnr = searchParams.get("pnr");

    if (pnr) {
      const recordsByPnr = await RailwayAuditService.getAuditsByPnr(pnr);
      return NextResponse.json({
        success: true,
        count: recordsByPnr.length,
        data: recordsByPnr,
      });
    }

    const audits = await RailwayAuditService.getAudits({ severity, status, vendorId });

    return NextResponse.json({
      success: true,
      count: audits.length,
      data: audits,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch audits" },
      { status: 500 }
    );
  }
}

// POST /api/audits - Create new audit complaint
export async function POST(request) {
  try {
    const body = await request.json();

    const validation = AuditFormSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: validation.error.format(),
        },
        { status: 400 }
      );
    }

    const data = validation.data;
    const ticketId = `RAIL-AUD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    let severity = "Low";
    if (data.foreignObject) {
      severity = "Critical";
    } else if (data.foulSmell || data.expiredFood || data.hygieneRating <= 2) {
      severity = "High";
    } else if (data.unsealedPackaging || data.undercooked || data.temperature === "Cold") {
      severity = "Medium";
    }

    const newAudit = await RailwayAuditService.createAudit({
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
        kitchenLocation: "Authorized Base Hub",
        fssaiLicense: "10014011002233",
        batchNumber: data.batchNumber,
        packagedDate: new Date().toISOString().split("T")[0],
        packagedTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        mealType: data.mealType,
        category: data.category,
        menuItems: ["Official Approved IRCTC Meal Pack"],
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
      officialResolutionNotes: "Logged via REST API.",
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Audit record created successfully",
        data: newAudit,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to process request" },
      { status: 500 }
    );
  }
}
