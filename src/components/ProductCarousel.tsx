"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Translation = {
  locale: string;
  name: string;
  description: string;
  nutritionalValue?: string | null;
};

type Product = {
  id: string;
  slug: string;
  type: string;
  thumbnailUrl?: string | null;
  translations: Translation[];
};

type CarouselItem = {
  p: Product;
  t: Translation;
};

const ROTATE_EVERY_MS = 10_000;

export function ProductCarousel({
  products,
  locales,
  defaultLocale,
}: {
  products: Product[];
  locales: string[];
  defaultLocale: string;
}) {
  const [selectedLocale, setSelectedLocale] = useState(defaultLocale || "en");
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate || locales.length === 0) return;

    const timer = setInterval(() => {
      setSelectedLocale((prev) => {
        const idx = locales.indexOf(prev);
        const next = locales[(idx + 1) % locales.length];
        return next ?? "en";
      });
    }, ROTATE_EVERY_MS);

    return () => clearInterval(timer);
  }, [autoRotate, locales]);

  const items = useMemo<CarouselItem[]>(() => {
    return products.flatMap((p) => {
      const exact = p.translations.find((t) => t.locale === selectedLocale);
      const fallback =
        p.translations.find((t) => t.locale === "en") ?? p.translations[0];

      const translation = exact ?? fallback;

      return translation ? [{ p, t: translation }] : [];
    });
  }, [products, selectedLocale]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="text-sm font-semibold text-zinc-800">Language</div>

        <select
          aria-label="Select language"
          value={selectedLocale}
          onChange={(e) => setSelectedLocale(e.target.value)}
          className="h-11 rounded-xl border border-emerald-200 bg-white px-3 text-sm text-zinc-800 shadow-sm outline-none transition focus:border-emerald-400"
        >
          {locales.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-2 text-sm text-zinc-700">
          <input
            aria-label="Auto switch language"
            type="checkbox"
            checked={autoRotate}
            onChange={(e) => setAutoRotate(e.target.checked)}
            className="h-4 w-4 rounded border-zinc-300"
          />
          Auto-switch every 10s
        </label>
      </div>

      <div className="mt-6 flex gap-5 overflow-x-auto pb-3">
        {items.map(({ p, t }) => (
          <Link
            key={p.id}
            href={`/products/${p.slug}?locale=${selectedLocale}`}
            className="min-w-[280px] max-w-[280px] rounded-[1.5rem] bg-white shadow-sm ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-md sm:min-w-[320px] sm:max-w-[320px]"
          >
            <div className="h-64 overflow-hidden rounded-t-[1.5rem] bg-zinc-100 sm:h-72">
              {p.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.thumbnailUrl}
                  alt={t.name}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                  No image yet
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-emerald-700">
                {p.type === "PROCESSED" ? "PROCESSED" : "RAW"}
              </div>

              <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-zinc-900">
                {t.name}
              </h3>

              <p className="mt-2 line-clamp-4 text-sm leading-6 text-zinc-600">
                {t.description}
              </p>

              {t.nutritionalValue ? (
                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  <span className="font-semibold text-zinc-700">Nutritional:</span>{" "}
                  {t.nutritionalValue}
                </p>
              ) : null}

              <div className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                {p.slug}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

