import { promises as fs } from "node:fs";
import path from "node:path";
import { draftMode } from "next/headers";

export type SiteConfig = {
  brand: string;
  logo: string;
  heroImage: string;
  whatsappNumber: string;
  phone: string;
  phoneLink: string;
  address: string;
  hours: string;
};

export type NavItem = { label: string; href: string };
export type Highlight = { title: string; desc: string };
export type Service = {
  name: string;
  summary: string;
  target: string;
  includes: string[];
  duration: string;
  price: string;
};
export type Faq = { q: string; a: string };
export type GalleryItem = { category: string; image: string; note: string };

export type SiteContent = {
  site: SiteConfig;
  navItems: NavItem[];
  highlights: Highlight[];
  services: Service[];
  faqs: Faq[];
  gallery: GalleryItem[];
};

const contentPath = path.join(process.cwd(), "data", "content.json");
const draftContentPath = path.join(process.cwd(), "data", "content.draft.json");
export type ContentVersion = "published" | "draft";

function getContentPath(version: ContentVersion) {
  return version === "draft" ? draftContentPath : contentPath;
}

export async function readSiteContent(version: ContentVersion = "published"): Promise<SiteContent> {
  let parsed: Partial<SiteContent> = {};
  try {
    const raw = await fs.readFile(getContentPath(version), "utf8");
    parsed = JSON.parse(raw) as Partial<SiteContent>;
  } catch {
    // Cloudflare Workers has no persistent local filesystem.
    // Fallback to bundled JSON so frontend pages can still render.
    const bundled =
      version === "draft"
        ? ((await import("../data/content.draft.json")).default as Partial<SiteContent>)
        : ((await import("../data/content.json")).default as Partial<SiteContent>);
    parsed = bundled;
  }
  const baseSite: SiteConfig = {
    brand: "Fai Detailing HK",
    logo: "/brand-logo.png",
    heroImage: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
    whatsappNumber: "85265711981",
    phone: "6571 1981",
    phoneLink: "+85265711981",
    address: "葵涌大連排道",
    hours: "星期一至日 10:00 - 20:00"
  };
  return {
    site: { ...baseSite, ...(parsed.site ?? {}) },
    navItems: parsed.navItems ?? [],
    highlights: parsed.highlights ?? [],
    services: parsed.services ?? [],
    faqs: parsed.faqs ?? [],
    gallery: parsed.gallery ?? []
  };
}

export async function readFrontendContent(): Promise<SiteContent> {
  const dm = await draftMode();
  return readSiteContent(dm.isEnabled ? "draft" : "published");
}

export async function writeSiteContent(content: SiteContent, version: ContentVersion = "published"): Promise<void> {
  try {
    await fs.writeFile(getContentPath(version), `${JSON.stringify(content, null, 2)}\n`, "utf8");
  } catch {
    throw new Error("This deployment target does not support local file writes. Use persistent storage (R2/D1/KV).");
  }
}

export async function publishDraftContent(): Promise<void> {
  const draft = await readSiteContent("draft");
  await writeSiteContent(draft, "published");
}

export function isAdminKeyValid(key: string | null): boolean {
  const expected = process.env.ADMIN_KEY ?? "fai-admin-1234";
  return Boolean(key && key === expected);
}
