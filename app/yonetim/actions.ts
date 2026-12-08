"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { updateInquiry, deleteInquiry } from "@/lib/content";
import { cookies } from "next/headers";

async function checkAuth() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  if (session?.value !== "authenticated") {
    throw new Error("Unauthorized");
  }
}

export async function markInquiryRead(id: string, site?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveSite = site || cookieStore.get("admin_current_site")?.value || "halilcetin";
  await updateInquiry(id, { isRead: true }, effectiveSite);
  revalidatePath("/yonetim/mesajlar");
}

export async function removeInquiry(id: string, site?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveSite = site || cookieStore.get("admin_current_site")?.value || "halilcetin";
  await deleteInquiry(id, effectiveSite);
  revalidatePath("/yonetim/mesajlar");
}

// -- Knowledge Base (Articles) Actions --
import { prisma } from "@/lib/db";
import type { Prisma } from "@prisma/client";

const ELIF_ARTICLES_FILE = "/Users/deniz/Downloads/ElifAySacEkim/hair-transplant-hero/src/data/articles.json";

async function syncToElifAyArticlesJson(action: "create" | "update" | "delete", articleData: any) {
  try {
    const fsPromises = require("fs").promises;
    if (require("fs").existsSync(ELIF_ARTICLES_FILE)) {
      const raw = await fsPromises.readFile(ELIF_ARTICLES_FILE, "utf8");
      let articles = JSON.parse(raw);

      if (action === "update") {
        const idx = articles.findIndex((a: any) => a.id === articleData.id || a.slug === articleData.slug);
        if (idx !== -1) {
          articles[idx] = { ...articles[idx], ...articleData };
        } else {
          articles.unshift(articleData);
        }
      } else if (action === "create") {
        const idx = articles.findIndex((a: any) => a.slug === articleData.slug);
        if (idx !== -1) {
          articles[idx] = { ...articles[idx], ...articleData };
        } else {
          articles.unshift(articleData);
        }
      } else if (action === "delete") {
        articles = articles.filter((a: any) => a.id !== articleData.id && a.slug !== articleData.slug);
      }

      await fsPromises.writeFile(ELIF_ARTICLES_FILE, JSON.stringify(articles, null, 2), "utf8");
    }
  } catch (err) {
    console.error("Failed to sync article to Elif Ay articles.json:", err);
  }
}

export async function createArticle(data: any, site?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveSite = site || cookieStore.get("admin_current_site")?.value || "halilcetin";

  if (effectiveSite === "elifay") {
    const article = await prisma.article_ElifAy.create({ data });
    await syncToElifAyArticlesJson("create", article);
    revalidatePath("/yonetim/bilgi-bankasi");
    return article;
  }

  const article = await prisma.article.create({ data });
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/yonetim/bilgi-bankasi");
  return article;
}

export async function updateArticle(id: string, data: any, site?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveSite = site || cookieStore.get("admin_current_site")?.value || "halilcetin";

  if (effectiveSite === "elifay") {
    const article = await prisma.article_ElifAy.update({
      where: { id },
      data,
    });
    await syncToElifAyArticlesJson("update", article);
    revalidatePath("/yonetim/bilgi-bankasi");
    return article;
  }

  const article = await prisma.article.update({
    where: { id },
    data,
  });
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/yonetim/bilgi-bankasi");
  return article;
}

export async function deleteArticle(id: string, site?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveSite = site || cookieStore.get("admin_current_site")?.value || "halilcetin";

  if (effectiveSite === "elifay") {
    const existing = await prisma.article_ElifAy.findUnique({ where: { id } });
    await prisma.article_ElifAy.delete({ where: { id } });
    if (existing) {
      await syncToElifAyArticlesJson("delete", existing);
    }
    revalidatePath("/yonetim/bilgi-bankasi");
    return;
  }

  await prisma.article.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/yonetim/bilgi-bankasi");
}

export async function getAnalyticsData(days: number, site?: string) {
  await checkAuth();
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - days);
  const clinic = site === "elifay" ? "elifay" : "halilcetin";

  try {
    if (clinic === "elifay") {
      return await prisma.pageView.findMany({
        where: {
          createdAt: { gte: dateLimit },
          OR: [
            { clinic: "elifay" },
            { url: { contains: "elifay" } },
            { url: { contains: "5173" } },
          ],
        },
        orderBy: { createdAt: "asc" },
      });
    }

    return await prisma.pageView.findMany({
      where: {
        createdAt: { gte: dateLimit },
        NOT: [
          { clinic: "elifay" },
          { url: { contains: "elifay" } },
          { url: { contains: "5173" } },
        ],
      },
      orderBy: { createdAt: "asc" },
    });
  } catch (err) {
    console.error("Failed to query page views:", err);
    return [];
  }
}

// -- Appointment Settings & Booking Actions --

export async function getAppointmentSettings(site?: string) {
  const id = site === "elifay" ? "elifay" : "default";
  let settings = await prisma.appointmentSettings.findUnique({ where: { id } });
  if (!settings) {
    settings = await prisma.appointmentSettings.create({
      data: {
        id,
        workingDays: "1,2,3,4,5,6",
        startTime: "09:00",
        endTime: "19:00",
        slotDuration: 60,
        concurrentLimit: 2,
        notifyPhones: id === "elifay" ? "5364916040,5304492922" : ""
      }
    });
  }
  return settings;
}

export async function updateAppointmentSettings(data: { workingDays: string, startTime: string, endTime: string, slotDuration: number, concurrentLimit: number, notifyPhones: string }, site?: string) {
  await checkAuth();
  const id = site === "elifay" ? "elifay" : "default";
  const updated = await prisma.appointmentSettings.upsert({
    where: { id },
    update: data,
    create: { id, ...data }
  });
  revalidatePath("/yonetim/randevular");
  revalidatePath("/randevu");
  return updated;
}

export async function getAppointments(clinic?: string) {
  await checkAuth();
  const where = clinic ? { clinic } : undefined;
  return prisma.appointment.findMany({ where, orderBy: { createdAt: "desc" } });
}

export async function deleteAppointment(id: string) {
  await checkAuth();
  await prisma.appointment.delete({ where: { id } });
  revalidatePath("/yonetim/randevular");
  revalidatePath("/randevu");
}

import { sendSmsNotification } from "@/lib/sms";

export async function updateAppointmentStatus(id: string, status: string) {
  await checkAuth();
  const updated = await prisma.appointment.update({
    where: { id },
    data: { status }
  });

  if (updated.phone) {
    const formattedDate = updated.date.toLocaleDateString("tr-TR");
    const dayName = updated.date.toLocaleDateString("tr-TR", { weekday: "long" });
    const timeString = updated.date.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    const isElif = updated.clinic === "elifay";
    const clinicName = isElif ? "Elif Ay Sac Ekimi" : "Halil Cetin Sac Ekimi";

    if (status === "APPROVED") {
      const msg = isElif
        ? `Sn. ${updated.name} randevu talebiniz onaylanmistir. ${formattedDate} ${timeString} Elif Ay Sac Ekimi`
        : `Sn. ${updated.name} randevu talebiniz onaylanmistir. ${formattedDate} ${timeString} Konum: www.halilcetinsacekimi.com`;
      await sendSmsNotification([updated.phone], msg);
    } else if (status === "REJECTED") {
      const msg = `Sn. ${updated.name}, ${clinicName} randevunuz iptal edilmistir. Lutfen klinik ile iletisime geciniz.`;
      await sendSmsNotification([updated.phone], msg);
    }
  }

  revalidatePath("/yonetim/randevular");
  return updated;
}

export async function createAppointment(data: { name: string, phone: string, email?: string, date: Date | string, type: string, clinic?: string }) {
  try {
    const appointmentDate = new Date(data.date);
    const clinic = data.clinic === "elifay" ? "elifay" : "halilcetin";
    const settingsId = clinic === "elifay" ? "elifay" : "default";
    
    // Check concurrency limit for this specific clinic
    const settings = await prisma.appointmentSettings.findUnique({ where: { id: settingsId } });
    const limit = settings?.concurrentLimit || 2;
    
    const bookedCount = await prisma.appointment.count({
      where: {
        clinic,
        date: appointmentDate,
        status: { notIn: ["REJECTED", "CANCELLED_BY_PATIENT"] }
      }
    });

    if (bookedCount >= limit) {
      throw new Error("Seçilen saat için kontenjan dolmuştur. Lütfen başka bir saat seçiniz.");
    }
    
    const created = await prisma.appointment.create({ 
      data: {
        clinic,
        name: data.name,
        phone: data.phone,
        email: data.email,
        type: data.type,
        date: appointmentDate
      }
    });
    
    const formattedDate = appointmentDate.toLocaleDateString("tr-TR");
    const dayName = appointmentDate.toLocaleDateString("tr-TR", { weekday: "long" });
    const timeString = appointmentDate.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    
    const safeType = data.type.replace(/ö/g, "o").replace(/Ö/g, "O").replace(/ş/g, "s").replace(/Ş/g, "S").replace(/ğ/g, "g").replace(/Ğ/g, "G").replace(/ü/g, "u").replace(/Ü/g, "U").replace(/ı/g, "i").replace(/İ/g, "I").replace(/ç/g, "c").replace(/Ç/g, "C");
    const safeName = data.name.replace(/ö/g, "o").replace(/Ö/g, "O").replace(/ş/g, "s").replace(/Ş/g, "S").replace(/ğ/g, "g").replace(/Ğ/g, "G").replace(/ü/g, "u").replace(/Ü/g, "U").replace(/ı/g, "i").replace(/İ/g, "I").replace(/ç/g, "c").replace(/Ç/g, "C");
    
    // Hastaya SMS gönderimi
    if (data.phone) {
      const patientMsg = clinic === "elifay"
        ? `Sn. ${safeName}, Elif Ay Sac Ekimi'ni tercih ettiginiz icin tesekkurler. ${formattedDate} ${timeString} saatli ${safeType} talebiniz alinmistir.`
        : `Sn. ${safeName}, Halil Cetin Sac Ekimi'ni tercih ettiginiz icin tesekkurler. ${formattedDate} ${timeString} saatli ${safeType} talebiniz alinmistir.`;
      await sendSmsNotification([data.phone], patientMsg);
    }

    // Yetkili telefonlara bildirim SMS'i
    if (settings && settings.notifyPhones) {
      const phones = settings.notifyPhones.split(",").map(p => p.trim()).filter(Boolean);
      if (phones.length > 0) {
        const adminUrl = clinic === "elifay" ? "elifaysacekim.com/yonetim" : "halilcetinsacekimi.com/yonetim";
        const clinicLabel = clinic === "elifay" ? "Elif Ay" : "Halil Cetin";
        const message = `${formattedDate} ${timeString} icin ${safeType} talebi var (${clinicLabel}). Goruntuleyin: ${adminUrl}`;
        await sendSmsNotification(phones, message);
      }
    }

    revalidatePath("/yonetim/randevular");
    return { success: true, appointment: created };
  } catch (error: any) {
    console.error("Create Appointment Error:", error);
    throw new Error(error.message || "Randevu oluşturulamadı");
  }
}

// -- Instagram Reels Actions --

const ELIF_REELS_FILE = "/Users/deniz/Downloads/ElifAySacEkim/hair-transplant-hero/src/data/reels.json";

async function syncToElifAyReelsJson() {
  try {
    const fsPromises = require("fs").promises;
    const reels = await prisma.reel.findMany({
      where: { clinic: "elifay" },
      orderBy: { order: "asc" },
    });
    const formatted = reels.map((r) => ({
      id: r.id,
      videoUrl: r.videoUrl,
      thumbnailUrl: r.thumbnailUrl,
      profileName: r.profileName || "elifay.hairdentcoordination",
      profilePic: r.profilePic || "/elif-ay-portrait.jpg",
      instagramUrl: "https://www.instagram.com/elifay.hairdentcoordination/",
      descriptions: {
        tr: r.description || "",
        en: r.description || "",
        ar: r.description || "",
        de: r.description || "",
      },
      altText: r.altText || "",
      likes: r.likes,
      comments: r.comments,
      order: r.order,
      published: r.published,
    }));
    await fsPromises.writeFile(ELIF_REELS_FILE, JSON.stringify(formatted, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to sync to Elif Ay reels.json:", err);
  }
}

export async function getReels(clinic?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveClinic = clinic || cookieStore.get("admin_current_site")?.value || "halilcetin";

  return prisma.reel.findMany({
    where: { clinic: effectiveClinic },
    orderBy: { order: "asc" },
  });
}

export async function createReel(data: {
  videoUrl: string;
  thumbnailUrl?: string | null;
  profileName?: string;
  profilePic?: string | null;
  description?: string | null;
  altText?: string | null;
  likes?: number;
  comments?: number;
  order?: number;
  published?: boolean;
}, clinic?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveClinic = clinic || cookieStore.get("admin_current_site")?.value || "halilcetin";

  // Determine next order if not provided
  let order = data.order;
  if (order === undefined || order === null) {
    const maxOrderReel = await prisma.reel.findFirst({
      where: { clinic: effectiveClinic },
      orderBy: { order: "desc" },
    });
    order = (maxOrderReel?.order || 0) + 1;
  }

  const defaultProfile = effectiveClinic === "elifay"
    ? { name: "elifay.hairdentcoordination", pic: "/elif-ay-portrait.jpg" }
    : { name: "halilcetin", pic: "/sac-ekim-uzmani-halil-cetin-portre.jpg" };

  const created = await prisma.reel.create({
    data: {
      clinic: effectiveClinic,
      videoUrl: data.videoUrl,
      thumbnailUrl: data.thumbnailUrl || null,
      profileName: data.profileName || defaultProfile.name,
      profilePic: data.profilePic || defaultProfile.pic,
      description: data.description || null,
      altText: data.altText || null,
      likes: Number(data.likes) || 0,
      comments: Number(data.comments) || 0,
      order: Number(order),
      published: data.published !== false,
    },
  });

  if (effectiveClinic === "elifay") {
    await syncToElifAyReelsJson();
  }

  revalidateTag("reels", "max");
  revalidatePath("/yonetim/reels");
  revalidatePath("/", "layout");
  return created;
}

export async function updateReel(id: string, data: {
  videoUrl?: string;
  thumbnailUrl?: string | null;
  profileName?: string;
  profilePic?: string | null;
  description?: string | null;
  altText?: string | null;
  likes?: number;
  comments?: number;
  order?: number;
  published?: boolean;
}, clinic?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveClinic = clinic || cookieStore.get("admin_current_site")?.value || "halilcetin";

  const updated = await prisma.reel.update({
    where: { id },
    data: {
      ...(data.videoUrl ? { videoUrl: data.videoUrl } : {}),
      ...(data.thumbnailUrl !== undefined ? { thumbnailUrl: data.thumbnailUrl } : {}),
      ...(data.profileName ? { profileName: data.profileName } : {}),
      ...(data.profilePic !== undefined ? { profilePic: data.profilePic } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
      ...(data.altText !== undefined ? { altText: data.altText } : {}),
      ...(data.likes !== undefined ? { likes: Number(data.likes) } : {}),
      ...(data.comments !== undefined ? { comments: Number(data.comments) } : {}),
      ...(data.order !== undefined ? { order: Number(data.order) } : {}),
      ...(data.published !== undefined ? { published: Boolean(data.published) } : {}),
    },
  });

  if (effectiveClinic === "elifay" || updated.clinic === "elifay") {
    await syncToElifAyReelsJson();
  }

  revalidateTag("reels", "max");
  revalidatePath("/yonetim/reels");
  revalidatePath("/", "layout");
  return updated;
}

export async function deleteReel(id: string, clinic?: string) {
  await checkAuth();
  const cookieStore = await cookies();
  const effectiveClinic = clinic || cookieStore.get("admin_current_site")?.value || "halilcetin";

  const existing = await prisma.reel.findUnique({ where: { id } });
  await prisma.reel.delete({ where: { id } });

  if (effectiveClinic === "elifay" || existing?.clinic === "elifay") {
    await syncToElifAyReelsJson();
  }

  revalidateTag("reels", "max");
  revalidatePath("/yonetim/reels");
  revalidatePath("/", "layout");
}

export async function togglePublishReel(id: string, published: boolean, clinic?: string) {
  return updateReel(id, { published }, clinic);
}
