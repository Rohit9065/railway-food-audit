import { NextResponse } from "next/server";
import { RailwayAuditService } from "@/backend-next/services/auditService";
import { InspectorActionSchema } from "@/lib/validations/auditSchema";

// GET /api/audits/[ticketId] - Fetch individual complaint by ticket ID
export async function GET(request, { params }) {
  try {
    const { ticketId } = params;
    const audit = await RailwayAuditService.getAuditById(ticketId);

    if (!audit) {
      return NextResponse.json(
        { success: false, error: `Audit Ticket '${ticketId}' not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: audit });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Error retrieving audit" },
      { status: 500 }
    );
  }
}

// PATCH /api/audits/[ticketId] - Update complaint status, resolution notes, and vendor fine
export async function PATCH(request, { params }) {
  try {
    const { ticketId } = params;
    const body = await request.json();

    const parsed = InspectorActionSchema.safeParse({
      ...body,
      ticketId,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid payload", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { status, officialNotes, penaltyAmount, inspectorName } = parsed.data;

    const updated = await RailwayAuditService.updateAuditStatus(
      ticketId,
      status,
      officialNotes,
      penaltyAmount,
      inspectorName
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: `Audit Ticket '${ticketId}' not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Audit Ticket ${ticketId} updated to ${status}.`,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update audit" },
      { status: 500 }
    );
  }
}
