import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tracking = (searchParams.get("tracking") ?? "").trim();

  if (!tracking) {
    return Response.json({ error: "tracking is required" }, { status: 400 });
  }

  const quote = await prisma.quoteRequest.findUnique({
    where: { trackingNumber: tracking },
  });

  if (!quote) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json({
    ok: true,
    quote: {
      trackingNumber: quote.trackingNumber,
      status: quote.status,
      adminNote: quote.adminNote,
      productSlug: quote.productSlug,
      quantity: quote.quantity,
      destination: quote.destination,
      createdAt: quote.createdAt,
    },
  });
}