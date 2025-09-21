import { login } from "@/lib/directus";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const csrfHeader = req.headers.get("X-CSRF-Token");
  const cookieStore = await cookies();
  const csrfCookie = cookieStore.get("csrf_token")?.value;

  if (!csrfHeader || csrfHeader !== csrfCookie) {
    return NextResponse.json({ "message": "forbidden" }, { status: 403 });
  }

  const { email, password } = await req.json();
  const loginRes = await login(email, password);

  const res = NextResponse.json({ok: true});

  const cookieBase = {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
  };

  res.cookies.set("access_token", loginRes.token, {
    ...cookieBase,
    maxAge: Math.min(900, 3600),
  })

  return res
}