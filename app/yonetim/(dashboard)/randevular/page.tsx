import { getAppointments, getAppointmentSettings } from "../../actions";
import { AppointmentsView } from "./appointments-view";
import { cookies } from "next/headers";
import { type SiteId, SITES } from "@/lib/sites";

export const dynamic = "force-dynamic";

export default async function RandevularPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const site = (params.site || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;

  let appointments: any[] = [];
  let settings: any = null;

  try {
    const [fetchedAppointments, fetchedSettings] = await Promise.all([
      getAppointments(site),
      getAppointmentSettings(site)
    ]);
    appointments = fetchedAppointments;
    settings = fetchedSettings;
  } catch (err) {
    console.error("RandevularPage load error:", err);
  }

  const defaultSettings = settings || {
    id: site === "elifay" ? "elifay" : "default",
    workingDays: "1,2,3,4,5,6",
    startTime: "09:00",
    endTime: "19:00",
    slotDuration: 60,
    concurrentLimit: 2,
    notifyPhones: site === "elifay" ? "5364916040,5304492922" : "",
    updatedAt: new Date()
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h1 className="font-display text-3xl">Randevu Yönetimi</h1>
        <p className="text-muted mt-1 text-sm">
          {SITES[site]?.name || "Klinik"} randevu taleplerini ve randevu ayarlarını buradan yönetebilirsiniz.
        </p>
      </div>
      <AppointmentsView initialAppointments={appointments} settings={defaultSettings} currentSite={site} />
    </div>
  );
}
