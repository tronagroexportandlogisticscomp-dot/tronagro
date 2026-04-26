import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/prisma";
import DeleteProductButton from "./delete-product-button";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminProductsPage() {
  noStore();

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { translations: true },
  });

  return (
    <div className="rounded-2xl border border-zinc-300 bg-white p-4 shadow sm:p-6">
      
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-black">
            Products
          </h1>
          <p className="mt-1 text-sm text-zinc-700">
            Manage RAW and PROCESSED products
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-black px-5 text-sm font-semibold text-white hover:bg-zinc-800"
        >
          + Add Product
        </Link>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b text-black">
              <th className="py-3 font-semibold">Type</th>
              <th className="py-3 font-semibold">Slug</th>
              <th className="py-3 font-semibold">Name</th>
              <th className="py-3 font-semibold">Translations</th>
              <th className="py-3 font-semibold">Created</th>
              <th className="py-3 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => {
              const en =
                p.translations.find((t) => t.locale === "en") ??
                p.translations[0];

              return (
                <tr key={p.id} className="border-b">
                  
                  <td className="py-3 font-semibold text-black">
                    {p.type}
                  </td>

                  <td className="py-3 font-mono text-xs text-black break-all">
                    {p.slug}
                  </td>

                  <td className="py-3 text-black">
                    {en?.name ?? p.slug}
                  </td>

                  <td className="py-3 text-black">
                    {p.translations.length}
                  </td>

                  <td className="py-3 text-black">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white"
                      >
                        Edit
                      </Link>

                      <DeleteProductButton productId={p.id} />
                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>

        {products.length === 0 && (
          <p className="mt-4 text-sm text-black">
            No products yet.
          </p>
        )}
      </div>
    </div>
  );
}