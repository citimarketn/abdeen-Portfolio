import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { settings, skills, services, partners, galleryItems, socialLinks, customSections, messages } from "@/db/schema";
import { withAdminAuth } from "@/lib/auth";
import { getSiteData } from "@/lib/data";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";

// Validation schemas for input sanitization
const SettingsSchema = z.record(z.string(), z.string().max(5000));
const SkillSchema = z.object({
  name: z.string().min(1).max(100),
  level: z.number().int().min(0).max(100),
  icon: z.string().max(50),
  description: z.string().max(500).optional(),
  sortOrder: z.number().int().min(0).optional(),
});
const ServiceSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(2000),
  imageUrl: z.string().url().optional().or(z.literal("")),
  icon: z.string().max(50),
  sortOrder: z.number().int().min(0).optional(),
});
const PartnerSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(2000),
  logoUrl: z.string().url().optional().or(z.literal("")),
  website: z.string().url().optional().or(z.literal("")),
  facebook: z.string().url().optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
  sortOrder: z.number().int().min(0).optional(),
});
const GallerySchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(2000),
  url: z.string().url(),
  type: z.enum(["image", "video"]),
  category: z.string().max(50),
  sortOrder: z.number().int().min(0).optional(),
});
const SocialSchema = z.object({
  platform: z.string().max(50),
  label: z.string().min(1).max(100),
  url: z.string().url(),
  sortOrder: z.number().int().min(0).optional(),
});
const CustomSectionSchema = z.object({
  title: z.string().min(1).max(100),
  subtitle: z.string().max(200).optional(),
  content: z.string().max(10000),
  imageUrl: z.string().url().optional().or(z.literal("")),
  layout: z.enum(["text", "image", "cards"]),
  visible: z.boolean(),
  sortOrder: z.number().int().min(0).optional(),
});

const DataPayloadSchema = z.object({
  settings: SettingsSchema.optional(),
  skills: z.array(SkillSchema).optional(),
  services: z.array(ServiceSchema).optional(),
  partners: z.array(PartnerSchema).optional(),
  gallery: z.array(GallerySchema).optional(),
  socials: z.array(SocialSchema).optional(),
  customSections: z.array(CustomSectionSchema).optional(),
});

async function handleGet() {
  const data = await getSiteData();
  const msgs = await db.select().from(messages).orderBy(desc(messages.createdAt));
  return NextResponse.json({ ...data, messages: msgs });
}

async function handlePut(req: NextRequest) {
  const body = await req.json();

  // Validate and sanitize input
  const validationResult = DataPayloadSchema.safeParse(body);
  if (!validationResult.success) {
    return NextResponse.json(
      { error: "بيانات غير صالحة", details: validationResult.error.flatten() },
      { status: 400 }
    );
  }

  const validatedData = validationResult.data;

  if (validatedData.settings) {
    for (const [k, v] of Object.entries(validatedData.settings)) {
      const val = String(v ?? "").slice(0, 5000); // Limit length
      const existing = await db.select().from(settings).where(eq(settings.key, k)).limit(1);
      if (existing.length) await db.update(settings).set({ value: val }).where(eq(settings.key, k));
      else await db.insert(settings).values({ key: k, value: val });
    }
  }

  const replaceTable = async (table: any, rows: any[], fields: string[]) => {
    if (!Array.isArray(rows)) return;
    await db.delete(table);
    for (const r of rows) {
      const obj: any = {};
      for (const f of fields) {
        const value = r[f];
        if (value !== undefined) {
          // Sanitize string fields
          if (typeof value === "string") {
            obj[f] = value.slice(0, 10000); // Reasonable limit
          } else {
            obj[f] = value;
          }
        }
      }
      // Set defaults for required fields
      if (obj.visible === undefined) obj.visible = true;
      if (obj.level === undefined) obj.level = 0;
      if (obj.sortOrder === undefined) obj.sortOrder = 0;
      await db.insert(table).values(obj);
    }
  };

  if (validatedData.skills) await replaceTable(skills, validatedData.skills, ["name", "level", "icon", "description", "sortOrder"]);
  if (validatedData.services) await replaceTable(services, validatedData.services, ["title", "description", "imageUrl", "icon", "sortOrder"]);
  if (validatedData.partners) await replaceTable(partners, validatedData.partners, ["name", "description", "logoUrl", "website", "facebook", "instagram", "sortOrder"]);
  if (validatedData.gallery) await replaceTable(galleryItems, validatedData.gallery, ["title", "description", "url", "type", "category", "sortOrder"]);
  if (validatedData.socials) await replaceTable(socialLinks, validatedData.socials, ["platform", "label", "url", "sortOrder"]);
  if (validatedData.customSections) await replaceTable(customSections, validatedData.customSections, ["title", "subtitle", "content", "imageUrl", "layout", "visible", "sortOrder"]);

  return NextResponse.json({ ok: true });
}

export const GET = withAdminAuth(async () => handleGet());
export const PUT = withAdminAuth(async (req) => handlePut(req));