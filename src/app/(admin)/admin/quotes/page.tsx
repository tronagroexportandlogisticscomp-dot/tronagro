import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeleteQuoteButton from "./delete-quote-button";

export default async function AdminQuotesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status } = await searchParams;

  const query = (q ?? "").trim();
  const selectedStatus = (status ?? "ALL").toUpperCase();

  const quotes = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  const filtered = quotes.filter((quote) => {
    const haystack = [
      quote.trackingNumber,
      quote.fullName,
      quote.email,
      quote.company ?? "",
      quote.productSlug ?? "",
      quote.destination ?? "",
      quote.status,
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = query ? haystack.includes(query.toLowerCase()) : true;

    const matchesStatus =
      selectedStatus === "ALL" ? true : quote.status === selectedStatus;

    return matchesQuery && matchesStatus;
  });

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
        Quotes
      </h1>

      <p className="mt-1 text-sm leading-6 text-zinc-800">
        Customer quote requests.
      </p>

      {/* FILTER FORM */}
      <form
        action="/admin/quotes"
        method="get"
        className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
      >
        <input
          name="q"
          defaultValue={query}
          placeholder="Search by name, email, tracking..."
          className="h-11 w-full sm:w-72 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 focus:border-black focus:outline-none"
        />

        <select
          name="status"
          defaultValue={selectedStatus}
          className="h-11 w-full sm:w-auto rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 focus:border-black focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>

        <button className="h-11 rounded-xl bg-black px-5 text-sm font-semibold text-white">
          Apply
        </button>

        <Link
          href="/admin/quotes"
          className="inline-flex h-11 items-center rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
        >
          Reset
        </Link>
      </form>

      <p className="mt-4 text-sm leading-6 text-zinc-800">
        Showing <span className="font-medium">{filtered.length}</span> quote
        {filtered.length === 1 ? "" : "s"}.
      </p>

      {/* TABLE */}
      <div className="mt-6 overflow-x-auto">
        {/* <table className="w-full min-w-[700px] text-left text-sm"> */}
        <table className="w-full min-w-[700px] text-left text-sm text-zinc-900">
          <thead>
            <tr className="border-b text-zinc-700">
              <th className="py-3">Status</th>
              <th className="py-3">Tracking</th>
              <th className="py-3">Customer</th>
              <th className="py-3">Email</th>
              <th className="py-3">Product</th>
              <th className="py-3">Created</th>
              <th className="py-3"></th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((quote) => (
              <tr key={quote.id} className="border-b">
                <td className="py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      quote.status === "APPROVED"
                        ? "bg-green-100 text-green-800"
                        : quote.status === "REJECTED"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {quote.status}
                  </span>
                </td>

                <td className="py-3 font-mono text-xs break-all">
                  {quote.trackingNumber}
                </td>

                <td className="py-3 font-medium">{quote.fullName}</td>

                <td className="py-3 break-all">{quote.email}</td>

                <td className="py-3 break-words">
                  {quote.productSlug ?? "-"}
                </td>

                <td className="py-3">
                  {new Date(quote.createdAt).toLocaleDateString()}
                </td>

                {/* <td className=" py-3">
                  <Link
                    className="font-medium text-zinc-900 hover:underline"
                    href={`/admin/quotes/${quote.id}`}
                  >
                    View
                  </Link>


    <DeleteQuoteButton quoteId={quote.id} /> 


                </td> */}

                <td className="py-3">
  <div className="flex items-center gap-3">
    <Link
      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
      href={`/admin/quotes/${quote.id}`}
    >
      View
    </Link>

    <DeleteQuoteButton quoteId={quote.id} />
  </div>
</td>


              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-zinc-800">
            No matching quotes found.
          </p>
        ) : null}
      </div>
    </div>
  );
}
