import { logout } from "@/lib/directus";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.set("session", "", { maxAge: -1, path: "/" });
  cookieStore.set("csrf_token", "", { maxAge: -1, path: "/" });
  cookieStore.set("access_token", "", { maxAge: -1, path: "/" });
  await logout()

  return NextResponse.json({ success: true }, { status: 200 });
}