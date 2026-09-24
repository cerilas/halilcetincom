"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Check, Building2 } from "lucide-react";
import { SITES, type SiteId } from "@/lib/sites";

interface SiteSwitcherProps {
  currentSite?: SiteId;
  onSiteChange?: (siteId: SiteId) => void;
  className?: string;
}

export function SiteSwitcher({ currentSite, onSiteChange, className = "" }: SiteSwitcherProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Active site determined from prop, cookie, or url param
  const [activeSite, setActiveSite] = useState<SiteId>(() => {
    if (currentSite) return currentSite;
    if (typeof window !== "undefined") {
      const match = document.cookie.match(/admin_current_site=(halilcetin|elifay)/);
      if (match) return match[1] as SiteId;
    }
    return "halilcetin";
  });

  useEffect(() => {
    if (currentSite && currentSite !== activeSite) {
      setActiveSite(currentSite);
    }
  }, [currentSite]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (siteId: SiteId) => {
    setActiveSite(siteId);
    setOpen(false);

    // Persist in cookie (1 year)
    if (typeof document !== "undefined") {
      document.cookie = `admin_current_site=${siteId}; path=/; max-age=31536000; SameSite=Lax`;
    }

    if (onSiteChange) {
      onSiteChange(siteId);
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set("site", siteId);
      window.location.href = url.pathname + url.search;
    }
  };

  const current = SITES[activeSite] || SITES.halilcetin;

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-card/90 hover:bg-line/40 hover:border-gold/40 transition-all text-xs font-medium shadow-sm backdrop-blur-sm"
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: current.color }} />
          <span className="text-muted text-[11px] uppercase tracking-wider">Klinik:</span>
          <span className="font-semibold text-foreground text-xs">{current.shortName}</span>
        </div>
        <ChevronDown size={14} className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-line bg-card/95 backdrop-blur-xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-line mb-1">
            <p className="text-[11px] font-medium text-muted uppercase tracking-wider">Yönetilen Siteyi Seçin</p>
          </div>

          <div className="space-y-1">
            {(Object.keys(SITES) as SiteId[]).map((siteId) => {
              const site = SITES[siteId];
              const isSelected = siteId === activeSite;

              return (
                <button
                  key={siteId}
                  type="button"
                  onClick={() => handleSelect(siteId)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-gold/15 text-foreground font-semibold border border-gold/30"
                      : "hover:bg-line/50 text-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 text-white shadow-sm"
                      style={{ backgroundColor: siteId === "halilcetin" ? "#c2a582" : "#d9778f" }}
                    >
                      {siteId === "halilcetin" ? "HÇ" : "EA"}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">{site.name}</p>
                      <p className="truncate text-[10px] text-muted">{site.domain}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <Check size={16} className="text-gold shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-2 pt-2 border-t border-line px-2 text-[10px] text-muted text-center">
            Seçilen kliniğin tüm içerik ve mesajları yüklenir.
          </div>
        </div>
      )}
    </div>
  );
}
