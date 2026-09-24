import { promises as fs } from "fs";
import path from "path";
import type { Inquiry, SiteContent } from "@/lib/types";

import { SITES, type SiteId } from "@/lib/sites";
export { SITES, type SiteId } from "@/lib/sites";

const getPath = (locale: string, site: string = "halilcetin") => {
  const prefix = site === "elifay" ? "elifay." : "";
  return path.join(process.cwd(), "data", `${prefix}content.${locale}.json`);
};

const getInquiriesPath = (site: string = "halilcetin") => {
  const prefix = site === "elifay" ? "elifay." : "";
  return path.join(process.cwd(), "data", `${prefix}inquiries.json`);
};

export async function getContent(locale: string = "tr", site: string = "halilcetin"): Promise<SiteContent> {
  const targetPath = getPath(locale, site);
  try {
    const raw = await fs.readFile(targetPath, "utf8");
    return JSON.parse(raw) as SiteContent;
  } catch (e) {
    try {
      const raw = await fs.readFile(getPath("tr", site), "utf8");
      return JSON.parse(raw) as SiteContent;
    } catch {
      const raw = await fs.readFile(getPath("tr", "halilcetin"), "utf8");
      return JSON.parse(raw) as SiteContent;
    }
  }
}

export async function saveContent(content: SiteContent, locale: string = "tr", site: string = "halilcetin") {
  await fs.writeFile(getPath(locale, site), JSON.stringify(content, null, 2), "utf8");
}

export async function getInquiries(site: string = "halilcetin"): Promise<Inquiry[]> {
  try {
    const raw = await fs.readFile(getInquiriesPath(site), "utf8");
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

export async function addInquiry(inquiry: Inquiry, site: string = "halilcetin") {
  const list = await getInquiries(site);
  list.unshift(inquiry);
  await fs.writeFile(getInquiriesPath(site), JSON.stringify(list, null, 2), "utf8");
}

export async function updateInquiry(id: string, updates: Partial<Inquiry>, site: string = "halilcetin") {
  const list = await getInquiries(site);
  const index = list.findIndex(i => i.id === id);
  if (index !== -1) {
    list[index] = { ...list[index], ...updates };
    await fs.writeFile(getInquiriesPath(site), JSON.stringify(list, null, 2), "utf8");
  }
}

export async function deleteInquiry(id: string, site: string = "halilcetin") {
  const list = await getInquiries(site);
  const filtered = list.filter(i => i.id !== id);
  await fs.writeFile(getInquiriesPath(site), JSON.stringify(filtered, null, 2), "utf8");
}
