"use client";

import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
import { ComparisonSlider } from "@/components/ui/comparison-slider";
import { Spotlight } from "@/components/ui/spotlight";
import { GlareButton } from "@/components/ui/glare-button";
import { SplitText } from "@/components/react-bits/split-text";
import { inferLang, localizedPath } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

export function HeroScrollSequence({
  content,
  lang,
}: {
  content: SiteContent;
  lang?: string;
}) {
  const activeLang = lang ?? inferLang(content.ui.appointment);
  const containerRef = useRef<HTMLDivElement>(null);

  const [sliderPosition, setSliderPosition] = useState(20);
  const [videoProgress, setVideoProgress] = useState(0);

  // Preload ONLY frame 1 on mount to protect LCP bandwidth; defer frames 2..200 until first user scroll
  useEffect(() => {
    let cancelled = false;
    let startedSequencePreload = false;

    const firstFrame = new window.Image();
    firstFrame.src = "/webp_frames_20fps/frame_0001.webp";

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
      const maxScroll = rect.height - vh;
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
      currentProgress += diff * 0.1;

      if (Math.abs(diff) < 0.0003) {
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
      ? "نتيجة زراعة الشعر في غازي عنتاب بتقنية سفير FUE و DHI — كثافة طبيعية مع الأخصائي خليل شيتين"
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

  return (
    <section ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col isolate">
        <div className="absolute inset-0 z-0 bg-white dark:bg-[#07080b]">
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]" />
        </div>
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="var(--gold-soft)" />

        {/* Comparison slider */}
        <div className="absolute inset-0 flex items-center justify-center pt-24 pb-32">
          <div
            className="relative w-full h-[70vh] md:w-[80%] max-h-[700px] max-w-5xl pointer-events-none md:rounded-2xl overflow-hidden"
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
              labelText={{ before: content.ui.gallery.before, after: content.ui.gallery.after }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 dark:from-[#07080b] dark:via-[#07080b]/85 to-transparent" />

          <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-32 pointer-events-auto">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.32em] text-gold uppercase">
                {content.hero.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-[2.4rem] leading-[0.98] sm:text-6xl md:text-7xl text-foreground">
                <SplitText text={content.hero.title} as="span" className="block" />
                <em className="mt-2 block italic text-gold-soft">
                  {content.hero.italic}
                </em>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <GlareButton
                  href={localizedPath(activeLang, "/randevu")}
                  className="relative bg-gold text-white font-bold dark:text-black dark:font-medium"
                >
                  {content.hero.primaryCta}
                </GlareButton>
                <a
                  href={`https://wa.me/${content.clinic.whatsapp}?text=${encodeURIComponent(content.ui.whatsappAnalysis)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[3.25rem] items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white transition-transform hover:scale-105"
                >
                  <Image src="/whatsapp.png" alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                  {content.ui.contact.whatsappLine}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-4 right-5 z-30 lg:hidden">
          <p className="text-[10px] tracking-[0.22em] text-muted/60 uppercase">
            {content.ui.home.swipeHint}
          </p>
        </div>
      </div>
    </section>
  );
}
