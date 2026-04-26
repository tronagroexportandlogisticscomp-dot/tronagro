import { prisma } from "@/lib/prisma";
import SiteSettingsForm from "./site-settings-form";

export default async function AdminSiteSettingsPage() {
  const settings =
    (await prisma.siteSetting.findFirst()) ??
    (await prisma.siteSetting.create({
      data: {
        siteName: "Tronagro Export & Logistics",
      },
    }));

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
        Site Settings
      </h1>

      <div className="mt-6">
        <SiteSettingsForm initial={settings} />
      </div>
    </div>
  );
}

