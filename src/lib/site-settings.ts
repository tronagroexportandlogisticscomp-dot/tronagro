import { prisma } from "@/lib/prisma";

export async function getSiteSetting() {
  const setting =
    (await prisma.siteSetting.findFirst()) ??
    (await prisma.siteSetting.create({
      data: { siteName: "Tronagro Export & Logistics" },
    }));

  return setting;
}