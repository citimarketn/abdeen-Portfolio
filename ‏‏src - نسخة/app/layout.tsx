import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { getSiteData } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getSiteData();
    return {
      title: data.settings.seo_title,
      description: data.settings.seo_description,
      keywords: data.settings.seo_keywords,
    };
  } catch {
    return { title: "عابدين علي | Mazhar Ali Abdeen", description: "بورتفوليو عابدين علي" };
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
