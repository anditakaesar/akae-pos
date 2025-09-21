import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { CustomMiddleware } from "./chain";

export function withCSRFTokenMiddleware(next: CustomMiddleware): CustomMiddleware {
  return async (request: NextRequest, event: NextFetchEvent, response: NextResponse) => {
    // set cookie for csrf_token on /login
    const res = response ?? NextResponse.next();

    if (request.nextUrl.pathname.startsWith("/login")) {
      const token = self.crypto.randomUUID();

      res.cookies.set("csrf_token", token, {
        sameSite: "strict",
        secure: true,
      })
    }

    return next(request, event, res);
  };
}
