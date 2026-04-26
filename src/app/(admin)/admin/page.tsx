import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminHomePage() {
  const [
    totalProducts,
    totalQuotes,
    pendingQuotes,
    approvedQuotes,
    rejectedQuotes,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.quoteRequest.count(),
    prisma.quoteRequest.count({ where: { status: "PENDING" } }),
    prisma.quoteRequest.count({ where: { status: "APPROVED" } }),
    prisma.quoteRequest.count({ where: { status: "REJECTED" } }),
  ]);

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-xl font-bold text-zinc-950 sm:text-2xl">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm leading-6 text-zinc-800">
          Manage products, quotes, company profile, and site settings.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-zinc-800">Total Products</div>
          <div className="mt-2 text-3xl font-bold text-zinc-950">{totalProducts}</div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-zinc-800">Total Quotes</div>
          <div className="mt-2 text-3xl font-bold text-zinc-950">{totalQuotes}</div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-zinc-800">Pending Quotes</div>
          <div className="mt-2 text-3xl font-bold text-zinc-950">{pendingQuotes}</div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-zinc-800">Approved Quotes</div>
          <div className="mt-2 text-3xl font-bold text-zinc-950">{approvedQuotes}</div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-zinc-800">Rejected Quotes</div>
          <div className="mt-2 text-3xl font-bold text-zinc-950">{rejectedQuotes}</div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          href="/admin/products"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:bg-zinc-50"
        >
          <div className="font-semibold text-zinc-950">Manage Products</div>
          <div className="mt-1 text-sm leading-6 text-zinc-800">
            Add, edit, and organize export products.
          </div>
        </Link>

        <Link
          href="/admin/quotes"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:bg-zinc-50"
        >
          <div className="font-semibold text-zinc-950">Manage Quotes</div>
          <div className="mt-1 text-sm leading-6 text-zinc-800">
            Review buyer requests and update statuses.
          </div>
        </Link>

        <Link
          href="/admin/site-settings"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:bg-zinc-50"
        >
          <div className="font-semibold text-zinc-950">Site Settings</div>
          <div className="mt-1 text-sm leading-6 text-zinc-800">
            Update logo, about text, and social links.
          </div>
        </Link>

        <Link
          href="/admin/approvals"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:bg-zinc-50"
        >
          <div className="font-semibold text-zinc-950">Approvals</div>
          <div className="mt-1 text-sm leading-6 text-zinc-800">
            Manage leadership profile and certifications.
          </div>
        </Link>
      </div>
    </div>
  );
}

