"use client";

import { useState } from "react";
import Link from "next/link";

export default function ProductInquiryForm({
  productSlug,
  productName,
}: {
  productSlug: string;
  productName: string;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [quantity, setQuantity] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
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
        company,
        productSlug,
        quantity,
        destination,
        message,
      }),
    });

    setLoading(false);

    const data = (await res.json().catch(() => ({ error: "Invalid server response" }))) as
      | { ok: true; quote: { trackingNumber: string } }
      | { error: string };

    if (!res.ok) {
      setResult("error" in data ? data.error : "Failed to submit inquiry");
      return;
    }

    if ("quote" in data) {
      const tn = data.quote.trackingNumber;
      setTrackingNumber(tn);
      setResult(`Inquiry sent ✅ Tracking Number: ${tn}`);
      setFullName("");
      setEmail("");
      setCompany("");
      setQuantity("");
      setDestination("");
      setMessage("");
    }
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-zinc-950 sm:text-2xl">
        Send Product Inquiry
      </h2>

      <p className="mt-2 text-sm leading-6 text-zinc-800">
        Ask about <span className="font-semibold text-zinc-950">{productName}</span> and get a tracking number instantly.
      </p>

      <form onSubmit={submit} className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="inq-fullName"
            >
              Full Name *
            </label>
            <input
              id="inq-fullName"
              className={inputClassName}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="inq-email"
            >
              Email *
            </label>
            <input
              id="inq-email"
              type="email"
              className={inputClassName}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="inq-company"
            >
              Company
            </label>
            <input
              id="inq-company"
              className={inputClassName}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter company name"
            />
          </div>

          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="inq-quantity"
            >
              Quantity
            </label>
            <input
              id="inq-quantity"
              className={inputClassName}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 2 tons"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <label
            className="text-sm font-semibold text-zinc-900"
            htmlFor="inq-destination"
          >
            Destination
          </label>
          <input
            id="inq-destination"
            className={inputClassName}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Germany / Hamburg"
          />
        </div>

        <div className="grid gap-2">
          <label
            className="text-sm font-semibold text-zinc-900"
            htmlFor="inq-message"
          >
            Message
          </label>
          <textarea
            id="inq-message"
            className={textareaClassName}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us your requirements..."
          />
        </div>

        {result ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900">
            <p className="font-medium">{result}</p>

            {trackingNumber ? (
              <Link
                className="mt-3 inline-flex items-center font-semibold text-zinc-950 underline underline-offset-4"
                href={`/track?tracking=${encodeURIComponent(trackingNumber)}`}
              >
                Track your inquiry
              </Link>
            ) : null}
          </div>
        ) : null}

        <button
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Inquiry"}
        </button>
      </form>
    </div>
  );
}