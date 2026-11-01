import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { localizedPath } from "@/lib/utils";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function Breadcrumbs({
  items,
  lang = "tr",
  className = "",
}: {
  items: BreadcrumbItem[];
  lang?: string;
  className?: string;
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items, lang)} />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-1.5 text-xs tracking-wide text-muted ${className}`}
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    size={13}
                    aria-hidden="true"
                    className="text-muted/50 shrink-0 rtl:rotate-180"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="text-gold font-medium line-clamp-1 max-w-[260px] sm:max-w-md"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={localizedPath(lang, item.path)}
                    className="hover:text-gold transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
