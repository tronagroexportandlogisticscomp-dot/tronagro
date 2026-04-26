import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { sendBuyerStatusUpdate } from "@/lib/emails";


type Body = {
  status?: "PENDING" | "APPROVED" | "REJECTED";
  adminNote?: string | null;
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

  const existing = await prisma.quoteRequest.findUnique({
    where: { id },
  });

  if (!existing) {
    return Response.json({ error: "Quote not found" }, { status: 404 });
  }

  const data: Body = {};

  if (
    body.status === "PENDING" ||
    body.status === "APPROVED" ||
    body.status === "REJECTED"
  ) {
    data.status = body.status;
  }

  if (body.adminNote === null || typeof body.adminNote === "string") {
    data.adminNote = body.adminNote ? body.adminNote.trim() : null;
  }

  try {
    const updated = await prisma.quoteRequest.update({
      where: { id },
      data,
    });

    try {
      const normalizedStatus =
      updated.status === "APPROVED"
      ? "APPROVED"
      : updated.status === "REJECTED"
      ? "REJECTED"
      : "PENDING";
      await sendBuyerStatusUpdate({
        email: updated.email,
        fullName: updated.fullName,
        trackingNumber: updated.trackingNumber,
        status: normalizedStatus,
        adminNote: updated.adminNote,
        productSlug: updated.productSlug,
      });
    } catch (emailError) {
      console.error("Buyer status email failed:", emailError);
    }

    return Response.json({ ok: true, quote: updated });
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
    await prisma.quoteRequest.delete({
      where: { id },
    });

    revalidatePath("/admin/quotes");

    return Response.json({ ok: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Delete failed";
    return Response.json({ error: message }, { status: 400 });
  }
}

