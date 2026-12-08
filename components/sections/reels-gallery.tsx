import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { ReelsCarousel } from "@/components/ui/reels-carousel";

const queryPublishedReels = unstable_cache(
  async () =>
    prisma.reel.findMany({
      where: { clinic: "halilcetin", published: true },
      orderBy: { order: "asc" },
      select: {
        id: true,
        videoUrl: true,
        thumbnailUrl: true,
        profileName: true,
        profilePic: true,
        description: true,
        altText: true,
        likes: true,
        comments: true,
      },
    }),
  ["halilcetin-published-reels"],
  { revalidate: 3600, tags: ["reels"] }
);

async function getPublishedReels() {
  try {
    return await queryPublishedReels();
  } catch {
    return [];
  }
}

export async function ReelsGallery({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const reels = await getPublishedReels();

  if (!reels || reels.length === 0) {
    return null;
  }

  return (
    <section className="cv-auto border-y border-line bg-card/40 py-16 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 mb-8">
        <h2 className="font-display text-3xl md:text-4xl text-foreground">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {subtitle}
        </p>
      </div>

      <div className="-mx-5 md:mx-0">
        <ReelsCarousel reels={reels} />
      </div>
    </section>
  );
}
