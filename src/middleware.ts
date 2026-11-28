import { auth } from "@/lib/auth-config";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { strictRateLimiter, moderateRateLimiter } from "@/lib/rate-limiter";
import { OWNER_UID, OWNER_EMAIL } from "@/lib/auth";

// Force Node.js runtime for database access (DrizzleAdapter requires Node.js)
export const runtime = "nodejs";

export async function middleware(request: NextRequest) {
  // Apply strict rate limiting to auth endpoints
  if (request.nextUrl.pathname.startsWith("/api/auth/")) {
    const rateLimitResponse = strictRateLimiter(request);
    if (rateLimitResponse) return rateLimitResponse;
  }

  // Apply moderate rate limiting to API routes
  if (request.nextUrl.pathname.startsWith("/api/")) {
    const rateLimitResponse = moderateRateLimiter(request);
    if (rateLimitResponse) return rateLimitResponse;
  }

  // Protect admin routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const session = await auth();

    // Allow access to login page
    if (request.nextUrl.pathname === "/admin/login") {
      // If already authenticated and is owner, redirect to admin
      if (session?.user?.id && session?.user?.email) {
        if (session.user.id === OWNER_UID && session.user.email === OWNER_EMAIL) {
          return NextResponse.redirect(new URL("/admin", request.url));
        }
      }
      return NextResponse.next();
    }

    // Check authentication for all other admin routes
    if (!session?.user?.id || !session?.user?.email) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    // Verify owner
    if (session.user.id !== OWNER_UID || session.user.email !== OWNER_EMAIL) {
      return NextResponse.redirect(new URL("/admin/login?error=unauthorized", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};