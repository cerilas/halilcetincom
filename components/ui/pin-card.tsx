import { cn } from "@/lib/utils";

export function PinCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative group/pin h-full", className)}>
      <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-card transition-[transform,border-color] duration-300 ease-out group-hover/pin:-translate-y-1 group-hover/pin:border-gold/50">
        {children}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent dark:from-black/40 via-transparent to-gold/5" />
      </div>
      <div className="pointer-events-none absolute -top-3 left-1/2 z-10 -translate-x-1/2 opacity-0 translate-y-2 transition-[opacity,transform] duration-200 ease-out group-hover/pin:opacity-100 group-hover/pin:translate-y-0">
        <span className="whitespace-nowrap rounded-full border border-gold/30 bg-background/95 px-3 py-1 text-[11px] tracking-[0.18em] text-gold-soft uppercase">
          {title}
        </span>
      </div>
    </div>
  );
}
