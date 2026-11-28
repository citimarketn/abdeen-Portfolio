import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { seedIfEmpty } from "@/lib/data";
import { moderateRateLimiter } from "@/lib/rate-limiter";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2).max(100).regex(/^[\p{L}\s\-'.]+$/u, "اسم غير صالح"),
  email: z.string().email("بريد إلكتروني غير صالح"),
  subject: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
});

export async function POST(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = moderateRateLimiter(req);
  if (rateLimitResponse) return rateLimitResponse;

  await seedIfEmpty();

  const body = await req.json();

  // Validate and sanitize input
  const validationResult = ContactSchema.safeParse(body);
  if (!validationResult.success) {
    return NextResponse.json(
      { error: "بيانات غير صالحة", details: validationResult.error.flatten() },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = validationResult.data;

  // Sanitize inputs (remove potential XSS)
  const sanitizedName = name.replace(/[<>]/g, "");
  const sanitizedSubject = subject?.replace(/[<>]/g, "") || "";
  const sanitizedMessage = message.replace(/[<>]/g, "");

  await db.insert(messages).values({
    name: sanitizedName,
    email: email.toLowerCase(),
    subject: sanitizedSubject,
    message: sanitizedMessage,
  });

  return NextResponse.json({ ok: true });
}