import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

type Body = {
  name?: string;
  title?: string;
  bio?: string | null;
  photoUrl?: string | null;
  sortOrder?: number;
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

  if (typeof body.name === "string") data.name = body.name.trim();
  if (typeof body.title === "string") data.title = body.title.trim();
  if (body.bio === null || typeof body.bio === "string") {
    data.bio = body.bio ? body.bio.trim() : null;
  }
  if (body.photoUrl === null || typeof body.photoUrl === "string") {
    data.photoUrl = body.photoUrl ? body.photoUrl.trim() : null;
  }
  if (typeof body.sortOrder === "number") data.sortOrder = body.sortOrder;

  try {
    const member = await prisma.leadershipMember.update({
      where: { id },
      data,
    });

    return Response.json({ ok: true, member });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Update failed";
    return Response.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;

  try {
    await prisma.leadershipMember.delete({
      where: { id },
    });

    return Response.json({ ok: true });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Delete failed";
    return Response.json({ error: message }, { status: 400 });
  }
}