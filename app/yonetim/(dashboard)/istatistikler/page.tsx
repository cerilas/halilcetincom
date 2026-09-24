import { Suspense } from "react";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";
import { GoogleRankTracker } from "@/components/google-rank-tracker";

export default async function IstatistiklerPage(props: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await props.searchParams;
  const site = params.site === "elifay" ? "elifay" : "halilcetin";

  return (
    <Suspense fallback={<div className="p-8 text-muted">İstatistikler yükleniyor...</div>}>
      <div className="h-full space-y-8">
        <GoogleRankTracker site={site} />
        <AnalyticsDashboard site={site} />
      </div>
    </Suspense>
  );
}
