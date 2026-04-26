import Link from "next/link";
import { getSiteSetting } from "@/lib/site-settings";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contact Tronagro for product inquiries, export discussions, and logistics support.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSetting();
  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];

  return (
    <div className="min-h-screen bg-zinc-50">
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
            <LocaleSwitcher locales={locales} />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <ContactForm />

          <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-bold text-zinc-950 sm:text-2xl">
              Quick Links
            </h2>

            <div className="mt-6 grid gap-3">
              <Link
                href="/products"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                Browse Products
              </Link>

              <Link
                href="/quote"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                Request a Quote
              </Link>

              <Link
                href="/track"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                Track a Quote
              </Link>

              <Link
                href="/about"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                Learn About Tronagro
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}