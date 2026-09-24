import { redirect } from "next/navigation";

export default async function AdminPage(props: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await props.searchParams;
  const site = params.site ? `?site=${params.site}` : "";
  redirect(`/yonetim/icerik${site}`);
}
