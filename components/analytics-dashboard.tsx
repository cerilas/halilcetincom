"use client";

import { useState, useEffect, useMemo } from "react";
import { getAnalyticsData } from "@/app/yonetim/actions";
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Users, Eye, Clock, MapPin, Loader2 } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { SITES, type SiteId } from "@/lib/sites";
import { cn } from "@/lib/utils";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export function AnalyticsDashboard({ site = "halilcetin" }: { site?: string }) {
  const activeSite = (site === "elifay" ? "elifay" : "halilcetin") as SiteId;
  const siteConfig = SITES[activeSite] || SITES.halilcetin;

  const [days, setDays] = useState<number>(7);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getAnalyticsData(days, activeSite).then((res) => {
      if (isMounted) {
        setData(res || []);
        setLoading(false);
      }
    }).catch(() => {
      if (isMounted) {
        setData([]);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [days, activeSite]);

  // Compute metrics
  const metrics = useMemo(() => {
    const totalVisits = data.length;
    const uniqueSessions = new Set(data.map((d) => d.sessionId)).size;
    
    const visitsWithDuration = data.filter((d) => d.duration > 0);
    const avgDuration = visitsWithDuration.length > 0 
      ? Math.floor(visitsWithDuration.reduce((acc, curr) => acc + curr.duration, 0) / visitsWithDuration.length)
      : 0;

    // Top pages
    const pageCounts = data.reduce((acc: any, curr) => {
      try {
        const path = new URL(curr.url).pathname;
        acc[path] = (acc[path] || 0) + 1;
      } catch {
        const path = curr.url || "/";
        acc[path] = (acc[path] || 0) + 1;
      }
      return acc;
    }, {});

    const topPages = Object.entries(pageCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a: any, b: any) => (b.count as number) - (a.count as number))
      .slice(0, 5);

    // Group by Date for chart
    const dateCounts: Record<string, { visits: number; sessions: Set<string> }> = {};
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const str = d.toLocaleDateString("tr-TR", { month: "short", day: "numeric" });
      dateCounts[str] = { visits: 0, sessions: new Set() };
    }

    data.forEach((item) => {
      const d = new Date(item.createdAt);
      const str = d.toLocaleDateString("tr-TR", { month: "short", day: "numeric" });
      if (dateCounts[str]) {
        dateCounts[str].visits += 1;
        dateCounts[str].sessions.add(item.sessionId);
      }
    });

    const chartData = Object.entries(dateCounts).map(([date, val]) => ({
      date,
      visits: val.visits,
      unique: val.sessions.size,
    }));

    // Top Countries
    const countryCounts = data.reduce((acc: any, curr) => {
      const c = curr.country || "Bilinmiyor";
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {});
    const topCountries = Object.entries(countryCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a: any, b: any) => (b.count as number) - (a.count as number));

    return { totalVisits, uniqueSessions, avgDuration, topPages, chartData, topCountries };
  }, [data, days]);

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m} dk ${s} sn`;
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card border border-line p-4 sm:p-6 rounded-3xl shadow-sm">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-foreground">Trafik & Ziyaretçi Analizi</h1>
            <span 
              className="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
              style={{ 
                backgroundColor: `${siteConfig.color}15`, 
                color: siteConfig.color,
                borderColor: `${siteConfig.color}30`
              }}
            >
              {siteConfig.shortName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-muted mt-1">{siteConfig.name} ziyaretçi verileri ve performans</p>
        </div>
        
        <div className="flex bg-background border border-line p-1 rounded-xl overflow-x-auto w-full sm:w-auto max-w-full no-scrollbar">
          {[
            { label: "Bugün", value: 1 },
            { label: "3 Gün", value: 3 },
            { label: "1 Hafta", value: 7 },
            { label: "1 Ay", value: 30 },
            { label: "3 Ay", value: 90 },
            { label: "1 Yıl", value: 365 },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setDays(opt.value)}
              className={cn(
                "px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-all cursor-pointer",
                days === opt.value
                  ? "bg-card text-foreground shadow-sm ring-1 ring-line/50 font-semibold"
                  : "text-muted hover:text-foreground hover:bg-line/20"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center border border-line rounded-3xl bg-card">
          <Loader2 className="w-8 h-8 animate-spin text-gold" />
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
            <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 shadow-sm">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted">Toplam Ziyaret</p>
                <p className="text-xl sm:text-2xl font-bold text-foreground">{metrics.totalVisits}</p>
              </div>
            </div>
            <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 shadow-sm">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted">Tekil Ziyaretçi</p>
                <p className="text-xl sm:text-2xl font-bold text-foreground">{metrics.uniqueSessions}</p>
              </div>
            </div>
            <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 shadow-sm">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted">Ortalama Süre</p>
                <p className="text-xl sm:text-2xl font-bold text-foreground">{formatDuration(metrics.avgDuration)}</p>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Chart */}
            <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:col-span-2 shadow-sm">
              <h2 className="text-base sm:text-lg font-medium mb-4 sm:mb-6 text-foreground">Trafik Grafiği</h2>
              <div className="h-[240px] sm:h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metrics.chartData}>
                    <XAxis dataKey="date" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', borderRadius: '12px' }}
                      itemStyle={{ color: 'var(--foreground)' }}
                    />
                    <Line type="monotone" name="Toplam" dataKey="visits" stroke="var(--gold)" strokeWidth={3} dot={false} />
                    <Line type="monotone" name="Tekil" dataKey="unique" stroke="#3b82f6" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Pages */}
            <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
              <h2 className="text-base sm:text-lg font-medium mb-4 sm:mb-6 text-foreground">En Çok Ziyaret Edilen Sayfalar</h2>
              <div className="space-y-3 sm:space-y-4">
                {metrics.topPages.map((page, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 border-b border-line/40 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-xs sm:text-sm truncate max-w-[180px] sm:max-w-[200px] text-foreground" title={page.name}>
                      {page.name === "/" ? "/ (Anasayfa)" : page.name}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold bg-line/40 px-2.5 py-1 rounded-md shrink-0">{page.count as number}</span>
                  </div>
                ))}
                {metrics.topPages.length === 0 && (
                  <p className="text-muted text-xs sm:text-sm">Bu klinik için henüz ziyaret kaydı bulunmuyor.</p>
                )}
              </div>
            </div>
          </div>

          {/* Location / Map Row */}
          <div className="bg-card border border-line rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col md:flex-row gap-6 shadow-sm">
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium mb-4 sm:mb-6 flex items-center gap-2 text-foreground">
                <MapPin className="w-5 h-5 text-gold" /> Konuma Göre Ziyaretler
              </h2>
              <div className="space-y-3 sm:space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {metrics.topCountries.map((country, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-line/50 pb-2 last:border-0">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span className="text-xs bg-line/50 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full font-medium">{i + 1}</span>
                      <span className="text-xs sm:text-sm font-medium text-foreground">{country.name}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold">{country.count as number}</span>
                  </div>
                ))}
                {metrics.topCountries.length === 0 && (
                  <p className="text-muted text-xs sm:text-sm">Henüz veri yok.</p>
                )}
              </div>
            </div>
            <div className="flex-[2] hidden md:block bg-background/50 rounded-2xl overflow-hidden border border-line">
              <ComposableMap projection="geoMercator" projectionConfig={{ scale: 100 }}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="var(--line)"
                        stroke="var(--card)"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: { fill: "var(--gold)", outline: "none" },
                          pressed: { outline: "none" },
                        }}
                      />
                    ))
                  }
                </Geographies>
              </ComposableMap>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
