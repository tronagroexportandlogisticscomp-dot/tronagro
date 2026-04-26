import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

type Body = {
  locale: string;
  name: string;
  description: string;
  nutritionalValue?: string | null;
};

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;

  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body?.locale || !body?.name || !body?.description) {
    return Response.json(
      { error: "locale, name, description are required" },
      { status: 400 }
    );
  }

  const locale = body.locale.trim().toLowerCase();

  const translation = await prisma.productTranslation.upsert({
    where: {
      productId_locale: {
        productId: id,
        locale,
      },
    },
    create: {
      productId: id,
      locale,
      name: body.name.trim(),
      description: body.description.trim(),
      nutritionalValue: body.nutritionalValue?.trim() || null,
    },
    update: {
      name: body.name.trim(),
      description: body.description.trim(),
      nutritionalValue: body.nutritionalValue?.trim() || null,
    },
  });

  return Response.json({ ok: true, translation });
}


