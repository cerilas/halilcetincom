"use client";

import { useState, useEffect } from "react";
import type { SiteId } from "@/lib/sites";
import { type Inquiry } from "@/lib/types";
import { markInquiryRead, removeInquiry } from "../../actions";
import { Phone, Mail, Clock, Check, Trash2, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function InboxView({ initialInquiries, currentSite = "halilcetin" }: { initialInquiries: Inquiry[]; currentSite?: SiteId }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  useEffect(() => {
    setInquiries(initialInquiries);
    setSelectedId(null);
  }, [initialInquiries, currentSite]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;
  
  const totalPages = Math.ceil(inquiries.length / ITEMS_PER_PAGE) || 1;
  const paginatedInquiries = inquiries.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const selectedInquiry = inquiries.find((i) => i.id === selectedId);

  const handleMarkRead = async (id: string) => {
    setInquiries((prev) => 
      prev.map((i) => (i.id === id ? { ...i, isRead: true } : i))
    );
    await markInquiryRead(id, currentSite);
  };

  const handleDelete = async (id: string) => {
    toast("Bu mesajı tamamen silmek istediğinize emin misiniz?", {
      action: {
        label: "Evet, Sil",
        onClick: async () => {
          setInquiries((prev) => prev.filter((i) => i.id !== id));
          if (selectedId === id) setSelectedId(null);
          
          await removeInquiry(id, currentSite);
          toast.success("Mesaj başarıyla silindi.");
        },
      },
      cancel: { label: "İptal", onClick: () => {} },
    });
  };

  const selectMessage = (inquiry: Inquiry) => {
    setSelectedId(inquiry.id);
    if (!inquiry.isRead) {
      handleMarkRead(inquiry.id);
    }
  };

  if (inquiries.length === 0) {
    return (
      <div className="flex-1 rounded-3xl border border-line bg-card flex flex-col items-center justify-center p-8 text-center min-h-[350px]">
        <Mail size={40} className="text-muted opacity-40 mb-3" />
        <p className="text-foreground font-medium text-base">Gelen kutusu boş.</p>
        <p className="text-muted text-xs mt-1">İletişim formundan yeni talep geldiğinde burada görünecektir.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row gap-4 sm:gap-6 overflow-hidden min-h-[500px]">
      {/* Message List (Hidden on mobile when a message is selected) */}
      <div
        className={cn(
          "w-full md:w-1/3 flex flex-col border border-line rounded-3xl bg-card overflow-hidden transition-all",
          selectedId ? "hidden md:flex" : "flex"
        )}
      >
        <div className="p-4 border-b border-line bg-background/50 flex items-center justify-between">
          <h2 className="font-medium text-sm text-foreground">Mesajlar ({inquiries.length})</h2>
          <span className="text-xs text-muted">
            {inquiries.filter((i) => !i.isRead).length} okunmamış
          </span>
        </div>
        
        <div className="flex-1 overflow-y-auto divide-y divide-line/40">
          {paginatedInquiries.map((inq) => (
            <button
              key={inq.id}
              onClick={() => selectMessage(inq)}
              className={cn(
                "w-full text-left p-4 sm:p-5 transition-colors flex flex-col gap-1.5 cursor-pointer",
                selectedId === inq.id ? "bg-line/20" : "hover:bg-line/10",
                !inq.isRead ? "bg-gold/5" : ""
              )}
            >
              <div className="flex justify-between items-start w-full">
                <span className={cn("text-sm", !inq.isRead ? "font-bold text-foreground" : "font-medium text-muted")}>
                  {inq.name}
                </span>
                {!inq.isRead && (
                  <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-1.5 ml-2" />
                )}
              </div>
              <span className={cn("text-xs line-clamp-2 w-full", !inq.isRead ? "text-foreground/90 font-medium" : "text-muted")}>
                {inq.message}
              </span>
              <span className="text-[10px] text-muted flex items-center gap-1 mt-0.5">
                <Clock size={10} />
                {new Date(inq.createdAt).toLocaleString("tr-TR", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </span>
            </button>
          ))}
        </div>
        
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="p-3 sm:p-4 border-t border-line bg-background/50 flex items-center justify-between text-xs sm:text-sm">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-line bg-card disabled:opacity-40 hover:bg-line/20 transition-colors cursor-pointer"
            >
              Önceki
            </button>
            <span className="text-muted">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-line bg-card disabled:opacity-40 hover:bg-line/20 transition-colors cursor-pointer"
            >
              Sonraki
            </button>
          </div>
        )}
      </div>

      {/* Message Details (On mobile: shown only when message is selected; on desktop: always shown) */}
      <div
        className={cn(
          "flex-1 flex-col border border-line rounded-3xl bg-card overflow-hidden",
          selectedId ? "flex" : "hidden md:flex"
        )}
      >
        {selectedInquiry ? (
          <>
            {/* Toolbar */}
            <div className="p-3 sm:p-4 border-b border-line bg-background/50 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-background text-xs font-semibold text-foreground hover:bg-line/30 transition cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Mesajlara Dön</span>
              </button>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={() => handleMarkRead(selectedInquiry.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line text-xs font-medium text-muted hover:text-foreground hover:bg-line/30 transition-colors cursor-pointer"
                  title="Okundu İşaretle"
                >
                  <Check size={14} />
                  <span className="hidden sm:inline">Okundu İşaretle</span>
                </button>
                <button
                  onClick={() => handleDelete(selectedInquiry.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-500/20 text-xs font-medium text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                  title="Sil"
                >
                  <Trash2 size={14} />
                  <span className="hidden sm:inline">Sil</span>
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
              <div className="flex flex-col gap-6 max-w-2xl">
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-medium text-foreground">{selectedInquiry.name}</h2>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    {new Date(selectedInquiry.createdAt).toLocaleString("tr-TR", { dateStyle: "full", timeStyle: "short" })}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-5 border-y border-line/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Phone size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs text-muted">Telefon</p>
                      <a href={`tel:${selectedInquiry.phone.replace(/\s+/g, "")}`} className="text-sm font-semibold hover:text-gold transition-colors truncate block">
                        {selectedInquiry.phone}
                      </a>
                    </div>
                  </div>
                  
                  {selectedInquiry.email ? (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                        <Mail size={18} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs text-muted">E-Posta</p>
                        <a href={`mailto:${selectedInquiry.email}`} className="text-sm font-semibold hover:text-gold transition-colors truncate block">
                          {selectedInquiry.email}
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div>
                  <h3 className="text-xs tracking-widest text-muted uppercase mb-2.5 font-semibold">Mesaj İçeriği</h3>
                  <div className="p-4 sm:p-5 rounded-2xl bg-background/60 border border-line text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                    {selectedInquiry.message}
                  </div>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${selectedInquiry.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold/90 transition shadow-sm"
                  >
                    <Phone size={16} /> Müşteriyi Ara
                  </a>
                  {selectedInquiry.email ? (
                    <a
                      href={`mailto:${selectedInquiry.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-background px-5 py-3 text-sm font-medium text-foreground hover:bg-line/30 transition"
                    >
                      <Mail size={16} /> E-Posta Gönder
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted gap-3 p-8 text-center">
            <Mail size={44} className="opacity-25" />
            <p className="text-sm">Okumak için listeden bir mesaj seçin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
