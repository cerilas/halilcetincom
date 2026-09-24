import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const clinic = searchParams.get("clinic") || "halilcetin";

    const reels = await prisma.reel.findMany({
      where: {
        clinic,
        published: true,
      },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({
      success: true,
      clinic,
      reels,
    });
  } catch (error: any) {
    console.error("Failed to fetch public reels:", error);
    return NextResponse.json({ error: "Failed to fetch reels" }, { status: 500 });
  }
}
