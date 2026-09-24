"use client";

import { useState } from "react";
import { updateAppointmentSettings, updateAppointmentStatus, deleteAppointment } from "../../actions";
import { toast } from "sonner";
import { Check, X, Clock, Settings, Users, Save, Calendar as CalendarIcon, Phone, Mail, ChevronLeft, ChevronRight, ArrowUpDown, Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Appointment = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  type: string;
  date: Date;
  status: string;
  createdAt: Date;
};

type SettingsType = {
  workingDays: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  concurrentLimit: number;
  notifyPhones: string;
};

const DAYS = [
  { value: "1", label: "Pzt" },
  { value: "2", label: "Sal" },
  { value: "3", label: "Çar" },
  { value: "4", label: "Per" },
  { value: "5", label: "Cum" },
  { value: "6", label: "Cmt" },
  { value: "0", label: "Paz" },
];

export function AppointmentsView({ initialAppointments, settings, currentSite }: { initialAppointments: Appointment[], settings: SettingsType, currentSite?: string }) {
  const [activeTab, setActiveTab] = useState<"list" | "settings">("list");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Pagination & Sorting State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [sortBy, setSortBy] = useState<"createdAt" | "date">("createdAt");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");

  const sortedAppointments = [...appointments].sort((a, b) => {
    const valA = new Date(a[sortBy]).getTime();
    const valB = new Date(b[sortBy]).getTime();
    if (sortOrder === "asc") return valA - valB;
    return valB - valA;
  });

  const totalPages = Math.ceil(sortedAppointments.length / itemsPerPage);
  const paginatedAppointments = sortedAppointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Settings State
  const [workingDays, setWorkingDays] = useState<string[]>(settings.workingDays ? settings.workingDays.split(",") : ["1","2","3","4","5","6"]);
  const [startTime, setStartTime] = useState(settings.startTime || "09:00");
  const [endTime, setEndTime] = useState(settings.endTime || "19:00");
  const [slotDuration, setSlotDuration] = useState(settings.slotDuration || 60);
  const [concurrentLimit, setConcurrentLimit] = useState(settings.concurrentLimit || 2);
  const [notifyPhones, setNotifyPhones] = useState(settings.notifyPhones || "");

  const toggleDay = (val: string) => {
    setWorkingDays(prev => 
      prev.includes(val) ? prev.filter(d => d !== val) : [...prev, val]
    );
  };

  const saveSettings = async () => {
    try {
      setIsSaving(true);
      await updateAppointmentSettings({
        workingDays: workingDays.join(","),
        startTime,
        endTime,
        slotDuration,
        concurrentLimit,
        notifyPhones
      }, currentSite);
      toast.success("Ayarlar başarıyla kaydedildi.");
    } catch (error) {
      toast.error("Ayarlar kaydedilirken bir hata oluştu.");
    } finally {
      setIsSaving(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateAppointmentStatus(id, status);
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      toast.success(`Randevu durumu güncellendi: ${status === "APPROVED" ? "Onaylandı" : status === "REJECTED" ? "İptal Edildi" : "Beklemede"}`);
    } catch (error) {
      toast.error("Durum güncellenirken bir hata oluştu.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      await deleteAppointment(id);
      setAppointments(prev => prev.filter(a => a.id !== id));
      toast.success("Randevu kalıcı olarak silindi.");
      setDeleteModalOpen(null);
    } catch (error) {
      toast.error("Randevu silinirken bir hata oluştu.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-medium text-foreground">Randevu Talepleri</h1>
          <p className="text-xs sm:text-sm text-muted mt-0.5">Hasta randevu akışını ve klinik kontenjanlarını yönetin</p>
        </div>

        <div className="flex bg-line/20 p-1 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("list")}
            className={cn(
              "flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer text-center",
              activeTab === "list" ? "bg-background shadow-sm text-foreground font-semibold" : "text-muted hover:text-foreground"
            )}
          >
            Talepler ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={cn(
              "flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer text-center",
              activeTab === "settings" ? "bg-background shadow-sm text-foreground font-semibold" : "text-muted hover:text-foreground"
            )}
          >
            Randevu Ayarları
          </button>
        </div>
      </div>

      {activeTab === "list" && (
        <div className="space-y-4">
          {appointments.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card border border-line p-3 sm:p-4 rounded-2xl">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs sm:text-sm font-medium text-muted">Sırala:</span>
                
                <div className="flex bg-line/20 p-0.5 rounded-lg items-center">
                  <button
                    onClick={() => setSortBy("createdAt")}
                    className={cn(
                      "px-2.5 sm:px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer", 
                      sortBy === "createdAt" ? "bg-background shadow-sm text-foreground" : "text-muted hover:text-foreground"
                    )}
                  >
                    Kayıt Tarihi
                  </button>
                  <button
                    onClick={() => setSortBy("date")}
                    className={cn(
                      "px-2.5 sm:px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer", 
                      sortBy === "date" ? "bg-background shadow-sm text-foreground" : "text-muted hover:text-foreground"
                    )}
                  >
                    Randevu Tarihi
                  </button>
                </div>

                <button 
                  onClick={() => setSortOrder(prev => prev === "desc" ? "asc" : "desc")}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-line/10 hover:bg-line/30 rounded-lg text-xs font-medium text-foreground transition-colors border border-line cursor-pointer"
                >
                  <ArrowUpDown className="w-3 h-3 text-gold" />
                  <span>{sortOrder === "desc" ? "Yeni ➔ Eski" : "Eski ➔ Yeni"}</span>
                </button>
              </div>

              <div className="text-xs text-muted">
                Toplam <strong className="text-foreground">{appointments.length}</strong> randevu
              </div>
            </div>
          )}

          {appointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted bg-card border border-dashed border-line rounded-3xl p-6 text-center">
              <CalendarIcon className="w-12 h-12 mb-3 opacity-30 text-gold" />
              <p className="font-medium text-foreground text-sm">Henüz randevu talebi bulunmuyor.</p>
              <p className="text-xs text-muted mt-1">Web sitesinden randevu alındığında bu ekrana anında düşecektir.</p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {paginatedAppointments.map((app) => (
                <div 
                  key={app.id} 
                  className="bg-card border border-line p-4 sm:p-6 rounded-2xl sm:rounded-3xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all hover:border-gold/40 shadow-sm"
                >
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                        app.status === "PENDING" && "bg-amber-500/10 text-amber-500 border-amber-500/30",
                        app.status === "APPROVED" && "bg-green-500/10 text-green-500 border-green-500/30",
                        app.status === "REJECTED" && "bg-red-500/10 text-red-500 border-red-500/30",
                        app.status === "CANCELLED_BY_PATIENT" && "bg-zinc-500/10 text-zinc-400 border-zinc-500/30",
                      )}>
                        {app.status === "PENDING" ? "⏳ Bekliyor" : app.status === "APPROVED" ? "✓ Onaylandı" : app.status === "CANCELLED_BY_PATIENT" ? "Hasta İptal Etti" : "✗ Reddedildi"}
                      </span>
                      <span className="text-xs text-muted">
                        Talep: {new Date(app.createdAt).toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium text-foreground">{app.name}</h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted">
                      <span className="flex items-center gap-1.5 px-2 py-0.5 bg-gold/10 text-gold rounded-md font-semibold text-xs border border-gold/20">
                        {app.type}
                      </span>
                      <span className="flex items-center gap-1.5 text-foreground font-medium">
                        <CalendarIcon className="w-3.5 h-3.5 text-gold shrink-0" />
                        {new Date(app.date).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}
                      </span>
                      <a href={`tel:${app.phone.replace(/\s+/g, "")}`} className="flex items-center gap-1.5 text-foreground font-semibold hover:text-gold transition">
                        <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                        {app.phone}
                      </a>
                      {app.email && (
                        <a href={`mailto:${app.email}`} className="flex items-center gap-1.5 hover:text-gold transition">
                          <Mail className="w-3.5 h-3.5 text-muted shrink-0" />
                          {app.email}
                        </a>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Buttons: 2-col on mobile, flex on desktop */}
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 pt-3 border-t border-line/40 lg:pt-0 lg:border-t-0 shrink-0">
                    {app.status !== "CANCELLED_BY_PATIENT" && (
                      <>
                        {app.status !== "APPROVED" && (
                          <button 
                            type="button"
                            onClick={() => updateStatus(app.id, "APPROVED")}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-green-500/10 text-green-500 rounded-xl hover:bg-green-500/20 text-xs font-semibold border border-green-500/20 transition cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Onayla</span>
                          </button>
                        )}
                        {app.status !== "REJECTED" && (
                          <button 
                            type="button"
                            onClick={() => updateStatus(app.id, "REJECTED")}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 text-xs font-semibold border border-red-500/20 transition cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>İptal Et</span>
                          </button>
                        )}
                        {app.status !== "PENDING" && (
                          <button 
                            type="button"
                            onClick={() => updateStatus(app.id, "PENDING")}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-amber-500/10 text-amber-500 rounded-xl hover:bg-amber-500/20 text-xs font-semibold border border-amber-500/20 transition cursor-pointer"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Beklemeye Al</span>
                          </button>
                        )}
                      </>
                    )}

                    <button 
                      type="button"
                      onClick={() => setDeleteModalOpen(app.id)}
                      className="flex items-center justify-center p-2 rounded-xl text-red-500 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition cursor-pointer"
                      title="Randevuyu Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination UI */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                type="button"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-line rounded-xl hover:bg-line/20 disabled:opacity-40 transition-colors bg-card cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs sm:text-sm font-medium px-4 bg-card border border-line py-1.5 rounded-xl">
                Sayfa {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-line rounded-xl hover:bg-line/20 disabled:opacity-40 transition-colors bg-card cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {deleteModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
              <div className="bg-card border border-line rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl">
                <div className="w-14 h-14 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-medium text-center mb-1 text-foreground">Randevuyu Sil</h3>
                <p className="text-muted text-center text-xs sm:text-sm mb-6">
                  Bu randevuyu kalıcı olarak silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
                </p>
                
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDelete(deleteModalOpen)}
                    disabled={isDeleting}
                    className="w-full py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-semibold transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Evet, Sil"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteModalOpen(null)}
                    disabled={isDeleting}
                    className="w-full py-2.5 bg-transparent border border-line text-foreground hover:bg-line/20 rounded-xl text-sm font-medium transition cursor-pointer"
                  >
                    Vazgeç
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "settings" && (
        <div className="bg-card border border-line rounded-3xl p-4 sm:p-6 md:p-8 max-w-3xl">
          <div className="space-y-6 sm:space-y-8">
            {/* Working Days */}
            <div>
              <h2 className="text-sm sm:text-base font-medium mb-3 flex items-center gap-2 text-foreground">
                <CalendarIcon className="w-4 h-4 text-gold" /> Çalışma Günleri
              </h2>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {DAYS.map(day => (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => toggleDay(day.value)}
                    className={cn(
                      "px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors border cursor-pointer",
                      workingDays.includes(day.value) 
                        ? "bg-gold text-white border-gold shadow-sm font-semibold" 
                        : "bg-background text-muted border-line hover:border-gold/50"
                    )}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hours and Slot Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-sm sm:text-base font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Clock className="w-4 h-4 text-gold" /> Mesai Saatleri
                </h2>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label className="block text-xs text-muted mb-1">Başlangıç</label>
                    <input 
                      type="time" 
                      value={startTime} 
                      onChange={e => setStartTime(e.target.value)}
                      className="w-full bg-background border border-line rounded-xl px-3 py-2 text-sm outline-none focus:border-gold"
                    />
                  </div>
                  <span className="text-muted mt-5 font-bold">-</span>
                  <div className="flex-1">
                    <label className="block text-xs text-muted mb-1">Bitiş</label>
                    <input 
                      type="time" 
                      value={endTime} 
                      onChange={e => setEndTime(e.target.value)}
                      className="w-full bg-background border border-line rounded-xl px-3 py-2 text-sm outline-none focus:border-gold"
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-sm sm:text-base font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Settings className="w-4 h-4 text-gold" /> Randevu Seans Süresi
                </h2>
                <div>
                  <label className="block text-xs text-muted mb-1">Aralık Seçimi</label>
                  <div className="flex bg-background border border-line p-1 rounded-xl w-full">
                    {[
                      { label: "30 dk", value: 30 },
                      { label: "1 Saat", value: 60 },
                      { label: "1.5 Saat", value: 90 },
                      { label: "2 Saat", value: 120 },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSlotDuration(opt.value)}
                        className={cn(
                          "flex-1 px-1.5 sm:px-2 py-1.5 sm:py-2 text-xs font-medium rounded-lg transition-all cursor-pointer text-center",
                          slotDuration === opt.value
                            ? "bg-gold text-white font-semibold shadow-sm"
                            : "text-muted hover:text-foreground hover:bg-line/20"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Capacity Limit */}
            <div>
              <h2 className="text-sm sm:text-base font-medium mb-3 flex items-center gap-2 text-foreground">
                <Users className="w-4 h-4 text-gold" /> Kapasite Ayarları
              </h2>
              <div>
                <label className="block text-xs text-muted mb-1.5">Eşzamanlı Randevu Limiti (Aynı saat dilimine kaç kişi randevu alabilir?)</label>
                <input 
                  type="number" 
                  min={1}
                  max={20}
                  value={concurrentLimit}
                  onChange={e => setConcurrentLimit(Number(e.target.value))}
                  className="w-full sm:max-w-[200px] bg-background border border-line rounded-xl px-4 py-2 text-sm outline-none focus:border-gold"
                />
              </div>
            </div>

            {/* SMS Notifications */}
            <div>
              <h2 className="text-sm sm:text-base font-medium mb-3 flex items-center gap-2 text-foreground">
                <Phone className="w-4 h-4 text-gold" /> SMS Bildirim Numaraları
              </h2>
              <div>
                <label className="block text-xs text-muted mb-1.5">Yeni randevu alındığında SMS ile haber verilecek telefonlar (Virgülle ayırın)</label>
                <input 
                  type="text" 
                  placeholder="05xxxxxxxxx, 05xxxxxxxxx"
                  value={notifyPhones}
                  onChange={e => setNotifyPhones(e.target.value)}
                  className="w-full bg-background border border-line rounded-xl px-4 py-2 text-sm outline-none focus:border-gold"
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-5 border-t border-line">
              <button
                type="button"
                onClick={saveSettings}
                disabled={isSaving}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gold text-white rounded-xl font-semibold hover:bg-gold/90 transition shadow-md disabled:opacity-50 cursor-pointer text-sm"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>Ayarları Kaydet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
