import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSiteSetting } from "@/lib/site-settings";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ProductGallery from "@/components/ProductGallery";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import StructuredData from "@/components/StructuredData";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { slug } = await params;
  const { locale } = await searchParams;

  const selectedLocale = (locale ?? "en").toLowerCase();

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { translations: true },
  });

  if (!product) return { title: "Product not found" };

  const t =
    product.translations.find((x) => x.locale === selectedLocale) ??
    product.translations.find((x) => x.locale === "en") ??
    product.translations[0];

  const title = `${t?.name ?? slug} | Tronagro Products`;
  const description = (t?.description ?? "").slice(0, 160);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.tronagro.com/products/${slug}`,
      images: product.thumbnailUrl
        ? [
            {
              url: product.thumbnailUrl,
              width: 1200,
              height: 630,
              alt: t?.name ?? slug,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.thumbnailUrl ? [product.thumbnailUrl] : [],
    },
  };
}

export default async function ProductDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { slug } = await params;
  const { locale } = await searchParams;

  const selectedLocale = (locale ?? "en").toLowerCase();
  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];
  const settings = await getSiteSetting();

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { translations: true },
  });

  if (!product) return notFound();

  const t =
    product.translations.find((x) => x.locale === selectedLocale) ??
    product.translations.find((x) => x.locale === "en") ??
    product.translations[0];

  const galleryImages = [
    product.thumbnailUrl,
    product.galleryImage1,
    product.galleryImage2,
    product.galleryImage3,
    product.galleryImage4,
  ].filter(Boolean) as string[];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t?.name ?? product.slug,
    description: t?.description ?? "",
    image: galleryImages,
    sku: product.slug,
    category: product.type,
    brand: {
      "@type": "Brand",
      name: settings.siteName,
    },
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <StructuredData data={productJsonLd} />

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            {settings.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-20 w-auto object-contain sm:h-24 md:h-28"
              />
            ) : null}
          </Link>

          <nav className="flex flex-wrap items-center gap-2 text-sm font-medium sm:gap-4">
            <Link className="text-zinc-900 transition hover:text-black" href="/products">
              Products
            </Link>
            <Link className="text-zinc-900 transition hover:text-black" href="/quote">
              Request Quote
            </Link>
            <Link className="text-zinc-900 transition hover:text-black" href="/track">
              Track Quote
            </Link>

            <LocaleSwitcher locales={locales} />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="text-sm font-semibold text-zinc-900">
          <Link
            className="inline-flex items-center text-zinc-900 hover:underline"
            href={`/products?locale=${selectedLocale}`}
          >
            ← Back to products
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
            <ProductGallery
              images={galleryImages}
              alt={t?.name ?? product.slug}
            />

            <div className="mt-4 text-sm font-medium text-zinc-800">
              {product.type} • {product.slug}
            </div>

            {product.videoUrl ? (
              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="mb-2 text-sm font-semibold text-zinc-950">
                  Product Video
                </div>

                <video
                  controls
                  preload="metadata"
                  className="w-full rounded-xl"
                  src={product.videoUrl}
                />

                <p className="mt-2 break-all text-sm leading-6 text-zinc-800">
                  {product.videoUrl}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm font-medium text-zinc-700">
                No video URL saved for this product.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {t?.name ?? product.slug}
            </h1>

            <p className="mt-4 break-words text-base leading-7 text-zinc-900">
              {t?.description ?? ""}
            </p>

            {t?.nutritionalValue ? (
              <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-sm font-semibold text-zinc-950">
                  Nutritional Value
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-900">
                  {t.nutritionalValue}
                </div>
              </div>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={`/quote?product=${encodeURIComponent(product.slug)}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Request Quote
              </Link>

              <Link
                href={`/products/${product.slug}?locale=en`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                View in English
              </Link>
            </div>

            <div className="mt-6 text-sm leading-6 text-zinc-800">
              Tip: share this page with your buyer using{" "}
              <span className="rounded bg-zinc-100 px-2 py-1 font-mono text-zinc-950">
                ?locale=fr
              </span>{" "}
              etc.
            </div>
          </div>
        </div>

        <div className="mt-10">
          <ProductInquiryForm
            productSlug={product.slug}
            productName={t?.name ?? product.slug}
          />
        </div>
      </main>
    </div>
  );
}

