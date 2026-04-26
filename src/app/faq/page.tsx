import Link from "next/link";
import { getSiteSetting } from "@/lib/site-settings";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import StructuredData from "@/components/StructuredData";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Tronagro products, quotes, export support, and logistics.",
};

export const dynamic = "force-dynamic";

const faqs = [
  {
    q: "What products do you export?",
    a: "We export raw and processed agro products from Nigeria, depending on product availability and buyer requirements.",
  },
  {
    q: "Can I request a custom quantity?",
    a: "Yes. You can send your required quantity through the quote form or product inquiry form.",
  },
  {
    q: "Do you support international shipping?",
    a: "Yes. We support export coordination and logistics for international buyers.",
  },
  {
    q: "How do I track my quote request?",
    a: "After submitting an inquiry or quote, you receive a tracking number. Use it on the Track Quote page.",
  },
  {
    q: "Can I contact you before placing an inquiry?",
    a: "Yes. You can use the Contact page to send a message directly or our live chart.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default async function FAQPage() {
  const settings = await getSiteSetting();
  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];

  return (
    <div className="min-h-screen bg-zinc-50">
      <StructuredData data={faqJsonLd} />

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-5">
            {settings.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-20 w-auto object-contain sm:h-24"
              />
            ) : null}
          </Link>

          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4">
            <Link className="text-zinc-900 hover:text-black" href="/products">
              Products
            </Link>
            <Link className="text-zinc-900 hover:text-black" href="/quote">
              Request Quote
            </Link>
            <Link className="text-zinc-900 hover:text-black" href="/track">
              Track Quote
            </Link>
            <Link className="text-zinc-900 hover:text-black" href="/about">
              About
            </Link>
            <Link className="text-zinc-900 hover:text-black" href="/contact">
              Contact
            </Link>
            <Link className="text-zinc-900 hover:text-black" href="/faq">
              FAQ
            </Link>
            <LocaleSwitcher locales={locales} />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-bold text-zinc-950 sm:text-3xl">
          Frequently Asked Questions
        </h1>

        <p className="mt-2 text-sm leading-6 text-zinc-800 sm:text-base">
          Quick answers for buyers and export partners.
        </p>

        <div className="mt-8 grid gap-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-zinc-950">
                {item.q}
              </h2>
              <p className="mt-2 text-sm leading-7 text-zinc-800">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}