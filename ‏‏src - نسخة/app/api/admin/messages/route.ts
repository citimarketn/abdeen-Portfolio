import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { withAdminAuth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { z } from "zod";

const MessageActionSchema = z.object({
  id: z.number().int().positive(),
  read: z.boolean().optional(),
  del: z.boolean().optional(),
});

async function handlePatch(req: NextRequest) {
  const body = await req.json();

  // Validate input
  const validationResult = MessageActionSchema.safeParse(body);
  if (!validationResult.success) {
    return NextResponse.json(
      { error: "بيانات غير صالحة", details: validationResult.error.flatten() },
      { status: 400 }
    );
  }

  const { id, read, del } = validationResult.data;

  if (del) {
    await db.delete(messages).where(eq(messages.id, id));
  } else if (read !== undefined) {
    await db.update(messages).set({ read }).where(eq(messages.id, id));
  }

  return NextResponse.json({ ok: true });
}

export const PATCH = withAdminAuth(async (req) => handlePatch(req));