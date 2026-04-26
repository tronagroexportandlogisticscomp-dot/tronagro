// // import { prisma } from "@/lib/prisma";
// // import { NextRequest } from "next/server";

// // export async function POST(req: NextRequest) {
// //   const body = await req.json().catch(() => null);

// //   const title = (body?.title ?? "").trim();
// //   const imageUrl = (body?.imageUrl ?? "").trim();

// //   if (!title || !imageUrl) {
// //     return Response.json(
// //       { error: "title and imageUrl are required" },
// //       { status: 400 }
// //     );
// //   }

// //   const profile =
// //     (await prisma.companyProfile.findFirst()) ??
// //     (await prisma.companyProfile.create({ data: {} }));

// //   const approval = await prisma.approval.create({
// //     data: {
// //       title,
// //       imageUrl,
// //       companyId: profile.id,
// //     },
// //   });

// //   return Response.json({ ok: true, approval });
// // }

// import { prisma } from "@/lib/prisma";
// import { NextRequest } from "next/server";

// type Body = {
//   title?: string;
//   imageUrl?: string;
//   companyId?: string;
// };

// export async function POST(req: NextRequest) {
//   const body = (await req.json().catch(() => null)) as Body | null;

//   if (!body) {
//     return Response.json({ error: "Body required" }, { status: 400 });
//   }

//   const title = (body.title ?? "").trim();
//   const imageUrl = (body.imageUrl ?? "").trim();
//   const companyId = (body.companyId ?? "").trim();

//   if (!title || !imageUrl || !companyId) {
//     return Response.json(
//       { error: "Title, imageUrl and companyId are required" },
//       { status: 400 }
//     );
//   }

//   try {
//     const approval = await prisma.approval.create({
//       data: {
//         title,
//         imageUrl,
//         companyId,
//       },
//     });

//     return Response.json({ ok: true, approval });
//   } catch (e: unknown) {
//     const message = e instanceof Error ? e.message : "Create failed";
//     return Response.json({ error: message }, { status: 400 });
//   }
// }


import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";

type Body = {
  title?: string;
  imageUrl?: string;
  companyId?: string;
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body) {
    return Response.json({ error: "Body required" }, { status: 400 });
  }

  const title = (body.title ?? "").trim();
  const imageUrl = (body.imageUrl ?? "").trim();
  const companyId = (body.companyId ?? "").trim();

  // ✅ Better validation
  if (!title || !imageUrl || !companyId) {
    return Response.json(
      { error: "Title, image URL, and company ID are required" },
      { status: 400 }
    );
  }

  // ✅ Optional: basic URL check
  if (!imageUrl.startsWith("http")) {
    return Response.json(
      { error: "Image URL must be a valid link" },
      { status: 400 }
    );
  }

  try {
    const approval = await prisma.approval.create({
      data: {
        title,
        imageUrl,
        companyId,
      },
    });

    // 🔥 IMPORTANT — refresh UI
    revalidatePath("/admin/approvals");
    revalidatePath("/");
    revalidatePath("/about");

    return Response.json({ ok: true, approval });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Create failed";
    return Response.json({ error: message }, { status: 400 });
  }
}


