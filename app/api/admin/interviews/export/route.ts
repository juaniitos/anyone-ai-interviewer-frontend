import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { exportAdminInterviews } from "@/lib/api";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("admin_access_token")?.value;

  if (!accessToken) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const searchParams = request.nextUrl.searchParams;

  try {
    const blob = await exportAdminInterviews(accessToken, {
      status: searchParams.get("status") || undefined,
      role: searchParams.get("role") || undefined,
      search: searchParams.get("search") || undefined,
      scoreMin: searchParams.get("scoreMin") ? Number(searchParams.get("scoreMin")) : undefined,
      scoreMax: searchParams.get("scoreMax") ? Number(searchParams.get("scoreMax")) : undefined,
    });

    const arrayBuffer = await blob.arrayBuffer();
    return new NextResponse(arrayBuffer, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="interviews-export.csv"',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not export interview data.";
    if (message.includes("401") || message.includes("403") || message.toLowerCase().includes("invalid token")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    return NextResponse.json({ detail: message }, { status: 500 });
  }
}
