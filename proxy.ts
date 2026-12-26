import { NextResponse, type NextRequest } from "next/server";
import { hasCrmAccess } from "@/lib/crm-auth";

export function proxy(request: NextRequest) {
  const password = process.env.CRM_PASSWORD;
  const access = hasCrmAccess(request.headers.get("authorization"), password);
  const response = access
    ? NextResponse.next()
    : new NextResponse(
        password
          ? "Sign in to Faith Hill Holdings CRM to view leads."
          : "CRM access is not configured.",
        {
          status: password ? 401 : 503,
          headers: password
            ? {
                "WWW-Authenticate":
                  'Basic realm="Faith Hill Holdings CRM", charset="UTF-8"',
              }
            : {},
        },
      );
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
