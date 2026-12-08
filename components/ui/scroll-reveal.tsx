import { cn } from "@/lib/utils";

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  threshold?: number;
}

export function ScrollReveal({
  children,
  className,
  delay: _delay,
  y: _y,
  threshold: _threshold,
  ...props
}: ScrollRevealProps) {
  return (
    <div className={cn("scroll-reveal", className)} {...props}>
      {children}
    </div>
  );
}
