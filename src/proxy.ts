import { NextResponse, type NextRequest } from "next/server";
import { adminConfigured, SESSION_COOKIE, verifySessionValue } from "@/lib/auth/session";

/**
 * Guards the admin dashboard and admin APIs.
 * - No ADMIN_USERNAME / ADMIN_PASSWORD set → the admin area does not exist (404).
 * - No valid session → pages redirect to /admin/login, APIs answer 401.
 * Server actions re-check the session too (requireAdmin), this is the first gate.
 */
export async function proxy(request: NextRequest) {
  if (!adminConfigured()) return new NextResponse("Not found", { status: 404 });

  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const ok = await verifySessionValue(request.cookies.get(SESSION_COOKIE)?.value);

  if (!ok && !isLogin) {
    if (pathname.startsWith("/api/")) return new NextResponse("Unauthorized", { status: 401 });
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (ok && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
