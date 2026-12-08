"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export function NumberTicker({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const formattedTarget = `${Math.round(value).toLocaleString("tr-TR")}${suffix}`;
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 40, stiffness: 90 });
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (ref.current) ref.current.textContent = formattedTarget;
      hasAnimatedRef.current = true;
      return;
    }
    hasAnimatedRef.current = true;
    motionValue.set(0);
    motionValue.set(value);
  }, [inView, value, motionValue, formattedTarget]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current && hasAnimatedRef.current) {
        ref.current.textContent = `${Math.round(latest).toLocaleString("tr-TR")}${suffix}`;
      }
    });
    return unsubscribe;
  }, [spring, suffix]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formattedTarget}
    </span>
  );
}
