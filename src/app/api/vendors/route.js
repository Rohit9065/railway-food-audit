import { NextResponse } from "next/server";
import { RailwayAuditService } from "@/backend-next/services/auditService";

/**
 * Route: GET /api/vendors
 */

export async function GET() {
  try {
    const vendors = await RailwayAuditService.getVendors();
    return NextResponse.json({
      success: true,
      count: vendors.length,
      data: vendors,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch vendors" },
      { status: 500 }
    );
  }
}
