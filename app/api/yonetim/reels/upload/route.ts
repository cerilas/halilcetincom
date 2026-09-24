import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export const maxDuration = 120; // 2 minutes for video processing

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get("admin_session");
    if (session?.value !== "authenticated") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const clinic = (formData.get("clinic") as string) || "halilcetin";

    if (!file) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    // Verify type
    if (!file.type.startsWith("video/")) {
      return NextResponse.json({ error: "Yalnızca video dosyaları yüklenebilir" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const originalSize = buffer.length;

    // Temporary paths
    const tempDir = os.tmpdir();
    const uniqueId = `reel-${Date.now()}`;
    const tempInput = path.join(tempDir, `${uniqueId}-input${path.extname(file.name) || ".mp4"}`);
    const tempOutput = path.join(tempDir, `${uniqueId}.mp4`);
    const tempPoster = path.join(tempDir, `${uniqueId}-poster.jpg`);

    await fs.writeFile(tempInput, buffer);

    // Compress video using ffmpeg:
    // Scale max width 720p, preserve aspect ratio, H.264 CRF 26, fast preset, AAC audio 128k, faststart for streaming
    try {
      await execAsync(
        `ffmpeg -y -i "${tempInput}" -vf "scale='min(720,iw)':-2" -c:v libx264 -crf 26 -preset fast -movflags +faststart -c:a aac -b:a 128k "${tempOutput}"`
      );
    } catch (ffmpegErr: any) {
      console.error("FFmpeg video compression warning/error:", ffmpegErr);
      // Fallback: If compression fails for unusual codecs, copy original
      await fs.copyFile(tempInput, tempOutput);
    }

    // Extract poster frame at 1.0s
    try {
      await execAsync(
        `ffmpeg -y -ss 00:00:01 -i "${tempOutput}" -frames:v 1 -update 1 -q:v 2 "${tempPoster}"`
      );
    } catch (thumbErr) {
      console.error("FFmpeg poster extraction error:", thumbErr);
    }

    const compressedStat = await fs.stat(tempOutput).catch(() => null);
    const compressedSize = compressedStat ? compressedStat.size : originalSize;

    // Target directories
    const halilDir = path.join(process.cwd(), "public", "insta-videos");
    const elifDir = "/Users/deniz/Downloads/ElifAySacEkim/hair-transplant-hero/public/insta-videos";

    await fs.mkdir(halilDir, { recursive: true });
    try {
      await fs.mkdir(elifDir, { recursive: true });
    } catch {}

    const finalVideoFilename = `${uniqueId}.mp4`;
    const finalPosterFilename = `${uniqueId}-poster.jpg`;

    // Copy to Halil Çetin public
    await fs.copyFile(tempOutput, path.join(halilDir, finalVideoFilename));
    if (await fs.stat(tempPoster).catch(() => null)) {
      await fs.copyFile(tempPoster, path.join(halilDir, finalPosterFilename));
    }

    // Copy to Elif Ay public
    try {
      await fs.copyFile(tempOutput, path.join(elifDir, finalVideoFilename));
      if (await fs.stat(tempPoster).catch(() => null)) {
        await fs.copyFile(tempPoster, path.join(elifDir, finalPosterFilename));
      }
    } catch (copyErr) {
      console.warn("Could not copy to Elif Ay directory:", copyErr);
    }

    // Cleanup temp files
    await fs.unlink(tempInput).catch(() => {});
    await fs.unlink(tempOutput).catch(() => {});
    await fs.unlink(tempPoster).catch(() => {});

    const formatBytes = (bytes: number) => {
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const savingsPercent = originalSize > compressedSize 
      ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
      : 0;

    return NextResponse.json({
      success: true,
      videoUrl: `/insta-videos/${finalVideoFilename}`,
      thumbnailUrl: `/insta-videos/${finalPosterFilename}`,
      originalSizeFormatted: formatBytes(originalSize),
      compressedSizeFormatted: formatBytes(compressedSize),
      savings: savingsPercent > 0 ? `%${savingsPercent}` : "Optimize Edildi",
    });
  } catch (error: any) {
    console.error("Reels upload error:", error);
    return NextResponse.json({ error: error.message || "Video yüklenirken hata oluştu" }, { status: 500 });
  }
}
