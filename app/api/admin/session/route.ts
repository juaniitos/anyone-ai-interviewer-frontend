import { NextRequest, NextResponse } from "next/server";

import { loginAdmin } from "@/lib/api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export async function POST(request: NextRequest) {
  try {
    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return NextResponse.json(
        { detail: "Email and password are required." },
        { status: 400 },
      );
    }

    const tokens = await loginAdmin(email, password);
    const response = NextResponse.json({ ok: true });
    response.cookies.set("admin_access_token", tokens.access_token, COOKIE_OPTIONS);
    response.cookies.set("admin_refresh_token", tokens.refresh_token, COOKIE_OPTIONS);
    response.cookies.set("admin_email", email, {
      ...COOKIE_OPTIONS,
      httpOnly: false,
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        detail:
          error instanceof Error
            ? error.message
            : "Could not authenticate with the backend.",
      },
      { status: 401 },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  for (const name of ["admin_access_token", "admin_refresh_token", "admin_email"]) {
    response.cookies.set(name, "", {
      ...COOKIE_OPTIONS,
      httpOnly: name !== "admin_email",
      maxAge: 0,
      expires: new Date(0),
    });
  }
  return response;
}
