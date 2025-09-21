import { login } from "@/lib/directus";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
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