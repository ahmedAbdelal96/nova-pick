import { NextResponse } from "next/server";

/**
 * POST /api/contact - Submit contact form
 */
export async function POST() {
  try {
    return NextResponse.json(
      {
        success: true,
        message:
          "NOVA-PICK does not collect website submissions. Please contact us directly by email or phone.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 },
    );
  }
}

/**
 * GET /api/contact - Get contact submissions (admin only)
 */
export async function GET() {
  return NextResponse.json({ submissions: [], total: 0, unreadCount: 0 });
}
