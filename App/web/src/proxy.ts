import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Optimistic redirect only (cookie presence). Every protected page also verifies the
 * session on the server via requireSession(); never rely on this check for authorization.
 */
export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/inicio/:path*", "/ruta/:path*", "/boveda/:path*", "/marketplace/:path*", "/perfil/:path*", "/conecta-muse/:path*", "/onboarding/:path*", "/playground/:path*"],
};
