import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

type Body = {
  name?: string;
  title?: string;
  bio?: string | null;
  photoUrl?: string | null;
  sortOrder?: number;
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body) {
    return Response.json({ error: "Body required" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const title = (body.title ?? "").trim();
  const bio = body.bio ? body.bio.trim() : null;
  const photoUrl = body.photoUrl ? body.photoUrl.trim() : null;
  const sortOrder = typeof body.sortOrder === "number" ? body.sortOrder : 0;

  if (!name || !title) {
    return Response.json({ error: "Name and title are required" }, { status: 400 });
  }

  try {
    const member = await prisma.leadershipMember.create({
      data: {
        name,
        title,
        bio,
        photoUrl,
        sortOrder,
      },
    });

    return Response.json({ ok: true, member });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Create failed";
    return Response.json({ error: message }, { status: 400 });
  }
}