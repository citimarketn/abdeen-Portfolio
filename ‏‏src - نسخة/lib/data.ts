import { db } from "@/db";
import { settings, skills, services, partners, galleryItems, socialLinks, customSections } from "@/db/schema";
import { asc } from "drizzle-orm";
import { DEFAULT_SETTINGS, DEFAULT_SKILLS, DEFAULT_SERVICES, DEFAULT_PARTNERS, DEFAULT_GALLERY, DEFAULT_SOCIALS, DEFAULT_CUSTOM } from "./defaults";

export type SectionConfig = { id: string; title: string; visible: boolean; order: number };

let seedPromise: Promise<void> | null = null;

export async function seedIfEmpty() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    try {
      const existing = await db.select().from(settings).limit(1);
      if (existing.length > 0) return;
      for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
        await db.insert(settings).values({ key: k, value: v }).onConflictDoNothing();
      }
      const sk = await db.select().from(skills).limit(1);
      if (!sk.length) for (const s of DEFAULT_SKILLS) await db.insert(skills).values(s);
      const sv = await db.select().from(services).limit(1);
      if (!sv.length) for (const s of DEFAULT_SERVICES) await db.insert(services).values(s);
      const pa = await db.select().from(partners).limit(1);
      if (!pa.length) for (const p of DEFAULT_PARTNERS) await db.insert(partners).values(p);
      const ga = await db.select().from(galleryItems).limit(1);
      if (!ga.length) for (const g of DEFAULT_GALLERY) await db.insert(galleryItems).values(g);
      const so = await db.select().from(socialLinks).limit(1);
      if (!so.length) for (const s of DEFAULT_SOCIALS) await db.insert(socialLinks).values(s);
      const cu = await db.select().from(customSections).limit(1);
      if (!cu.length) for (const c of DEFAULT_CUSTOM) await db.insert(customSections).values(c);
    } catch (e) {
      console.error("seed error", e);
    }
  })();
  return seedPromise;
}

export async function getSiteData() {
  await seedIfEmpty();
  const settingsRows = await db.select().from(settings);
  const map: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const r of settingsRows) map[r.key] = r.value;

  let sections: SectionConfig[] = [];
  try { sections = JSON.parse(map.sections_config || "[]"); } catch { sections = []; }
  if (!sections.length) sections = JSON.parse(DEFAULT_SETTINGS.sections_config);

  const [skillsRows, servicesRows, partnersRows, galleryRows, socialsRows, customRows] = await Promise.all([
    db.select().from(skills).orderBy(asc(skills.sortOrder)),
    db.select().from(services).orderBy(asc(services.sortOrder)),
    db.select().from(partners).orderBy(asc(partners.sortOrder)),
    db.select().from(galleryItems).orderBy(asc(galleryItems.sortOrder)),
    db.select().from(socialLinks).orderBy(asc(socialLinks.sortOrder)),
    db.select().from(customSections).orderBy(asc(customSections.sortOrder)),
  ]);

  return {
    settings: map,
    sections,
    skills: skillsRows.length ? skillsRows : DEFAULT_SKILLS,
    services: servicesRows.length ? servicesRows : DEFAULT_SERVICES,
    partners: partnersRows.length ? partnersRows : DEFAULT_PARTNERS,
    gallery: galleryRows.length ? galleryRows : DEFAULT_GALLERY,
    socials: socialsRows.length ? socialsRows : DEFAULT_SOCIALS,
    customSections: customRows.length ? customRows : DEFAULT_CUSTOM,
  };
}
