import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { CustomMiddleware } from "./chain";
import CONSTANTS from "@/lib/constants";
import { restoreToken } from "@/lib/directus";

export function withAuthMiddleware(middleware: CustomMiddleware): CustomMiddleware {
  return async (request: NextRequest, event: NextFetchEvent, response: NextResponse) => {
    restoreToken();
    const token = localStorage.getItem(CONSTANTS.COOKIES.DIRECTUS_TOKEN);

    if (!token) {
      return NextResponse.redirect(CONSTANTS.ROUTES.LOGIN);
    }

    return middleware(request, event, response);
  }
}