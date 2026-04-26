import { NextRequest } from "next/server";
import { setAdminSession, clearAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const password = body?.password;

  if (!password) {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    await clearAdminSession();
    return Response.json({ ok: false }, { status: 401 });
  }

  await setAdminSession();

  return Response.json({ ok: true });
}