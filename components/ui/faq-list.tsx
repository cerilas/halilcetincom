import type { Faq } from "@/lib/types";

export function FaqList({
  items,
  groupName = "clinic-faq",
}: {
  items: Faq[];
  groupName?: string;
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq, idx) => (
        <details
          key={faq.id}
          name={groupName}
          open={idx === 0}
          className="group"
        >
          <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-medium text-foreground group-hover:text-gold transition-colors">
              {faq.question}
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-xl font-medium text-gold"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </summary>
          <div className="pb-6">
            <p className="max-w-3xl text-sm leading-7 text-muted">
              {faq.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
