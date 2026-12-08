"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { ComparisonSlider } from "@/components/ui/comparison-slider";
import { Spotlight } from "@/components/ui/spotlight";
import { GlareButton } from "@/components/ui/glare-button";
import { SplitText } from "@/components/react-bits/split-text";
import { localizedPath } from "@/lib/utils";
import type { HeroContent } from "@/lib/types";

export function HeroScrollSequence({
  hero,
  galleryLabels,
  whatsapp,
  whatsappAnalysis,
  whatsappLine,
  swipeHint,
  lang = "tr",
}: {
  hero: HeroContent;
  galleryLabels: { before: string; after: string };
  whatsapp: string;
  whatsappAnalysis: string;
  whatsappLine: string;
  swipeHint: string;
  lang?: string;
}) {
  const activeLang = lang;
  const containerRef = useRef<HTMLDivElement>(null);

  const [sliderPosition, setSliderPosition] = useState(20);
  const [videoProgress, setVideoProgress] = useState(0);

  // Defer sequence frames 2..200 until user actually scrolls to keep initial LCP bandwidth 100% clean
  useEffect(() => {
    let cancelled = false;
    let startedSequencePreload = false;

    const startSequencePreload = () => {
      if (startedSequencePreload || cancelled) return;
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (conn?.saveData) return;
      startedSequencePreload = true;

      let currentFrame = 2;
      const loadNextBatch = () => {
        if (cancelled || currentFrame > 200) return;
        const num = currentFrame.toString().padStart(4, "0");
        const img = new window.Image();
        img.decoding = "async";
        img.src = `/webp_frames_20fps/frame_${num}.webp`;
        currentFrame++;

        if ("requestIdleCallback" in window) {
          (
            window as Window & {
              requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
            }
          ).requestIdleCallback(loadNextBatch, { timeout: 1200 });
        } else {
          setTimeout(loadNextBatch, 24);
        }
      };

      loadNextBatch();
    };

    const onFirstScroll = () => {
      if (window.scrollY > 8) {
        startSequencePreload();
        window.removeEventListener("scroll", onFirstScroll);
      }
    };

    window.addEventListener("scroll", onFirstScroll, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onFirstScroll);
    };
  }, []);

  useEffect(() => {
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId: number | null = null;
    let isRunning = false;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, rect.height - vh);
      const scrolled = -rect.top;
      const newTarget = Math.max(0, Math.min(1, scrolled / maxScroll));

      if (newTarget === targetProgress) return;
      targetProgress = newTarget;

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      currentProgress += diff * 0.12;

      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        isRunning = false;
        rafId = null;
        applyProgress(currentProgress);
        return;
      }

      applyProgress(currentProgress);
      rafId = requestAnimationFrame(tick);
    };

    let lastSliderPos = 20;
    let lastVideoProg = 0;

    const applyProgress = (p: number) => {
      const phase1Progress = Math.min(1, p / 0.4);
      const newPos = 20 + phase1Progress * 80;

      if (Math.abs(newPos - lastSliderPos) > 0.5 || newPos === 20 || newPos === 100) {
        lastSliderPos = newPos;
        setSliderPosition(newPos);
      }

      const phase2Progress = Math.max(0, (p - 0.4) / 0.6);

      if (Math.abs(phase2Progress - lastVideoProg) > 0.001) {
        lastVideoProg = phase2Progress;
        setVideoProgress(phase2Progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const beforeAlt =
    activeLang === "en"
      ? "Gaziantep Sapphire FUE & DHI hair transplant result — natural hairline density by Specialist Halil Çetin"
      : activeLang === "ar"
      ? "نتيجة زراعة الشعر في غازي عنتاب بتقنية سفير FUE و DHI — كثافة طبيعية مع الأخصائي خليل جتين"
      : "Gaziantep Safir FUE ve DHI saç ekimi sonrası — Uzman Halil Çetin doğal ön saç çizgisi ve maksimum yoğunluk";

  const afterAlt =
    activeLang === "en"
      ? "Before hair transplant in Gaziantep — receding frontal hairline and crown thinning"
      : activeLang === "ar"
      ? "قبل زراعة الشعر في غازي عنتاب — تراجع خط الشعر الأمامي وخفة التاج"
      : "Gaziantep saç ekimi öncesi — seyrek ön saç çizgisi ve tepe açıklığı analizi";

  const sliderAria =
    activeLang === "en"
      ? "Gaziantep hair transplant before and after comparison"
      : activeLang === "ar"
      ? "مقارنة قبل وبعد زراعة الشعر في غازي عنتاب"
      : "Gaziantep saç ekimi öncesi ve sonrası karşılaştırması";

  const quickPills =
    activeLang === "en"
      ? [
          { href: "/sac-ekimi-fiyatlari", label: "2026–2027 Cost & Graft Calculator" },
          { href: "/tedaviler/safir-fue", label: "Sapphire FUE" },
          { href: "/tedaviler/dhi-sac-ekimi", label: "DHI Choi Pen" },
          { href: "/hizmet-bolgeleri", label: "Neighboring Cities VIP" },
        ]
      : activeLang === "ar"
      ? [
          { href: "/sac-ekimi-fiyatlari", label: "الأسعار وحاسبة البصيلات" },
          { href: "/tedaviler/safir-fue", label: "السفير FUE" },
          { href: "/tedaviler/dhi-sac-ekimi", label: "أقلام تشوي DHI" },
          { href: "/hizmet-bolgeleri", label: "المدن المجاورة VIP" },
        ]
      : [
          { href: "/sac-ekimi-fiyatlari", label: "2026–2027 Fiyatlar & Greft Hesapla" },
          { href: "/tedaviler/safir-fue", label: "Safir FUE" },
          { href: "/tedaviler/dhi-sac-ekimi", label: "DHI Choi Kalem" },
          { href: "/hizmet-bolgeleri", label: "Çevre İller VIP Ulaşım" },
        ];

  return (
    <section ref={containerRef} className="relative h-[175vh] md:h-[225vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col isolate">
        <div className="absolute inset-0 z-0 bg-white dark:bg-[#07080b]">
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]" />
        </div>
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="var(--gold-soft)" />

        {/* Comparison slider */}
        <div className="absolute inset-0 flex items-center justify-center pt-20 pb-36 md:pt-24 md:pb-32">
          <div
            className="relative w-full h-[68vh] md:w-[80%] max-h-[700px] max-w-5xl pointer-events-none md:rounded-2xl overflow-hidden"
            style={{
              maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
            }}
          >
            <ComparisonSlider
              beforeImage="/results/sac-ekimi-sonrasi-dogal-gorunum.png"
              sequencePrefix="/webp_frames_20fps/frame_"
              sequenceExt=".webp"
              sequenceCount={200}
              sequenceProgress={videoProgress}
              afterImage="/before222.webp"
              priority={true}
              beforeAlt={beforeAlt}
              afterAlt={afterAlt}
              value={sliderPosition}
              scrollDriven={false}
              dividerColor="var(--gold)"
              handleColor="var(--gold)"
              dividerWidth={1}
              dividerExtent={1}
              handleSize={44}
              showLabels
              labelText={galleryLabels}
              labelPosition="top-left"
              className="h-full w-full pointer-events-none"
              imageClassName="object-cover object-top"
              handleClassName="z-20 border border-gold/80 bg-background/55 text-gold shadow-[0_0_18px_color-mix(in_oklab,var(--gold-soft)_80%,transparent),0_0_40px_color-mix(in_oklab,var(--gold)_90%,transparent),0_0_72px_color-mix(in_oklab,var(--gold)_45%,transparent)] md:backdrop-blur-md"
              labelClassName="tracking-[0.28em]"
              ariaLabel={sliderAria}
            />
          </div>
        </div>

        {/* Text overlay — bottom-left with gradient fade */}
        <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 dark:from-[#07080b] dark:via-[#07080b]/90 to-transparent" />

          <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-24 md:pb-12 md:pt-28 pointer-events-auto">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.32em] text-gold uppercase">
                {hero.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-[2.25rem] leading-[0.98] sm:text-6xl md:text-7xl text-foreground">
                <SplitText text={hero.title} as="span" className="block" />
                <em className="mt-1.5 block italic text-gold-soft">
                  {hero.italic}
                </em>
              </h1>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-7 text-muted">
                {hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <GlareButton
                  href={localizedPath(activeLang, "/randevu")}
                  className="relative bg-gold text-white font-bold dark:text-black dark:font-medium"
                >
                  {hero.primaryCta}
                </GlareButton>
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappAnalysis)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[3.25rem] items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white transition-transform hover:scale-105"
                >
                  <Image
                    src="/whatsapp.png"
                    alt=""
                    width={20}
                    height={20}
                    sizes="20px"
                    className="h-5 w-5 object-contain"
                  />
                  {whatsappLine}
                </a>
              </div>

              {/* Direct above-the-fold internal link pills for top commercial & local intents */}
              <div className="mt-5 flex flex-wrap gap-2">
                {quickPills.map((pill) => (
                  <Link
                    key={pill.href}
                    href={localizedPath(activeLang, pill.href)}
                    className="rounded-full border border-line bg-background/75 px-3.5 py-1.5 text-[11px] font-medium text-foreground/85 backdrop-blur-sm transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-3 right-5 z-30 lg:hidden">
          <p className="text-[10px] tracking-[0.22em] text-muted/60 uppercase">
            {swipeHint}
          </p>
        </div>
      </div>
    </section>
  );
}
