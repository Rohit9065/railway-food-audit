import { NextResponse } from "next/server";
import { RailwayAuditService } from "@/backend-next/services/auditService";

/**
 * Route: GET /api/stats
 */

export async function GET() {
  try {
    const stats = await RailwayAuditService.getPlatformStats();
    return NextResponse.json({
      success: true,
      data: stats,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to compute stats" },
      { status: 500 }
    );
  }
}
