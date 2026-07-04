import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Simple in-memory cache for development rate limiting
// Note: In serverless environments, this will reset on container cold starts,
// but it is a robust first line of defense for development and local servers.
interface RateLimitTracker {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitTracker>();

const LIMIT = 10; // Max requests
const WINDOW_MS = 60 * 1000; // 1 minute window

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only apply rate limiting to public backend endpoints
  if (pathname.startsWith("/api/contact") || pathname.startsWith("/api/ai/jobs")) {
    const rawIp = request.headers.get("x-forwarded-for")?.split(",")[0] || request.headers.get("x-real-ip") || "127.0.0.1";
    const ip = rawIp.trim();
    const key = `${ip}:${pathname}`;

    const now = Date.now();
    const tracker = rateLimitMap.get(key);

    if (!tracker) {
      // First request
      rateLimitMap.set(key, { count: 1, resetTime: now + WINDOW_MS });
    } else if (now > tracker.resetTime) {
      // Window expired, reset window
      rateLimitMap.set(key, { count: 1, resetTime: now + WINDOW_MS });
    } else {
      // Within window, increment count
      tracker.count += 1;
      if (tracker.count > LIMIT) {
        return new NextResponse(
          JSON.stringify({
            error: "Too many requests. Please try again later.",
          }),
          {
            status: 429,
            headers: {
              "Content-Type": "application/json",
              "Retry-After": Math.ceil((tracker.resetTime - now) / 1000).toString(),
            },
          }
        );
      }
    }
  }

  return NextResponse.next();
}

// Configure middleware matcher
export const config = {
  matcher: ["/api/:path*"],
};
