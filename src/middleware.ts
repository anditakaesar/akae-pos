import { chain } from "./middlewares/chain";
import { withCookiesMiddleware } from "./middlewares/withCookiesMiddleware";
import { withCSRFTokenMiddleware } from "./middlewares/withCSRFTokenMiddleware";

export default chain([withCookiesMiddleware, withCSRFTokenMiddleware]);

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'],
}