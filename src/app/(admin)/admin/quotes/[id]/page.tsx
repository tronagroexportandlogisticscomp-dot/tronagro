import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import QuoteActions from "./quote-actions";

export default async function AdminQuoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const quote = await prisma.quoteRequest.findUnique({
    where: { id },
  });

  if (!quote) return notFound();

  const normalizedStatus =
    quote.status === "APPROVED"
      ? "APPROVED"
      : quote.status === "REJECTED"
      ? "REJECTED"
      : "PENDING";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <Link
          className="text-sm font-medium text-zinc-900 hover:underline"
          href="/admin/quotes"
        >
          ← Back to quotes
        </Link>
      </div>

      <h1 className="text-xl font-bold text-zinc-950 sm:text-2xl">
        Quote Details
      </h1>

      <div className="mt-6 rounded-2xl border border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-900">
        <div className="grid gap-3">
          <div>
            <span className="font-semibold text-zinc-950">Status:</span>{" "}
            <span className="font-medium">{quote.status}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Tracking:</span>{" "}
            <span className="break-all rounded bg-white px-2 py-1 font-mono text-zinc-950">
              {quote.trackingNumber}
            </span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Full Name:</span>{" "}
            <span className="font-medium">{quote.fullName}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Email:</span>{" "}
            <span className="break-all font-medium">{quote.email}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Phone:</span>{" "}
            <span className="font-medium">{quote.phone ?? "-"}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Country:</span>{" "}
            <span className="font-medium">{quote.country ?? "-"}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Company:</span>{" "}
            <span className="font-medium">{quote.company ?? "-"}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Product:</span>{" "}
            <span className="break-words font-medium">
              {quote.productSlug ?? "-"}
            </span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Quantity:</span>{" "}
            <span className="font-medium">{quote.quantity ?? "-"}</span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Destination:</span>{" "}
            <span className="break-words font-medium">
              {quote.destination ?? "-"}
            </span>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Message:</span>{" "}
            <p className="mt-1 break-words leading-6 text-zinc-900">
              {quote.message ?? "-"}
            </p>
          </div>

          <div>
            <span className="font-semibold text-zinc-950">Admin Note:</span>{" "}
            <p className="mt-1 break-words leading-6 text-zinc-900">
              {quote.adminNote ?? "-"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <QuoteActions
          quoteId={quote.id}
          initialStatus={normalizedStatus}
          initialAdminNote={quote.adminNote}
        />
      </div>
    </div>
  );
}

