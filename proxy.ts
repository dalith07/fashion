import createMiddleware from "next-intl/middleware";
import { auth } from "@/auth";
import { routing } from "@/i18n/routing";

import {
  apiAuthPrefix,
  authRoutes,
  publicRoutes,
  DEFAULT_LOGIN_REDIRECT,
} from "@/route";

const intlMiddleware = createMiddleware(routing);

export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;

  // Run next-intl middleware first
  const intlResponse = intlMiddleware(req);

  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;

  // remove locale from pathname
  const pathnameWithoutLocale = pathname.replace(/^\/(en|fr|ar)/, "") || "/";

  const isApiAuthRoute = pathnameWithoutLocale.startsWith(apiAuthPrefix);

  const isUploadThingRoute =
    pathnameWithoutLocale.startsWith("/api/uploadthing");

  const isPublicRoute = publicRoutes.includes(pathnameWithoutLocale);

  const isAuthRoute = authRoutes.includes(pathnameWithoutLocale);

  if (isApiAuthRoute) return intlResponse;

  if (isUploadThingRoute) return intlResponse;

  // Already logged in
  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(
        new URL(`/${req.nextUrl.locale}${DEFAULT_LOGIN_REDIRECT}`, nextUrl),
      );
    }

    return intlResponse;
  }

  // ADMIN ONLY
  if (pathnameWithoutLocale.startsWith("/dashboard")) {
    if (!isLoggedIn) {
      return Response.redirect(
        new URL(`/${req.nextUrl.locale}/auth/login`, nextUrl),
      );
    }

    if (role !== "ADMIN") {
      return Response.redirect(new URL(`/${req.nextUrl.locale}`, nextUrl));
    }
  }

  // Protected routes
  if (!isLoggedIn && !isPublicRoute) {
    return Response.redirect(
      new URL(`/${req.nextUrl.locale}/auth/login`, nextUrl),
    );
  }

  return intlResponse;
});

// export const config = {
//   matcher: ["/", "/(en|fr|ar)/:path*", "/((?!_next|.*\\..*).*)"],
// };

export const config = {
  matcher: ["/", "/(en|fr|ar)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
