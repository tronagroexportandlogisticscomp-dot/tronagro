// import { prisma } from "@/lib/prisma";
// import { NextRequest } from "next/server";

// export async function DELETE(
//   _req: NextRequest,
//   ctx: { params: Promise<{ id: string }> }
// ) {
//   const { id } = await ctx.params;

//   await prisma.approval.delete({
//     where: { id },
//   });

//   return Response.json({ ok: true });
// }

// 

// import { prisma } from "@/lib/prisma";
// import { NextRequest } from "next/server";
// import { revalidatePath } from "next/cache";

// export async function DELETE(
//   _req: NextRequest,
//   ctx: { params: Promise<{ id: string }> }
// ) {
//   const { id } = await ctx.params;

//   try {
//     await prisma.approval.delete({
//       where: { id },
//     });

//     // 🔥 revalidate pages after delete
//     revalidatePath("/admin/approvals");
//     revalidatePath("/");
//     revalidatePath("/about");

//     return Response.json({ ok: true });
//   } catch (e: unknown) {
//     const message = e instanceof Error ? e.message : "Delete failed";
//     return Response.json({ error: message }, { status: 400 });
//   }
// }

import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;

  try {
    await prisma.approval.deleteMany({
      where: { id },
    });

    revalidatePath("/admin/approvals");
    revalidatePath("/");
    revalidatePath("/about");

    return Response.json({ ok: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Delete failed";
    return Response.json({ error: message }, { status: 400 });
  }
}

