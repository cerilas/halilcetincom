"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function saveSiteSettings(formData: FormData) {
  try {
    const cookieStore = await cookies();
    const site = (formData.get("site") as string) || cookieStore.get("admin_current_site")?.value || "halilcetin";
    const settingsId = site === "elifay" ? "elifay" : "default";

    const gold = formData.get("gold") as string;
    const goldSoft = formData.get("goldSoft") as string;
    const background = formData.get("background") as string;
    const foreground = formData.get("foreground") as string;

    const themeConfig = JSON.stringify({
      gold: gold || (site === "elifay" ? "#c2a582" : "#4875a1"),
      goldSoft: goldSoft || (site === "elifay" ? "#d8bb91" : "#6e5e52"),
      background: background || "#fafafa",
      foreground: foreground || "#202121",
    });

    await prisma.siteSettings.upsert({
      where: { id: settingsId },
      update: { themeConfig },
      create: { id: settingsId, themeConfig },
    });

    revalidatePath("/", "layout");
    revalidatePath("/yonetim/ayarlar");
    
    return { success: true };
  } catch (error) {
    console.error("Error saving site settings:", error);
    return { success: false, error: "Ayarlar kaydedilemedi" };
  }
}
