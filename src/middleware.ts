import { chain } from "./middlewares/chain";
import { withCookiesMiddleware } from "./middlewares/withCookiesMiddleware";

export default chain([withCookiesMiddleware]);

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'],
}