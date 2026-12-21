import { NextResponse } from "next/server";
import { isQuanTriAuthenticated } from "@/lib/quan-tri-auth";
import { getQuanTriDashboardData } from "@/lib/quan-tri-data-loader";

export async function GET() {
  const authenticated = await isQuanTriAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Chưa đăng nhập cổng Quản trị KHOATOM." },
      { status: 401 },
    );
  }

  return NextResponse.json(getQuanTriDashboardData(), {
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}
