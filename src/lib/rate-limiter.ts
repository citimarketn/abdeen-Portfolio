import { NextRequest, NextResponse } from "next/server";

// In-memory store for rate limiting (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Max requests per window
  message?: string; // Custom error message
}

const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 30, // 30 requests per minute
  message: "تم تجاوز عدد الطلبات المسموح به. يرجى المحاولة لاحقاً.",
};

/**
 * Extract client identifier from request
 */
function getClientId(req: NextRequest): string {
  // Use IP address as identifier
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "unknown";
  return ip;
}

/**
 * Clean up expired entries from store
 */
function cleanupStore(): void {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (value.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Check and update rate limit for a client
 */
export function checkRateLimit(
  req: NextRequest,
  config: Partial<RateLimitConfig> = {}
): { allowed: boolean; remaining: number; resetTime: number } {
  const { windowMs, maxRequests } = { ...DEFAULT_CONFIG, ...config };
  const clientId = getClientId(req);
  const now = Date.now();

  // Cleanup expired entries periodically
  if (rateLimitStore.size > 1000) {
    cleanupStore();
  }

  const record = rateLimitStore.get(clientId);

  if (!record || record.resetTime < now) {
    // First request or window expired
    rateLimitStore.set(clientId, {
      count: 1,
      resetTime: now + windowMs,
    });
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
  }

  if (record.count >= maxRequests) {
    // Rate limit exceeded
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  // Increment count
  record.count++;
  return { allowed: true, remaining: maxRequests - record.count, resetTime: record.resetTime };
}

/**
 * Create rate limiter middleware for API routes
 */
export function createRateLimiter(config: Partial<RateLimitConfig> = {}) {
  return function rateLimiter(req: NextRequest): NextResponse | null {
    const result = checkRateLimit(req, config);

    const headers = new Headers();
    headers.set("X-RateLimit-Limit", config.maxRequests?.toString() || DEFAULT_CONFIG.maxRequests.toString());
    headers.set("X-RateLimit-Remaining", result.remaining.toString());
    headers.set("X-RateLimit-Reset", Math.ceil(result.resetTime / 1000).toString());

    if (!result.allowed) {
      return new NextResponse(
        JSON.stringify({ error: config.message || DEFAULT_CONFIG.message }),
        {
          status: 429,
          headers,
        }
      );
    }

    return null; // Continue to handler
  };
}

/**
 * Strict rate limiter for sensitive operations (login, mutations)
 * More lenient for legitimate use while still protecting against brute force
 */
export const strictRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 15, // Increased from 5 to 15 requests per 15 minutes for legitimate use
  message: "عدد محاولات تسجيل الدخول تجاوز الحد المسموح. يرجى الانتظار 15 دقيقة.",
});

/**
 * Create rate limiter that redirects to login page with error instead of returning JSON
 * This provides a better UX for browser-based auth flows
 */
export function createRateLimiterWithRedirect(
  config: Partial<RateLimitConfig> = {},
  redirectUrl: string = "/admin/login"
) {
  return function rateLimiter(req: NextRequest): NextResponse | null {
    const result = checkRateLimit(req, config);

    const headers = new Headers();
    headers.set("X-RateLimit-Limit", config.maxRequests?.toString() || DEFAULT_CONFIG.maxRequests.toString());
    headers.set("X-RateLimit-Remaining", result.remaining.toString());
    headers.set("X-RateLimit-Reset", Math.ceil(result.resetTime / 1000).toString());

    if (!result.allowed) {
      // Redirect to login page with rate limit error instead of returning raw JSON
      const url = new URL(redirectUrl, req.url);
      url.searchParams.set("error", "rate_limited");
      url.searchParams.set("retry_after", Math.ceil((result.resetTime - Date.now()) / 1000 / 60).toString());
      return NextResponse.redirect(url, { headers });
    }

    return null; // Continue to handler
  };
}

/**
 * Strict rate limiter with redirect for auth endpoints (better UX)
 */
export const strictRateLimiterWithRedirect = createRateLimiterWithRedirect({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 15, // 15 requests per 15 minutes
  message: "عدد محاولات تسجيل الدخول تجاوز الحد المسموح. يرجى الانتظار 15 دقيقة.",
}, "/admin/login");

/**
 * Moderate rate limiter for API reads
 */
export const moderateRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 60, // 60 requests per minute
  message: "تم تجاوز عدد الطلبات. يرجى المحاولة لاحقاً.",
});

/**
 * Lenient rate limiter for general API
 */
export const lenientRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 120, // 120 requests per minute
  message: "تم تجاوز عدد الطلبات. يرجى المحاولة لاحقاً.",
});