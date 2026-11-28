import { auth } from "@/lib/auth-config";
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";

export const OWNER_UID = "B5wfm0vbc8fU1uNeKjK67Ai1prs1";
export const OWNER_EMAIL = process.env.OWNER_EMAIL || "";

/**
 * Check if the current session belongs to the owner
 * This verifies both the UID and email match the owner
 */
export async function isOwner(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id || !session?.user?.email) {
    return false;
  }
  return session.user.id === OWNER_UID && session.user.email === OWNER_EMAIL;
}

/**
 * Check if user is authenticated (has any valid session)
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await auth();
  return !!session?.user;
}

/**
 * Get the current session
 */
export async function getSession() {
  return await auth();
}

/**
 * Middleware helper to protect admin API routes
 * Returns the session if valid owner, otherwise throws 401/403
 */
export async function requireAdminAuth(): Promise<{ user: { id: string; email: string } }> {
  const session = await auth();

  if (!session?.user?.id || !session?.user?.email) {
    throw new Error("UNAUTHORIZED: No valid session");
  }

  if (session.user.id !== OWNER_UID || session.user.email !== OWNER_EMAIL) {
    throw new Error("FORBIDDEN: Admin access restricted to owner only");
  }

  return {
    user: {
      id: session.user.id,
      email: session.user.email,
    },
  };
}

/**
 * Wrapper for admin API routes to enforce authentication
 */
export function withAdminAuth<T extends any[]>(
  handler: (req: NextRequest, user: { id: string; email: string }, ...args: T) => Promise<NextResponse>
) {
  return async (req: NextRequest, ...args: T): Promise<NextResponse> => {
    try {
      const { user } = await requireAdminAuth();
      return await handler(req, user, ...args);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.startsWith("UNAUTHORIZED")) {
          return NextResponse.json({ error: "غير مصرح: يرجى تسجيل الدخول" }, { status: 401 });
        }
        if (error.message.startsWith("FORBIDDEN")) {
          return NextResponse.json({ error: "ممنوع: صلاحية الإدارة مقصورة على المالك فقط" }, { status: 403 });
        }
      }
      return NextResponse.json({ error: "خطأ في المصادقة" }, { status: 500 });
    }
  };
}

/**
 * Client-side helper to check if current user is owner
 * Uses the session from useSession hook
 */
export function isOwnerClient(session: any): boolean {
  if (!session?.user?.id || !session?.user?.email) return false;
  return session.user.id === OWNER_UID && session.user.email === OWNER_EMAIL;
}