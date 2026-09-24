"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Building2 } from "lucide-react";
import { Sidebar } from "./sidebar";
import { SiteSwitcher } from "@/components/admin/site-switcher";
import { type SiteId, type SiteConfig } from "@/lib/sites";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: React.ReactNode;
  currentSite: SiteId;
  siteConfig: SiteConfig;
}

export function DashboardShell({ children, currentSite, siteConfig }: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen bg-background text-foreground antialiased selection:bg-gold selection:text-white">
      {/* Desktop Sidebar (visible on md and up) */}
      <div className="hidden md:flex shrink-0">
        <Sidebar currentSite={currentSite} />
      </div>

      {/* Mobile Drawer (visible on < md when open) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative w-72 max-w-[85vw] bg-card h-full shadow-2xl flex flex-col z-10 border-r border-line animate-in slide-in-from-left duration-300">
            {/* Close Button Header */}
            <div className="h-16 flex items-center justify-between px-5 border-b border-line">
              <span className="font-display text-lg">
                Yönetim<span className="text-gold">Paneli</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-line/40 hover:bg-line text-muted hover:text-foreground flex items-center justify-center transition cursor-pointer"
                aria-label="Menüyü Kapat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Sidebar content inside drawer */}
            <div className="flex-1 overflow-y-auto">
              <Sidebar currentSite={currentSite} onNavigate={() => setMobileMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
        {/* Sticky Top Navbar */}
        <header className="h-16 border-b border-line px-4 sm:px-6 lg:px-10 flex items-center justify-between bg-card/80 backdrop-blur-md sticky top-0 z-30 transition-all">
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-9 h-9 rounded-xl border border-line bg-background hover:bg-line/40 flex items-center justify-center text-foreground transition cursor-pointer"
              aria-label="Menüyü Aç"
            >
              <Menu size={20} />
            </button>

            {/* Clinic Info */}
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 animate-pulse"
                style={{ backgroundColor: siteConfig.color }}
              />
              <span className="text-xs sm:text-sm font-semibold text-foreground truncate max-w-[140px] sm:max-w-none">
                {siteConfig.shortName}
              </span>
              <span className="hidden lg:inline text-xs text-muted">
                — {siteConfig.domain}
              </span>
            </div>
          </div>

          {/* Right actions: Clinic Switcher */}
          <div className="flex items-center gap-2">
            <SiteSwitcher currentSite={currentSite} />
          </div>
        </header>

        {/* Page Children with responsive padding */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-10 max-w-full">
          {children}
        </main>
      </div>

      <Toaster position="top-center" richColors theme="system" />
    </div>
  );
}
