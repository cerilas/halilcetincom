import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendSmsNotification } from "@/lib/sms";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function POST(req: NextRequest) {
  try {
    const { id, phone } = await req.json();

    if (!id || !phone) {
      return NextResponse.json({ error: "id ve phone zorunludur" }, { status: 400, headers: corsHeaders });
    }

    const appointment = await prisma.appointment.findUnique({ where: { id } });

    if (!appointment) {
      return NextResponse.json({ error: "Randevu bulunamadı" }, { status: 404, headers: corsHeaders });
    }

    let cleanPhone = phone.replace(/[^0-9]/g, "");
    if (cleanPhone.startsWith("0")) cleanPhone = cleanPhone.substring(1);
    if (cleanPhone.startsWith("90")) cleanPhone = cleanPhone.substring(2);

    let appPhone = appointment.phone.replace(/[^0-9]/g, "");
    if (appPhone.startsWith("0")) appPhone = appPhone.substring(1);
    if (appPhone.startsWith("90")) appPhone = appPhone.substring(2);

    if (cleanPhone !== appPhone) {
      return NextResponse.json({ error: "Yetkisiz işlem: Telefon numarası uyuşmuyor" }, { status: 403, headers: corsHeaders });
    }

    if (appointment.status === "REJECTED" || appointment.status === "CANCELLED_BY_PATIENT") {
      return NextResponse.json({ error: "Randevu zaten iptal edilmiş" }, { status: 400, headers: corsHeaders });
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { status: "CANCELLED_BY_PATIENT" }
    });

    // Notify admins for this clinic
    const settingsId = appointment.clinic === "elifay" ? "elifay" : "default";
    const settings = await prisma.appointmentSettings.findUnique({ where: { id: settingsId } });
    if (settings && settings.notifyPhones) {
      const phones = settings.notifyPhones.split(",").map(p => p.trim()).filter(Boolean);
      if (phones.length > 0) {
        const clinicName = appointment.clinic === "elifay" ? "Elif Ay" : "Halil Cetin";
        const msg = `Bilgi: ${appointment.name} isimli hasta, ${clinicName} randevusunu iptal etti.`;
        await sendSmsNotification(phones, msg);
      }
    }

    return NextResponse.json({ success: true, appointment: updated }, { headers: corsHeaders });
  } catch (error: any) {
    console.error("POST /api/appointments/cancel error:", error);
    return NextResponse.json({ error: error.message || "İptal işlemi başarısız" }, { status: 500, headers: corsHeaders });
  }
}
