import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip Next.js internals, the embedded Sanity Studio, API routes and files
  // with an extension (images, favicon, robots.txt…).
  matcher: "/((?!api|studio|_next|_vercel|.*\\..*).*)",
};
