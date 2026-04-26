import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.siteSetting.findFirst();
  if (!existing) {
    await prisma.siteSetting.create({
      data: { siteName: "Tronagro Export & Logistics", logoUrl: "" },
    });
  }

  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.create({
      data: {
        type: "RAW",
        slug: "raw-ginger",
        thumbnailUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2",
        translations: {
          create: [
            {
              locale: "en",
              name: "Raw Ginger",
              description: "Fresh Nigerian ginger suitable for export.",
              nutritionalValue: "Contains gingerol and antioxidants",
            },
            {
              locale: "fr",
              name: "Gingembre Cru",
              description: "Gingembre frais du Nigeria pour exportation.",
              nutritionalValue: "Contient du gingérol et des antioxydants",
            },
          ],
        },
      },
    });
  }

  console.log("Seed completed ✅");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });


