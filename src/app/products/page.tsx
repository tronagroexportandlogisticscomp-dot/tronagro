import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteSetting } from "@/lib/site-settings";
import LocaleSwitcher from "@/components/LocaleSwitcher";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; category?: string; locale?: string }>;
}) {
  const { q, type, category, locale } = await searchParams;

  const selectedLocale = (locale ?? "en").toLowerCase();
  const query = (q ?? "").trim();
  const filterType = (type ?? "ALL").toUpperCase(); // RAW | PROCESSED | ALL
  const selectedCategory = (category ?? "").trim();
  const settings = await getSiteSetting();

  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];

  const products = await prisma.product.findMany({
    where:
      filterType === "ALL"
        ? undefined
        : {
            // type: filterType as any,
            type: filterType as "RAW" | "PROCESSED",
          },
    orderBy: { createdAt: "desc" },
    include: { translations: true },
  });

  

const normalizedQuery = query.toLowerCase();

const filtered = products.filter((p) => {
  const translationTexts = p.translations
    .map((tr) => `${tr.name} ${tr.description} ${tr.nutritionalValue ?? ""}`)
    .join(" ")
    .toLowerCase();

  const haystack = `${p.slug} ${p.type} ${p.category ?? ""} ${translationTexts}`.toLowerCase();

  const matchesQuery = query ? haystack.includes(normalizedQuery) : true;

  const matchesCategory = selectedCategory
    ? (p.category ?? "").toLowerCase() === selectedCategory.toLowerCase()
    : true;

  return matchesQuery && matchesCategory;
});

  function tFor(p: (typeof products)[number]) {
    const exact = p.translations.find((t) => t.locale === selectedLocale);
    const fallback = p.translations.find((t) => t.locale === "en") ?? p.translations[0];
    return exact ?? fallback;
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            {settings.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-20 w-auto rounded-lg object-contain sm:h-24 md:h-28"
              />
            ) : null}
            {/* <span className="text-lg font-semibold">{settings.siteName}</span> */}
          </Link>

          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4">
            <Link className="text-zinc-700 hover:text-black" href="/products">
              Products
            </Link>
            <Link className="text-zinc-700 hover:text-black" href="/quote">
              Request Quote
            </Link>
            <Link className="text-zinc-700 hover:text-black" href="/track">
              Track Quote
            </Link>

            <LocaleSwitcher locales={locales} />
          </nav>
        </div>
      </header>

      {/* Controls */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-950">
              Product Catalog
            </h1>
            <p className="mt-1 text-sm sm:text-base text-zinc-800 leading-6">
              Browse raw and processed export products from Nigeria.
            </p>
          </div>

          <form className="flex flex-wrap gap-3" action="/products" method="get">
  <input type="hidden" name="locale" value={selectedLocale} />

  {/* Search Input */}
  <input
    aria-label="Search products"
    name="q"
    defaultValue={query}
    placeholder="Search by product name, description..."
    className="h-11 w-full sm:w-72 rounded-xl border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 focus:border-black focus:outline-none"
  />

  {/* Type Select */}
  <select
    aria-label="Filter product type"
    name="type"
    defaultValue={filterType}
    className="h-11 w-full sm:w-auto rounded-xl border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-900 focus:border-black focus:outline-none"
  >
    <option value="ALL">All</option>
    <option value="RAW">Raw</option>
    <option value="PROCESSED">Processed</option>
  </select>

  {/* Category Select */}
  <select
    aria-label="Filter category"
    name="category"
    defaultValue={selectedCategory}
    className="h-11 w-full sm:w-auto rounded-xl border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-900 focus:border-black focus:outline-none"
  >
    <option value="">All Categories</option>
    <option value="Spices">Spices</option>
    <option value="Nuts">Nuts</option>
    <option value="Seeds">Seeds</option>
    <option value="Oils">Oils</option>
    <option value="Processed Foods">Processed Foods</option>
  </select>

  {/* Apply Button */}
  <button className="h-11 rounded-xl bg-black px-5 text-sm font-semibold text-white">
    Apply
  </button>

  {/* Reset */}
  <Link
    href={`/products?locale=${selectedLocale}`}
    className="inline-flex h-11 items-center rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
  >
    Reset
  </Link>
</form>
        </div>
        {query ? (
          <p className="mt-4 text-sm leading-6 text-zinc-800">
            Showing results for <span className="font-medium">“{query}”</span>
          </p>
        ) : null}

        {/* Grid */}
        

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {filtered.map((p) => {
    const t = tFor(p);

    return (
      <div
        key={p.id}
        className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
      >
        <div className="h-40 overflow-hidden rounded-xl bg-zinc-100">
          {p.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.thumbnailUrl}
              alt={t?.name ?? p.slug}
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>

        <div className="mt-3 break-words text-xs font-medium leading-5 text-zinc-700">
          {p.type} {p.category ? `• ${p.category}` : ""} • {p.slug}
        </div>

        <h3 className="mt-1 break-words text-base font-semibold text-zinc-950">
          {t?.name ?? p.slug}
        </h3>

        <p className="mt-1 line-clamp-3 text-sm leading-6 text-zinc-800">
          {t?.description ?? ""}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
            href={`/products/${p.slug}?locale=${selectedLocale}`}
          >
            View
          </Link>

          <Link
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
            href={`/quote?product=${encodeURIComponent(p.slug)}`}
          >
            Request Quote
          </Link>
        </div>
      </div>
    );
  })}
</div>

        {filtered.length === 0 ? (
          <p className="mt-6 text-sm leading-6 text-zinc-800">
            No products found. Try a different search.
          </p>
        ) : null}
      </section>
    </div>
  );
}

