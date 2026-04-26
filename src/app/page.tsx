import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteSetting } from "@/lib/site-settings";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { ProductCarousel } from "@/components/ProductCarousel";
import StructuredData from "@/components/StructuredData";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

export const metadata = {
  title: "Tronagro Export & Logistics | Nigerian Agro Exporter",
  description:
    "Tronagro exports raw and processed agro products from Nigeria to global buyers with logistics and quote support.",
  openGraph: {
    title: "Tronagro Export & Logistics | Nigerian Agro Exporter",
    description:
      "Tronagro exports raw and processed agro products from Nigeria to global buyers with logistics and quote support.",
    url: "https://www.tronagro.com",
    images: [
      {
        url: "https://www.tronagro.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tronagro Export & Logistics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tronagro Export & Logistics | Nigerian Agro Exporter",
    description:
      "Tronagro exports raw and processed agro products from Nigeria to global buyers with logistics and quote support.",
    images: ["https://www.tronagro.com/og-image.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ locale?: string }>;
}) {
  const { locale } = await searchParams;
  const selectedLocale = (locale ?? "en").toLowerCase();

  const featured = await prisma.product.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
    include: { translations: true },
  });

  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];
  const settings = await getSiteSetting();

  const profile = await prisma.companyProfile.findFirst({
    include: {
      approvals: {
        orderBy: { createdAt: "desc" },
        take: 3,
      },
    },
  });

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: "https://www.tronagro.com",
    logo: settings.logoUrl || "https://www.tronagro.com/og-image.jpg",
    sameAs: [
      settings.facebookUrl,
      settings.instagramUrl,
      settings.linkedinUrl,
      settings.twitterUrl,
    ].filter(Boolean),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        url: settings.whatsappUrl || "https://www.tronagro.com/contact",
        availableLanguage: ["English", "French", "Spanish", "German", "Arabic"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50">
      <StructuredData data={organizationJsonLd} />

      {/* <header className="sticky top-0 z-40 border-b border-emerald-100/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-16 w-auto object-contain sm:h-20"
              />
            ) : (
              <span className="text-lg font-semibold text-zinc-900">
                {settings.siteName}
              </span>
            )}
          </Link>

          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4">
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/products">
              Products
            </Link>
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/quote">
              Request Quote
            </Link>
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/track">
              Track Quote
            </Link>
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/about">
              About
            </Link>
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/contact">
              Contact
            </Link>
            <Link className="text-zinc-900 transition hover:text-emerald-700" href="/faq">
              FAQ
            </Link>
            <LocaleSwitcher locales={locales} />
          </nav>
        </div>
      </header> */}

      <header className="sticky top-0 z-40 border-b border-emerald-100/70 bg-white/95 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
    <Link href="/" className="flex items-center gap-3">
      {settings.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={settings.logoUrl}
          alt={settings.siteName}
          className="h-14 w-auto object-contain sm:h-20"
        />
      ) : (
        <span className="text-lg font-semibold text-zinc-900">
          {settings.siteName}
        </span>
      )}
    </Link>

    <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/products">
        Products
      </Link>
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/quote">
        Request Quote
      </Link>
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/track">
        Track Quote
      </Link>
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/about">
        About
      </Link>
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/contact">
        Contact
      </Link>
      <Link className="text-zinc-900 transition hover:text-emerald-700" href="/faq">
        FAQ
      </Link>
      <LocaleSwitcher locales={locales} />
    </nav>

    <div className="lg:hidden">
      <details className="relative">
        <summary className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-zinc-300 bg-white text-zinc-900">
          ☰
        </summary>

        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg">
          <div className="flex flex-col gap-2 text-sm font-medium">
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/products">
              Products
            </Link>
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/quote">
              Request Quote
            </Link>
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/track">
              Track Quote
            </Link>
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/about">
              About
            </Link>
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/contact">
              Contact
            </Link>
            <Link className="rounded-xl px-3 py-2 text-zinc-900 hover:bg-emerald-50" href="/faq">
              FAQ
            </Link>

            <div className="mt-2 border-t border-zinc-200 pt-2">
              <LocaleSwitcher locales={locales} />
            </div>
          </div>
        </div>
      </details>
    </div>
  </div>
</header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-emerald-700 shadow-sm">
              Nigerian agro export company
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              Fresh, Reliable, Export-Ready Agro Products from Nigeria.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-800 sm:text-lg">
              Tronagro helps global buyers source raw and processed agricultural
              products with export documentation, logistics coordination, and
              responsive quote support.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/products"
                className="rounded-2xl bg-emerald-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Browse Products
              </Link>
              <Link
                href="/quote"
                className="rounded-2xl border border-emerald-200 bg-white px-6 py-3 text-center text-sm font-semibold text-zinc-900 transition hover:bg-emerald-50"
              >
                Request a Quote
              </Link>
              <Link
                href="/contact"
                className="rounded-2xl border border-amber-200 bg-amber-50 px-6 py-3 text-center text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/60 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Export Support
                </div>
                <div className="mt-2 text-sm text-zinc-700">
                  Fast quote turnaround and guided export communication.
                </div>
              </div>

              <div className="rounded-2xl border border-white/60 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                  Logistics Ready
                </div>
                <div className="mt-2 text-sm text-zinc-700">
                  Documentation, consolidation, and shipment coordination.
                </div>
              </div>

              <div className="rounded-2xl border border-white/60 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                  Global Buyers
                </div>
                <div className="mt-2 text-sm text-zinc-700">
                  Product information prepared for international markets.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 p-5 text-white shadow-xl sm:p-7">
            <div className="rounded-[1.5rem] bg-white/10 p-5 backdrop-blur sm:p-6">
              <div className="text-sm font-semibold text-emerald-100">
                What we offer
              </div>

              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-sm font-semibold">Raw Agro Products</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-800">
                    Ginger, cocoa, cashew, sesame, palm kernel nut, oilseeds,
                    spices, grains, palm kernel shell, soya bean, and more.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-sm font-semibold">Processed Products</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-800">
                    Packaged foods, oils, and selected finished agricultural goods.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-sm font-semibold">Logistics Services</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-800">
                    Documentation support, consolidation, and shipment coordination.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-amber-300 px-4 py-3 text-sm font-semibold text-amber-950">
                Ready for export inquiries, supply discussions, and buyer support.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-emerald-100 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
                Why global buyers choose us
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-800 sm:text-base">
                We combine sourcing support, export readiness, and reliable
                coordination to help buyers move from inquiry to shipment with confidence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:min-w-[560px]">
              <div className="rounded-2xl bg-emerald-50 p-5">
                <div className="text-sm font-semibold text-emerald-900">Export Ready</div>
                <div className="mt-2 text-sm leading-6 text-zinc-700">
                  Structured for international supply and export documentation.
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 p-5">
                <div className="text-sm font-semibold text-amber-900">Quality Focus</div>
                <div className="mt-2 text-sm leading-6 text-zinc-700">
                  Product handling with attention to consistency and buyer expectations.
                </div>
              </div>

              <div className="rounded-2xl bg-sky-50 p-5">
                <div className="text-sm font-semibold text-sky-900">Global Logistics</div>
                <div className="mt-2 text-sm leading-6 text-zinc-700">
                  Support for shipment movement, coordination, and export flow.
                </div>
              </div>

              <div className="rounded-2xl bg-rose-50 p-5">
                <div className="text-sm font-semibold text-rose-900">Buyer Support</div>
                <div className="mt-2 text-sm leading-6 text-zinc-700">
                  Fast quote handling, multilingual details, and guided communication.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
              Featured Products
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Explore selected products from our export catalog.
            </p>
          </div>

          <Link className="text-sm font-semibold text-emerald-700 hover:text-emerald-800" href="/products">
            View all →
          </Link>
        </div>

        <div className="mt-8 rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-emerald-100 sm:p-6">
          <ProductCarousel
            products={featured}
            locales={locales}
            defaultLocale={selectedLocale}
          />
        </div>

        {featured.length === 0 ? (
          <p className="mt-6 text-sm text-zinc-600">No products yet. Add some in Admin.</p>
        ) : null}
      </section>

      {profile?.approvals?.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
                Approvals &amp; Certifications
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Trust signals that support buyer confidence and export credibility.
              </p>
            </div>

            <Link className="text-sm font-semibold text-emerald-700 hover:text-emerald-800" href="/about">
              View company profile →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profile.approvals.map((approval) => (
              <div
                key={approval.id}
                className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-emerald-100"
              >
                <div className="p-4">
                  <div className="text-sm font-semibold leading-6 text-zinc-950">
                    {approval.title}
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <div className="overflow-hidden rounded-[1.25rem] bg-zinc-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={approval.imageUrl}
                      alt={approval.title}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="rounded-[2rem] bg-gradient-to-r from-amber-100 via-white to-emerald-100 p-6 shadow-sm ring-1 ring-amber-100 sm:p-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-950">
            Trusted by Global Buyers
          </h2>

          <p className="mt-3 text-center text-sm leading-7 text-zinc-600 sm:text-base">
            Tronagro supports international buyers with dependable communication,
            responsive quote handling, and export coordination from Nigeria.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm leading-7 text-zinc-700">
                “Reliable supplier with clear communication and fast quote turnaround.”
              </p>
              <div className="mt-4 font-semibold text-zinc-900">
                Food Importer – Germany
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm leading-7 text-zinc-700">
                “Product quality and export documentation were handled professionally.”
              </p>
              <div className="mt-4 font-semibold text-zinc-900">
                Agro Distributor – UAE
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm leading-7 text-zinc-700">
                “We appreciate the support with logistics coordination and shipment updates.”
              </p>
              <div className="mt-4 font-semibold text-zinc-900">
                Commodity Buyer – India
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-emerald-700 via-emerald-800 to-zinc-900 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Ready to export with confidence?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-emerald-50/90 sm:text-base">
                Submit your requirements, receive a tracking number instantly,
                and continue the conversation with our team through quote support,
                email, or live chat.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="rounded-2xl bg-amber-300 px-6 py-3 text-center text-sm font-semibold text-amber-950 transition hover:bg-amber-400"
              >
                Request a Quote
              </Link>
              <Link
                href="/track"
                className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Track Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-emerald-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-zinc-800 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-semibold text-zinc-900">{settings.siteName}</div>
              <div className="mt-1">
                © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
              </div>
            </div>

            <div className="flex flex-row flex-wrap items-center gap-3">
  {settings.facebookUrl ? (
    <a
      href={settings.facebookUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Facebook"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:scale-105"
    >
      <FaFacebookF />
    </a>
  ) : null}

  {settings.instagramUrl ? (
    <a
      href={settings.instagramUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 text-white transition hover:scale-105"
    >
      <FaInstagram />
    </a>
  ) : null}

  {settings.linkedinUrl ? (
    <a
      href={settings.linkedinUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="LinkedIn"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white transition hover:scale-105"
    >
      <FaLinkedinIn />
    </a>
  ) : null}

  {settings.twitterUrl ? (
    <a
      href={settings.twitterUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Twitter/X"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:scale-105"
    >
      <FaXTwitter />
    </a>
  ) : null}

  {settings.whatsappUrl ? (
    <a
      href={settings.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white transition hover:scale-105"
    >
      <FaWhatsapp />
    </a>
  ) : null}
</div>
          </div>
        </div>
      </footer>
    </div>
  );
}


