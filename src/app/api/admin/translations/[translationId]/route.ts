import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ translationId: string }> }
) {
  const { translationId } = await ctx.params;

  await prisma.productTranslation.delete({
    where: { id: translationId },
  });

  return Response.json({ ok: true });
}

