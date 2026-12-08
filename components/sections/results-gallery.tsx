"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const patients = [
  { id: 1, before: "/before-after-bundle-images/1.jpg", after: "/before-after-bundle-images/2.jpg", altBefore: "Gaziantep Saç Ekimi Öncesi Ön ve Tepe Açıklığı", altAfter: "Gaziantep Saç Ekimi 12. Ay Sonrası Doğal Yoğunluk" },
  { id: 3, before: "/before-after-bundle-images/5.jpg", after: "/before-after-bundle-images/6.jpg", altBefore: "Gaziantep Erkek Tipi Saç Dökülmesi Öncesi", altAfter: "Gaziantep Safir FUE Saç Ekimi Sonrası Doğal Görünüm" },
  { id: 6, before: "/before-after-bundle-images/11.jpg", after: "/before-after-bundle-images/12.jpg", altBefore: "Gaziantep Tepe Bölgesi Saç Ekimi Öncesi", altAfter: "Gaziantep Tepe Bölgesi DHI Saç Ekimi Sonrası Kapanma" },
  { id: 7, before: "/before-after-bundle-images/13.jpg", after: "/before-after-bundle-images/14.jpg", altBefore: "Ön Saç Çizgisi Kaybı Saç Ekimi Öncesi", altAfter: "Altın Oran Ön Saç Çizgisi Tasarımı Sonrası" },
  { id: 10, before: "/oncesi-sonrasi-upd/1.jpg", after: "/oncesi-sonrasi-upd/2.jpg", altBefore: "Halil Çetin Saç Ekimi Öncesi İleri Dökülme", altAfter: "Halil Çetin Saç Ekimi 12. Ay Sonrası Kalıcı Sonuç" },
  { id: 11, before: "/oncesi-sonrasi-upd/3.jpg", after: "/oncesi-sonrasi-upd/4.jpg", altBefore: "Gaziantep Safir FUE Öncesi Alın Açıklığı", altAfter: "Gaziantep Safir FUE Sonrası Doğal Saç Çizgisi" },
  { id: 12, before: "/oncesi-sonrasi-upd/5.jpg", after: "/oncesi-sonrasi-upd/6.jpg", altBefore: "Tepe (Vertex) Bölgesi Seyreklik Öncesi", altAfter: "Tepe Bölgesi DHI Choi Kalem Saç Ekimi Sonrası" },
  { id: 14, before: "/oncesi-sonrasi-upd/9.jpg", after: "/oncesi-sonrasi-upd/10.jpg", altBefore: "Genel Saç Seyrekliği Problemi Öncesi", altAfter: "Maksimum Greft Safir FUE Saç Ekimi Sonrası" },
  { id: 16, before: "/oncesi-sonrasi-upd/13.jpg", after: "/oncesi-sonrasi-upd/14.jpg", altBefore: "Ön Bölge Saç Çizgisi Geri Çekilmesi Öncesi", altAfter: "Gold Saç Ekimi Altın Oran Saç Çizgisi Sonrası" },
  { id: 19, before: "/oncesi-sonrasi-upd/19.jpg", after: "/oncesi-sonrasi-upd/20.jpg", altBefore: "Tıraşsız Saç Ekimi Öncesi Seyreklik", altAfter: "Tıraşsız DHI Saç Ekimi Sonrası Gür Saçlar Gaziantep" },
];

export function ResultsGallery({
  eyebrow,
  title,
  monthsLater,
}: {
  eyebrow: string;
  title: string;
  monthsLater: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let currentX = 0;
    let targetX = 0;
    let isVisible = false;
    let isTicking = false;
    const lastProgressCache = new Map<number, number>();

    const isMobileViewport = () => window.innerWidth < 768;

    const updateClipPaths = () => {
      if (!trackRef.current) return;
      const vw = window.innerWidth;
      const splitScreenX = vw / 2;
      const cards = trackRef.current.querySelectorAll<HTMLElement>(".gallery-card");

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const rect = card.getBoundingClientRect();
        let progress = (splitScreenX - rect.left) / Math.max(1, rect.width);
        progress = Math.max(0, Math.min(1, progress));

        if (lastProgressCache.get(i) === progress) continue;
        lastProgressCache.set(i, progress);

        const topImg = card.querySelector<HTMLElement>(".gallery-top-img");
        if (topImg) {
          const clip = `inset(0 0 0 ${(progress * 100).toFixed(2)}%)`;
          topImg.style.clipPath = clip;
        }
      }
    };

    const tick = () => {
      const mobile = isMobileViewport();

      if (!mobile && trackRef.current) {
        if (Math.abs(targetX - currentX) < 0.5) {
          currentX = targetX;
        } else {
          currentX += (targetX - currentX) * 0.12;
        }
        trackRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
      }

      updateClipPaths();

      if (!mobile && isVisible && Math.abs(targetX - currentX) >= 0.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        isTicking = false;
      }
    };

    const startTick = () => {
      if (!isTicking) {
        isTicking = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      if (!containerRef.current || !trackRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      isVisible = rect.top < vh && rect.bottom > 0;
      if (!isVisible) return;

      if (!isMobileViewport()) {
        const scrollY = -rect.top;
        const maxScroll = Math.max(1, rect.height - vh);
        const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

        const trackWidth = trackRef.current.scrollWidth;
        const vw = window.innerWidth;
        const maxTranslate = Math.max(0, trackWidth - vw);

        const isRtl = document.documentElement.dir === "rtl";
        targetX = isRtl ? progress * maxTranslate : progress * -maxTranslate;
      } else {
        trackRef.current.style.transform = "";
      }

      startTick();
    };

    const handleMobileTrackScroll = () => {
      if (isMobileViewport()) {
        startTick();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    const trackEl = trackRef.current;
    trackEl?.addEventListener("scroll", handleMobileTrackScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      trackEl?.removeEventListener("scroll", handleMobileTrackScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-30 h-auto md:h-[250vh] bg-background border-t border-line"
    >
      <div className="md:sticky md:top-0 md:h-screen w-full md:overflow-hidden flex flex-col justify-center py-20 md:py-0">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 opacity-20 blur-[150px] hidden md:block" />

        {/* Section Title */}
        <div className="md:absolute top-16 left-5 md:top-8 md:left-12 z-20 pointer-events-none px-5 md:px-0 mb-8 md:mb-0">
          <p className="text-xs tracking-[0.28em] text-gold uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-4xl lg:text-5xl text-foreground md:whitespace-nowrap">
            {title}
          </h2>
        </div>

        {/* Central Fixed Line */}
        <div
          aria-hidden="true"
          className="flex pointer-events-none absolute left-1/2 top-[22vh] bottom-[16vh] md:top-[10vh] md:bottom-[10vh] flex-col items-center justify-center z-40 -translate-x-1/2"
        >
          <div className="absolute w-[2px] h-full bg-gradient-to-b from-transparent via-gold to-transparent opacity-80" />
          <div className="absolute w-[30px] h-1/2 bg-gold/40 blur-2xl" />
          <div className="absolute w-[4px] h-[80px] bg-card rounded-full shadow-[0_0_20px_4px_var(--gold)]" />
        </div>

        {/* Horizontal Track / Mobile Snap Strip */}
        <div
          ref={trackRef}
          className="flex md:items-center gap-4 md:gap-6 px-5 md:px-0 md:pl-[58vw] md:pr-[58vw] w-full md:w-max overflow-x-auto snap-x snap-mandatory md:overflow-visible pb-8 md:pb-0 hide-scrollbar"
        >
          {patients.map((p) => (
            <div
              key={p.id}
              className="gallery-card relative w-[80vw] sm:w-[60vw] md:w-[34vw] lg:w-[27vw] aspect-[4/5] shrink-0 snap-center rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-xl"
            >
              <Image
                src={p.after}
                alt={p.altAfter}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 80vw, 34vw"
                className="pointer-events-none object-cover object-top"
              />
              <Image
                src={p.before}
                alt={p.altBefore}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 80vw, 34vw"
                className="gallery-top-img pointer-events-none object-cover object-top block"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              />

              <div className="absolute bottom-4 left-4 z-10 md:hidden bg-black/65 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/20">
                12 {monthsLater}
              </div>
            </div>
          ))}

          <div className="hidden md:block w-[12vw] shrink-0" />
        </div>
      </div>
    </section>
  );
}
