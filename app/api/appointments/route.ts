import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createAppointment } from "@/app/yonetim/actions";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get("phone");
    const clinic = searchParams.get("clinic");

    if (phone) {
      let cleanPhone = phone.replace(/[^0-9]/g, "");
      if (cleanPhone.startsWith("0")) cleanPhone = cleanPhone.substring(1);
      if (cleanPhone.startsWith("90")) cleanPhone = cleanPhone.substring(2);

      const appointments = await prisma.appointment.findMany({
        where: {
          OR: [
            { phone: phone },
            { phone: cleanPhone },
            { phone: "0" + cleanPhone },
            { phone: "90" + cleanPhone }
          ],
          ...(clinic ? { clinic } : {})
        },
        orderBy: { createdAt: "desc" }
      });

      return NextResponse.json({ success: true, appointments }, { headers: corsHeaders });
    }

    if (clinic) {
      const appointments = await prisma.appointment.findMany({
        where: { clinic },
        orderBy: { createdAt: "desc" },
        take: 50
      });

      // Mask sensitive phone numbers for public clinic request tracker
      const masked = appointments.map(app => {
        let p = app.phone || "";
        let maskedPhone = p.length > 4 ? p.slice(0, 3) + "***" + p.slice(-2) : "***";
        return {
          id: app.id,
          name: app.name,
          phoneMasked: maskedPhone,
          type: app.type,
          date: app.date,
          status: app.status,
          createdAt: app.createdAt
        };
      });

      return NextResponse.json({ success: true, appointments: masked }, { headers: corsHeaders });
    }

    return NextResponse.json({ error: "phone veya clinic parametresi gerekli" }, { status: 400, headers: corsHeaders });
  } catch (error: any) {
    console.error("GET /api/appointments error:", error);
    return NextResponse.json({ error: error.message || "Sunucu hatası" }, { status: 500, headers: corsHeaders });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, date, type, clinic } = body;

    if (!name || !phone || !date || !type) {
      return NextResponse.json({ error: "Zorunlu alanlar eksik (name, phone, date, type)" }, { status: 400, headers: corsHeaders });
    }

    const result = await createAppointment({
      name,
      phone,
      email,
      date,
      type,
      clinic: clinic || "elifay"
    });

    return NextResponse.json(result, { headers: corsHeaders });
  } catch (error: any) {
    console.error("POST /api/appointments error:", error);
    return NextResponse.json({ error: error.message || "Randevu oluşturulamadı" }, { status: 400, headers: corsHeaders });
  }
}
