"use client";

import { useState, useRef, useMemo } from "react";
import type { Reel } from "@prisma/client";
import { 
  Plus, 
  Video, 
  Trash2, 
  Edit3, 
  Eye, 
  EyeOff, 
  Upload, 
  Loader2, 
  Sparkles, 
  Heart, 
  MessageCircle, 
  Check, 
  ArrowUp, 
  ArrowDown, 
  Play, 
  X
} from "lucide-react";
import { SITES, type SiteId } from "@/lib/sites";
import { createReel, updateReel, deleteReel } from "@/app/yonetim/actions";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ReelsViewProps {
  initialReels: Reel[];
  currentSite?: string;
}

export function ReelsView({ initialReels, currentSite = "halilcetin" }: ReelsViewProps) {
  const activeSite = (currentSite === "elifay" ? "elifay" : "halilcetin") as SiteId;
  const siteConfig = SITES[activeSite] || SITES.halilcetin;

  const [reels, setReels] = useState<Reel[]>(initialReels);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReel, setEditingReel] = useState<Reel | null>(null);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);

  // Form State
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [compressionInfo, setCompressionInfo] = useState<{
    original?: string;
    compressed?: string;
    savings?: string;
  } | null>(null);

  const defaultProfile = activeSite === "elifay"
    ? { name: "elifay.hairdentcoordination", pic: "/elif-ay-portrait.jpg" }
    : { name: "halilcetin", pic: "/sac-ekim-uzmani-halil-cetin-portre.jpg" };

  const [formData, setFormData] = useState({
    videoUrl: "",
    thumbnailUrl: "",
    profileName: defaultProfile.name,
    profilePic: defaultProfile.pic,
    description: "",
    altText: "",
    likes: 1200,
    comments: 45,
    order: reels.length + 1,
    published: true,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setFormData({
      videoUrl: "",
      thumbnailUrl: "",
      profileName: defaultProfile.name,
      profilePic: defaultProfile.pic,
      description: "",
      altText: "",
      likes: Math.floor(Math.random() * 800) + 800,
      comments: Math.floor(Math.random() * 40) + 20,
      order: reels.length + 1,
      published: true,
    });
    setEditingReel(null);
    setCompressionInfo(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (reel: Reel) => {
    setEditingReel(reel);
    setFormData({
      videoUrl: reel.videoUrl,
      thumbnailUrl: reel.thumbnailUrl || "",
      profileName: reel.profileName,
      profilePic: reel.profilePic || defaultProfile.pic,
      description: reel.description || "",
      altText: (reel as any).altText || "",
      likes: reel.likes,
      comments: reel.comments,
      order: reel.order,
      published: reel.published,
    });
    setCompressionInfo(null);
    setIsModalOpen(true);
  };

  // Video Upload & FFmpeg Compression
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      toast.error("Lütfen geçerli bir video dosyası seçin (MP4, MOV, WebM).");
      return;
    }

    setIsUploading(true);
    setCompressionInfo(null);

    const uploadToast = toast.loading("Video yükleniyor ve FFmpeg ile optimize ediliyor...");

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("clinic", activeSite);

      const res = await fetch("/api/yonetim/reels/upload", {
        method: "POST",
        body,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setFormData((prev) => ({
          ...prev,
          videoUrl: data.videoUrl,
          thumbnailUrl: data.thumbnailUrl,
          altText: prev.altText || `${siteConfig.name} - Canlı Operasyon ve Saç Tedavisi Reels Videosu`,
        }));
        setCompressionInfo({
          original: data.originalSizeFormatted,
          compressed: data.compressedSizeFormatted,
          savings: data.savings,
        });
        toast.success(`Video başarıyla optimize edildi! (${data.savings} tasarruf)`, { id: uploadToast });
      } else {
        toast.error("Video yüklenemedi: " + (data.error || "Bilinmeyen hata"), { id: uploadToast });
      }
    } catch (err: any) {
      toast.error("Yükleme sırasında hata oluştu: " + err.message, { id: uploadToast });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // AI/Auto Suggest SEO Alt Text
  const generateSeoAlt = () => {
    const topic = formData.description.slice(0, 50).trim();
    const clinicName = siteConfig.shortName;
    const suggestions = [
      `${clinicName} Saç Ekimi: ${topic || "Doğal Saç Çizgisi ve Greft Ekimi"} Operasyon Reels Videosu`,
      `${clinicName} Saç Aşısı & PRP Tedavisi ile Güçlü Kökler ve Canlı Sonuçlar`,
      `Gaziantep Saç Ekimi Öncesi ve Sonrası Değişim Süreci — ${clinicName}`,
    ];
    const picked = suggestions[Math.floor(Math.random() * suggestions.length)];
    setFormData((prev) => ({ ...prev, altText: picked }));
    toast.success("SEO uyumlu alt metin oluşturuldu!");
  };

  // Save / Update Reel
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.videoUrl) {
      toast.error("Lütfen bir video yükleyin veya video URL belirtin.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingReel) {
        const updated = await updateReel(editingReel.id, formData, activeSite);
        setReels((prev) => prev.map((r) => (r.id === editingReel.id ? updated : r)));
        toast.success("Reels videosu başarıyla güncellendi.");
      } else {
        const created = await createReel(formData, activeSite);
        setReels((prev) => [...prev, created]);
        toast.success("Yeni Reels videosu yayına alındı.");
      }
      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      toast.error("Kayıt sırasında hata oluştu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Reel
  const handleDelete = async (id: string) => {
    toast("Bu Reels videosunu kalıcı olarak silmek istiyor musunuz?", {
      action: {
        label: "Evet, Sil",
        onClick: async () => {
          try {
            await deleteReel(id, activeSite);
            setReels((prev) => prev.filter((r) => r.id !== id));
            toast.success("Reels videosu silindi.");
          } catch (err: any) {
            toast.error("Silinirken hata oluştu: " + err.message);
          }
        },
      },
      cancel: { label: "İptal", onClick: () => {} },
    });
  };

  // Toggle Published
  const handleTogglePublish = async (reel: Reel) => {
    const newStatus = !reel.published;
    setReels((prev) => prev.map((r) => (r.id === reel.id ? { ...r, published: newStatus } : r)));
    try {
      await updateReel(reel.id, { published: newStatus }, activeSite);
      toast.success(newStatus ? "Video yayına alındı." : "Video gizlendi.");
    } catch (err) {
      toast.error("Durum güncellenirken hata oluştu.");
    }
  };

  // Reorder Reel
  const handleMove = async (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= reels.length) return;

    const reordered = [...reels];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIndex, 0, moved);

    // Update orders
    const updated = reordered.map((r, i) => ({ ...r, order: i + 1 }));
    setReels(updated);

    try {
      await Promise.all([
        updateReel(reordered[index].id, { order: index + 1 }, activeSite),
        updateReel(reordered[newIndex].id, { order: newIndex + 1 }, activeSite),
      ]);
    } catch {
      // silent
    }
  };

  const publishedCount = useMemo(() => reels.filter((r) => r.published).length, [reels]);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card border border-line p-4 sm:p-6 rounded-3xl shadow-sm">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-display font-medium">Instagram Reels Videoları</h1>
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
              style={{
                backgroundColor: `${siteConfig.color}15`,
                color: siteConfig.color,
                borderColor: `${siteConfig.color}30`,
              }}
            >
              {siteConfig.shortName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Anasayfada sergilenen dikey Reels videolarını yönetin, yeni videolar yükleyin ve SEO etiketlerini belirleyin.
          </p>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-xs text-muted border border-line px-3 py-2 rounded-xl bg-background shrink-0">
            <span>Toplam: <strong className="text-foreground">{reels.length}</strong></span>
            <span>•</span>
            <span className="text-green-500">Yayında: <strong>{publishedCount}</strong></span>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-gold text-white font-medium rounded-xl hover:bg-gold/90 transition-all shadow-md cursor-pointer text-xs sm:text-sm whitespace-nowrap"
          >
            <Plus size={16} />
            <span>Yeni Reels Yükle</span>
          </button>
        </div>
      </div>

      {/* Reels Grid: 2 columns on mobile, scaling up to 6 on xl */}
      {reels.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-20 border border-dashed border-line rounded-3xl bg-card/40 text-center p-6">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-4">
            <Video size={28} className="sm:w-8 sm:h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-medium">Henüz Reels Videosu Yok</h3>
          <p className="text-xs sm:text-sm text-muted max-w-md mt-1 mb-6">
            {siteConfig.name} için anasayfada gösterilecek Instagram reels videoları ekleyin.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="flex items-center gap-2 px-5 py-2.5 bg-gold text-white font-medium rounded-xl hover:bg-gold/90 transition-all cursor-pointer text-xs sm:text-sm"
          >
            <Plus size={16} />
            <span>İlk Videoyu Yükle</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
          {reels.map((reel, index) => {
            const alt = (reel as any).altText || reel.description || "Reels videosu";

            return (
              <div
                key={reel.id}
                className={cn(
                  "group relative rounded-2xl border overflow-hidden flex flex-col bg-card transition-all duration-200 hover:shadow-lg hover:border-gold/40 shadow-sm",
                  !reel.published ? "opacity-75 border-dashed" : "border-line"
                )}
              >
                {/* 9:16 Video Preview Card */}
                <div className="relative aspect-[9/16] bg-black overflow-hidden flex items-center justify-center">
                  {reel.thumbnailUrl ? (
                    <img
                      src={reel.thumbnailUrl}
                      alt={alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={reel.videoUrl}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                    />
                  )}

                  {/* Play Button Overlay */}
                  <button
                    type="button"
                    onClick={() => setPreviewVideoUrl(reel.videoUrl)}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors cursor-pointer"
                    aria-label="Videoyu İzle"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={18} className="ml-1 fill-black" />
                    </div>
                  </button>

                  {/* Order & Status Badges */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 pointer-events-none">
                    <span className="px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold shadow">
                      #{reel.order}
                    </span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold backdrop-blur-md shadow",
                        reel.published
                          ? "bg-green-500/90 text-white"
                          : "bg-zinc-700/90 text-zinc-300"
                      )}
                    >
                      {reel.published ? "Yayında" : "Gizli"}
                    </span>
                  </div>

                  {/* Reorder Buttons */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMove(index, "up")}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-black/60 hover:bg-black text-white flex items-center justify-center disabled:opacity-30 transition cursor-pointer"
                      title="Yukarı Taşı"
                      aria-label="Yukarı Taşı"
                    >
                      <ArrowUp size={12} className="sm:w-3.5 sm:h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === reels.length - 1}
                      onClick={() => handleMove(index, "down")}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-black/60 hover:bg-black text-white flex items-center justify-center disabled:opacity-30 transition cursor-pointer"
                      title="Aşağı Taşı"
                      aria-label="Aşağı Taşı"
                    >
                      <ArrowDown size={12} className="sm:w-3.5 sm:h-3.5" />
                    </button>
                  </div>

                  {/* Bottom Stats Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-2 sm:p-2.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between text-white text-[10px] sm:text-[11px] pointer-events-none">
                    <span className="flex items-center gap-1">
                      <Heart size={11} className="fill-red-500 text-red-500" />
                      {reel.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={11} />
                      {reel.comments}
                    </span>
                  </div>
                </div>

                {/* Card Info & Actions */}
                <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] sm:text-xs text-foreground font-medium line-clamp-2" title={reel.description || ""}>
                      {reel.description || <span className="text-muted italic">Açıklama girilmemiş</span>}
                    </p>
                    
                    {alt && (
                      <p className="text-[9px] sm:text-[10px] text-muted line-clamp-1 mt-1 bg-line/30 px-1.5 py-0.5 rounded" title={alt}>
                        🏷️ {alt}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-line flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(reel)}
                      className={cn(
                        "p-1.5 rounded-lg text-xs transition cursor-pointer",
                        reel.published
                          ? "text-muted hover:text-foreground hover:bg-line/40"
                          : "text-green-500 hover:bg-green-500/10"
                      )}
                      title={reel.published ? "Videoyu Gizle" : "Videoyu Yayına Al"}
                      aria-label="Yayından Kaldır / Yayına Al"
                    >
                      {reel.published ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(reel)}
                      className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-line/40 text-xs transition cursor-pointer"
                      title="Düzenle"
                      aria-label="Düzenle"
                    >
                      <Edit3 size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(reel.id)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 text-xs transition cursor-pointer"
                      title="Sil"
                      aria-label="Sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Video Modal Preview */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="relative max-w-sm w-full bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <button
              type="button"
              onClick={() => setPreviewVideoUrl(null)}
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition cursor-pointer"
              aria-label="Kapat"
            >
              <X size={16} />
            </button>
            <video
              src={previewVideoUrl}
              controls
              autoPlay
              className="w-full aspect-[9/16] object-cover"
            />
          </div>
        </div>
      )}

      {/* Create / Edit Modal (Fully scrollable & responsive) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto animate-in fade-in">
          <div className="relative max-w-2xl w-full max-h-[92vh] flex flex-col bg-card border border-line rounded-3xl shadow-2xl overflow-hidden my-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-line bg-background/50 shrink-0">
              <div>
                <h2 className="text-lg sm:text-xl font-display font-medium text-foreground">
                  {editingReel ? "Reels Videosunu Düzenle" : "Yeni Instagram Reels Yükle"}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {siteConfig.name} için dikey video ve SEO optimizasyonu
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-line/40 hover:bg-line text-muted hover:text-foreground flex items-center justify-center transition cursor-pointer shrink-0"
                aria-label="Kapat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Video Upload Area */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-2">
                  Video Dosyası (MP4 / MOV / WebM)
                </label>
                
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "border-2 border-dashed rounded-2xl p-4 sm:p-6 text-center cursor-pointer transition-all",
                    formData.videoUrl
                      ? "border-green-500/40 bg-green-500/5 hover:border-green-500/60"
                      : "border-line hover:border-gold/60 bg-background hover:bg-gold/5"
                  )}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />

                  {isUploading ? (
                    <div className="flex flex-col items-center justify-center py-4 text-gold">
                      <Loader2 size={32} className="animate-spin mb-2" />
                      <p className="text-xs sm:text-sm font-medium">Video sıkıştırılıyor ve optimize ediliyor...</p>
                      <p className="text-[11px] text-muted mt-1">FFmpeg ile web H.264 dönüştürülüyor ve kapak resmi alınıyor.</p>
                    </div>
                  ) : formData.videoUrl ? (
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 py-2">
                      {formData.thumbnailUrl && (
                        <img
                          src={formData.thumbnailUrl}
                          alt="Poster"
                          className="w-14 h-24 object-cover rounded-lg border border-line"
                        />
                      )}
                      <div className="text-center sm:text-left min-w-0">
                        <div className="flex items-center justify-center sm:justify-start gap-2 text-green-500 font-medium text-xs sm:text-sm">
                          <Check size={16} />
                          <span>Video hazır ve optimize edildi</span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-muted truncate max-w-xs mt-0.5 mx-auto sm:mx-0">{formData.videoUrl}</p>
                        {compressionInfo && (
                          <span className="inline-block mt-1 text-[10px] sm:text-[11px] bg-green-500/10 text-green-500 font-semibold px-2 py-0.5 rounded-full border border-green-500/20">
                            {compressionInfo.original} ➔ {compressionInfo.compressed} ({compressionInfo.savings} tasarruf)
                          </span>
                        )}
                        <p className="text-[11px] text-gold mt-1 underline cursor-pointer">Farklı bir video seçmek için tıklayın</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-2">
                        <Upload size={20} className="sm:w-6 sm:h-6" />
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-foreground">Video dosyasını buraya sürükleyin veya seçin</p>
                      <p className="text-[11px] text-muted mt-1">Otomatik olarak mobil & web formatına sıkıştırılır, kapak resmi oluşturulur.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Açıklama / Başlık (Metin)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Örn: Saç aşısı PRP Mezoterapi uzman ellerde! 🌟 Doğal saç çizgisi ve maksimum greft yoğunluğu."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-background text-xs sm:text-sm outline-none focus:border-gold transition resize-none"
                />
              </div>

              {/* SEO Alt Text */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-foreground">
                    SEO Alt Metni & Video Başlığı
                  </label>
                  <button
                    type="button"
                    onClick={generateSeoAlt}
                    className="flex items-center gap-1 text-[11px] text-gold hover:underline font-medium cursor-pointer"
                  >
                    <Sparkles size={12} />
                    <span>Otomatik SEO Başlığı</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={formData.altText}
                  onChange={(e) => setFormData({ ...formData, altText: e.target.value })}
                  placeholder="Örn: Saç Ekim Uzmanı Halil Çetin Doğal Ön Saç Çizgisi ve PRP Uygulaması"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-background text-xs sm:text-sm outline-none focus:border-gold transition"
                />
                <p className="text-[10px] sm:text-[11px] text-muted mt-1">
                  Google görsel ve video aramalarında öne çıkmak için anahtar kelimeli doğal bir tanım yazın.
                </p>
              </div>

              {/* Grid: Likes, Comments, Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Beğeni Sayısı
                  </label>
                  <input
                    type="number"
                    value={formData.likes}
                    onChange={(e) => setFormData({ ...formData, likes: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-line bg-background text-xs sm:text-sm outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Yorum Sayısı
                  </label>
                  <input
                    type="number"
                    value={formData.comments}
                    onChange={(e) => setFormData({ ...formData, comments: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-line bg-background text-xs sm:text-sm outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Görüntülenme Sırası
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-line bg-background text-xs sm:text-sm outline-none focus:border-gold transition"
                  />
                </div>
              </div>

              {/* Published Toggle */}
              <div className="flex items-center justify-between p-3.5 bg-background border border-line rounded-xl">
                <div>
                  <p className="text-xs sm:text-sm font-medium">Sitede Yayınla</p>
                  <p className="text-[11px] text-muted">Aktif edildiğinde anasayfada ziyaretçilere gösterilir.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, published: !formData.published })}
                  className={cn(
                    "w-11 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer",
                    formData.published ? "bg-green-500" : "bg-line"
                  )}
                  aria-label="Yayın durumunu değiştir"
                >
                  <div
                    className={cn(
                      "bg-white w-4 h-4 rounded-full shadow-md transform transition-transform",
                      formData.published ? "translate-x-5" : "translate-x-0"
                    )}
                  />
                </button>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-4 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-line text-xs sm:text-sm font-medium text-muted hover:text-foreground transition cursor-pointer text-center"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploading || !formData.videoUrl}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-gold text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-gold/90 transition-all shadow-md disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? <Loader2 size={16} className="animate-spin" /> : null}
                  <span>{editingReel ? "Değişiklikleri Kaydet" : "Videoyu Yayınla"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
