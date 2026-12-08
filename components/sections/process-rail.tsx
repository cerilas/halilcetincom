import type { ProcessStep, SiteContent } from "@/lib/types";

export function ProcessRail({
  steps,
  content,
  eyebrow,
  title,
}: {
  steps: ProcessStep[];
  content?: SiteContent;
  eyebrow?: string;
  title?: string;
}) {
  const resolvedEyebrow = eyebrow ?? content?.ui.home.processEyebrow ?? "";
  const resolvedTitle = title ?? content?.ui.home.processTitle ?? "";

  return (
    <section className="cv-auto mx-auto max-w-6xl px-5 py-24">
      <p className="text-xs tracking-[0.28em] text-gold uppercase">
        {resolvedEyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl md:text-5xl">
        {resolvedTitle}
      </h2>
      <div className="relative mt-14 pl-8">
        <div className="absolute top-0 bottom-0 left-[7px] w-px bg-gradient-to-b from-gold via-gold/60 to-line" />
        <ol className="space-y-12 list-none p-0 m-0">
          {steps.map((step) => (
            <li key={step.id} id={`step-${step.id}`} className="scroll-reveal relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-8 h-3.5 w-3.5 rounded-full border border-gold bg-background"
              />
              <h3 className="font-display text-2xl text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
