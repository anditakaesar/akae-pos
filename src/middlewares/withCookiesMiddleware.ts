import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { CustomMiddleware } from "./chain";

export function withCookiesMiddleware(next: CustomMiddleware): CustomMiddleware {
  return async (request: NextRequest, event: NextFetchEvent, response: NextResponse) => {
    const token = request.cookies.get("access_token")?.value;
    console.log("COOKIES_TOKEN", token);

    // Protect /dashboard 
    if (request.nextUrl.pathname.startsWith("/dashboard")) {
      if (!token) {
        const url = new URL("/login", request.url);
        url.searchParams.set("next", request.nextUrl.pathname); // return-to param
        return NextResponse.redirect(url);
      }
    }

    // Prevent logged-in users from visiting /login
    if (request.nextUrl.pathname.startsWith("/login")) {
      if (token) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    return next(request, event, response); // 👈 continue the chain
  };
}
