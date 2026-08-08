import { NextRequest, NextResponse } from "next/server";

// Runs before every matched request reaches a page or Route Handler — the
// same role as an ASP.NET Core middleware in the request pipeline (logging,
// auth checks, redirects, header rewriting). Formerly called "middleware.ts";
// Next.js 16 renamed the file/export to "proxy" but the concept is the same.
// It runs on the Edge runtime, so keep it lightweight: no database calls
// here, just fast decisions.
export function proxy(request: NextRequest) {
  console.log(`[proxy] ${request.method} ${request.nextUrl.pathname}`);
  return NextResponse.next();
}

// Restrict which paths run this proxy, similar to app.UseWhen(...) or
// mapping middleware to a specific route prefix.
export const config = {
  matcher: ["/", "/api/:path*"],
};
