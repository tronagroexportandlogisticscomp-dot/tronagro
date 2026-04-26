"use client";

import { useState } from "react";

export default function QuotePageClient({
  initialProduct,
}: {
  initialProduct: string;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [company, setCompany] = useState("");
  const [productSlug, setProductSlug] = useState(initialProduct);
  const [quantity, setQuantity] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    setTrackingNumber(null);
    setLoading(true);

    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        phone,
        country,
        company,
        productSlug,
        quantity,
        destination,
        message,
      }),
    });

    setLoading(false);

    type QuoteApiResponse =
      | {
          ok: true;
          quote: {
            trackingNumber: string;
          };
        }
      | { error: string };

    const data = (await res.json().catch(() => ({
      error: "Invalid server response",
    }))) as QuoteApiResponse;

    if (!res.ok) {
      setResult("error" in data ? data.error : "Failed to submit quote");
      return;
    }

    if ("quote" in data) {
      const tn = data.quote.trackingNumber;
      setTrackingNumber(tn);
      setResult(`✅ Quote submitted! Tracking Number: ${tn}`);
    } else {
      setResult(data.error ?? "Failed to submit quote");
    }
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-xl font-bold text-zinc-950 sm:text-2xl">
          Request a Quote
        </h1>

        <p className="mt-2 text-sm leading-6 text-zinc-800 sm:text-base">
          Submit your export request. You’ll receive a tracking number after submission.
        </p>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-zinc-900" htmlFor="fullName">
              Full Name *
            </label>
            <input
              id="fullName"
              className={inputClassName}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-zinc-900" htmlFor="email">
              Email *
            </label>
            <input
              id="email"
              type="email"
              className={inputClassName}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                className={inputClassName}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="country">
                Country
              </label>
              <input
                id="country"
                className={inputClassName}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Enter your country"
              />
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="company">
                Company
              </label>
              <input
                id="company"
                className={inputClassName}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enter company name"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="product">
                Product (slug or name)
              </label>
              <input
                id="product"
                className={inputClassName}
                value={productSlug}
                onChange={(e) => setProductSlug(e.target.value)}
                placeholder="e.g. raw-ginger"
              />
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="quantity">
                Quantity
              </label>
              <input
                id="quantity"
                className={inputClassName}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 2 tons"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-semibold text-zinc-900" htmlFor="destination">
                Destination
              </label>
              <input
                id="destination"
                className={inputClassName}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. UK / London"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-zinc-900" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className={textareaClassName}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you need, quantity, destination, and timeline..."
            />
          </div>

          {result ? (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900">
              <p className="font-medium">{result}</p>

              {trackingNumber ? (
                <a
                  className="mt-3 inline-flex items-center font-semibold text-zinc-950 underline underline-offset-4"
                  href={`/track?tracking=${trackingNumber}`}
                >
                  Track your quote
                </a>
              ) : null}
            </div>
          ) : null}

          <button
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Quote"}
          </button>
        </form>
      </div>
    </div>
  );
}
