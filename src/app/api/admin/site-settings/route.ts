import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

type Body = {
  siteName?: string;
  logoUrl?: string | null;
  aboutHtml?: string | null;
  facebookUrl?: string | null;
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  whatsappUrl?: string | null;
};

export async function PUT(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;

  if (!body) {
    return Response.json({ error: "Body required" }, { status: 400 });
  }

  const existing = await prisma.siteSetting.findFirst();

  const data: Body = {
    siteName: typeof body.siteName === "string" ? body.siteName.trim() : undefined,
    logoUrl:
      body.logoUrl === null || typeof body.logoUrl === "string"
        ? (body.logoUrl?.trim() || null)
        : undefined,
    aboutHtml:
      body.aboutHtml === null || typeof body.aboutHtml === "string"
        ? (body.aboutHtml ?? null)
        : undefined,
    facebookUrl:
      body.facebookUrl === null || typeof body.facebookUrl === "string"
        ? (body.facebookUrl?.trim() || null)
        : undefined,
    instagramUrl:
      body.instagramUrl === null || typeof body.instagramUrl === "string"
        ? (body.instagramUrl?.trim() || null)
        : undefined,
    linkedinUrl:
      body.linkedinUrl === null || typeof body.linkedinUrl === "string"
        ? (body.linkedinUrl?.trim() || null)
        : undefined,
    twitterUrl:
      body.twitterUrl === null || typeof body.twitterUrl === "string"
        ? (body.twitterUrl?.trim() || null)
        : undefined,
    whatsappUrl:
      body.whatsappUrl === null || typeof body.whatsappUrl === "string"
        ? (body.whatsappUrl?.trim() || null)
        : undefined,
  };

  if (!data.siteName) {
    data.siteName = "Tronagro Export & Logistics";
  }

  const saved = existing
    ? await prisma.siteSetting.update({
        where: { id: existing.id },
        data,
      })
    : await prisma.siteSetting.create({
        data: {
          siteName: data.siteName,
          logoUrl: data.logoUrl ?? null,
          aboutHtml: data.aboutHtml ?? null,
          facebookUrl: data.facebookUrl ?? null,
          instagramUrl: data.instagramUrl ?? null,
          linkedinUrl: data.linkedinUrl ?? null,
          twitterUrl: data.twitterUrl ?? null,
          whatsappUrl: data.whatsappUrl ?? null,
        },
      });

  return Response.json({ ok: true, settings: saved });
}

