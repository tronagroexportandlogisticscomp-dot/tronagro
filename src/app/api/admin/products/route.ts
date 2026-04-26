// import { prisma } from "@/lib/prisma";
// import { NextRequest } from "next/server";
// import { revalidatePath } from "next/cache";

// type Body = {
//   slug?: string;
//   type?: "RAW" | "PROCESSED";
//   category?: string | null;
// };

// export async function POST(req: NextRequest) {
//   const body = (await req.json().catch(() => null)) as Body | null;

//   if (!body) {
//     return Response.json({ error: "Body required" }, { status: 400 });
//   }

//   const slug = (body.slug ?? "").trim();
//   const type = body.type;
//   const category =
//     body.category === null || typeof body.category === "string"
//       ? body.category?.trim() || null
//       : null;

//   if (!slug) {
//     return Response.json({ error: "Slug is required" }, { status: 400 });
//   }

//   if (type !== "RAW" && type !== "PROCESSED") {
//     return Response.json({ error: "Valid type is required" }, { status: 400 });
//   }

//   try {
//     const product = await prisma.product.create({
//   data: {
//     slug,
//     type,
//     category,
//   },
// });

// // 🔥 ADD THIS HERE
// revalidatePath("/admin/products");
// revalidatePath("/products");
// revalidatePath("/");

// return Response.json({ ok: true, product });
//     // const product = await prisma.product.create({
//     //   data: {
//     //     slug,
//     //     type,
//     //     category,
//     //   },
//     // });

//     // return Response.json({ ok: true, product });

//   } catch (e: unknown) {
//     const message = e instanceof Error ? e.message : "Create failed";
//     return Response.json({ error: message }, { status: 400 });
//   }
// }

import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";


export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { translations: true },
  });

  return Response.json({ ok: true, count: products.length, products });
}

type Body = {
  slug?: string;
  type?: "RAW" | "PROCESSED";
  category?: string | null;
  thumbnailUrl?: string | null;
  translation?: {
    locale: string;
    name: string;
    description: string;
    nutritionalValue?: string | null;
  };
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body) {
    return Response.json({ error: "Body required" }, { status: 400 });
  }

  const slug = (body.slug ?? "").trim();
  const type = body.type;
  const category =
    body.category === null || typeof body.category === "string"
      ? body.category?.trim() || null
      : null;

  // ✅ validation (from old code)
  if (!slug) {
    return Response.json({ error: "Slug is required" }, { status: 400 });
  }

  if (type !== "RAW" && type !== "PROCESSED") {
    return Response.json({ error: "Valid type is required" }, { status: 400 });
  }

  try {
    // ✅ improved create (new code + old logic)
    const product = await prisma.product.create({
      data: {
        slug,
        type,
        category,
        thumbnailUrl: body.thumbnailUrl?.trim() || null,

        translations: body.translation
          ? {
              create: {
                locale: body.translation.locale,
                name: body.translation.name,
                description: body.translation.description,
                nutritionalValue:
                  body.translation.nutritionalValue || null,
              },
            }
          : undefined,
      },
      include: {
        translations: true,
      },
    });

    // ✅ refresh pages
    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");

    return Response.json({ ok: true, product });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Create failed";
    return Response.json({ error: message }, { status: 400 });
  }
}
