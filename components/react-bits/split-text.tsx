"use client";

import { cn } from "@/lib/utils";

export function SplitText({
  text,
  className,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "p";
}) {
  return <Tag className={cn("block", className)}>{text}</Tag>;
}
