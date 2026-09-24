import { prisma } from "@/lib/db";
import { ReelsCarousel } from "@/components/ui/reels-carousel";

import type { SiteContent } from "@/lib/types";

export async function ReelsGallery({ content }: { content: SiteContent }) {
  let reels: any[] = [];
  try {
    reels = await prisma.reel.findMany({
      where: { clinic: 'halilcetin', published: true },
      orderBy: { order: 'asc' },
    });
  } catch (error) {
    console.error("Failed to fetch reels:", error);
  }

  if (!reels || reels.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-line bg-card/40 py-16 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 mb-8">
        <h2 className="font-display text-3xl md:text-4xl text-foreground">
          {content.ui.home.reelsTitle}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {content.ui.home.reelsSubtitle}
        </p>
      </div>

      {/* Reels Carousel Container */}
      <div className="-mx-5 md:mx-0">
        <ReelsCarousel reels={reels} />
      </div>
    </section>
  );
}
