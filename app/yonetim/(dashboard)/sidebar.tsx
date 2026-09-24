"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MessageSquare, BookOpen, BarChart3, Calendar, PaintBucket, LogOut, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITES, type SiteId } from "@/lib/sites";
import { useState, useEffect } from "react";

interface MenuItem {
  href: string;
  label: string;
  icon: any;
  halilOnly?: boolean;
}

const menuItems: MenuItem[] = [
  { href: "/yonetim/mesajlar", label: "Gelen Mesajlar", icon: MessageSquare },
  { href: "/yonetim/randevular", label: "Randevu Talepleri", icon: Calendar },
  { href: "/yonetim/istatistikler", label: "İstatistikler", icon: BarChart3 },
  { href: "/yonetim/reels", label: "Instagram Reels", icon: Video },
  { href: "/yonetim/bilgi-bankasi", label: "Bilgi Bankası / Makaleler", icon: BookOpen },
  { href: "/yonetim/ayarlar", label: "Tema Ayarları", icon: PaintBucket, halilOnly: true },
];

export function Sidebar({ currentSite = "halilcetin", onNavigate }: { currentSite?: SiteId; onNavigate?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const getEffectiveSite = (): SiteId => {
    const siteParam = searchParams?.get("site") as SiteId;
    if (siteParam && (siteParam === "halilcetin" || siteParam === "elifay")) return siteParam;
    if (typeof window !== "undefined") {
      const match = document.cookie.match(/admin_current_site=(halilcetin|elifay)/);
      if (match) return match[1] as SiteId;
    }
    return currentSite || "halilcetin";
  };

  const [activeSite, setActiveSite] = useState<SiteId>(getEffectiveSite);

  useEffect(() => {
    const siteParam = searchParams?.get("site") as SiteId;
    if (siteParam && (siteParam === "halilcetin" || siteParam === "elifay")) {
      setActiveSite(siteParam);
    } else if (currentSite) {
      setActiveSite(currentSite);
    }
  }, [searchParams, currentSite]);

  const siteConfig = SITES[activeSite] || SITES.halilcetin;

  const handleLogout = async () => {
    try {
      await fetch("/api/yonetim/logout", { method: "POST" });
    } finally {
      window.location.href = "/yonetim/login";
    }
  };

  const visibleMenuItems = menuItems.filter((item) => {
    if (item.halilOnly && activeSite !== "halilcetin") {
      return false;
    }
    return true;
  });

  const getHref = (baseHref: string) => {
    return `${baseHref}?site=${activeSite}`;
  };

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, targetHref: string) => {
    if (typeof document !== "undefined") {
      document.cookie = `admin_current_site=${activeSite}; path=/; max-age=31536000; SameSite=Lax`;
    }
    onNavigate?.();
  };

  return (
    <aside className="w-64 border-r border-line bg-card flex flex-col shrink-0 min-h-screen relative z-30 select-none">
      <div className="h-16 flex flex-col justify-center px-6 border-b border-line">
        <Link 
          href={getHref("/yonetim/mesajlar")} 
          onClick={(e) => handleItemClick(e, getHref("/yonetim/mesajlar"))}
          className="font-display text-xl leading-tight hover:opacity-85 transition-opacity"
        >
          Yönetim<span className="text-gold">Paneli</span>
        </Link>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: siteConfig.color }} />
          <span className="text-[11px] text-muted truncate">{siteConfig.shortName}</span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1.5">
        {visibleMenuItems.map((item) => {
          const isActive = pathname === item.href || (item.href === "/yonetim/mesajlar" && pathname === "/yonetim");
          const Icon = item.icon;
          const targetHref = getHref(item.href);

          return (
            <Link
              key={item.href}
              href={targetHref}
              onClick={(e) => handleItemClick(e, targetHref)}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer",
                isActive 
                  ? "bg-gold text-white shadow-sm"
                  : "text-muted hover:bg-line/50 hover:text-foreground"
              )}
            >
              <Icon size={18} className={isActive ? "text-white" : "text-muted"} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-line space-y-2">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut size={18} />
          <span>Çıkış Yap</span>
        </button>
      </div>
    </aside>
  );
}
