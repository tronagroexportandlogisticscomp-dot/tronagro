import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";

type Body = {
  slug?: string;
  type?: "RAW" | "PROCESSED";
  category?: string | null;
  thumbnailUrl?: string | null;
  videoUrl?: string | null; // ✅ ADD
  galleryImage1?: string | null;
  galleryImage2?: string | null;
  galleryImage3?: string | null;
  galleryImage4?: string | null;

  
};

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body) {
    return Response.json({ error: "Body required" }, { status: 400 });
  }

  const data: Body = {};

  if (typeof body.slug === "string") data.slug = body.slug.trim();
  if (body.type === "RAW" || body.type === "PROCESSED") data.type = body.type;

  if (body.category === null || typeof body.category === "string")
  data.category = body.category ? body.category.trim() : null;

  if (body.thumbnailUrl === null || typeof body.thumbnailUrl === "string")
    data.thumbnailUrl = body.thumbnailUrl ? body.thumbnailUrl.trim() : null;

  // ✅ ADD THIS
  if (body.videoUrl === null || typeof body.videoUrl === "string")
    data.videoUrl = body.videoUrl ? body.videoUrl.trim() : null;

  // ✅ ADD THESE 4 BLOCKS HERE
  if (body.galleryImage1 === null || typeof body.galleryImage1 === "string")
    data.galleryImage1 = body.galleryImage1 ? body.galleryImage1.trim() : null;

if (body.galleryImage2 === null || typeof body.galleryImage2 === "string")
  data.galleryImage2 = body.galleryImage2 ? body.galleryImage2.trim() : null;

if (body.galleryImage3 === null || typeof body.galleryImage3 === "string")
  data.galleryImage3 = body.galleryImage3 ? body.galleryImage3.trim() : null;

if (body.galleryImage4 === null || typeof body.galleryImage4 === "string")
  data.galleryImage4 = body.galleryImage4 ? body.galleryImage4.trim() : null;

  try {
    const updated = await prisma.product.update({
      where: { id },
      data,
    });

    return Response.json({ ok: true, product: updated });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Update failed";
    return Response.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;

  try {
    await prisma.product.delete({
      where: { id },
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");

    return Response.json({ ok: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Delete failed";
    return Response.json({ error: message }, { status: 400 });
  }
}
