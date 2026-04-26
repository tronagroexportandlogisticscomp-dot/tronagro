"use client";

import { useState } from "react";

type TrackResponse =
  | {
      ok: true;
      quote: {
        trackingNumber: string;
        status: string;
        adminNote: string | null;
        productSlug: string | null;
        quantity: string | null;
        destination: string | null;
        createdAt: string;
      };
    }
  | { error: string };

export default function TrackPageClient({
  initialTracking,
}: {
  initialTracking: string;
}) {
  const [tracking, setTracking] = useState(initialTracking);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TrackResponse | null>(null);

  async function search() {
    setData(null);
    setLoading(true);

    const res = await fetch(
      `/api/track?tracking=${encodeURIComponent(tracking.trim())}`
    );
    const json = (await res.json().catch(() => ({
      error: "Invalid response",
    }))) as TrackResponse;

    setLoading(false);
    setData(json);
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-xl font-bold text-zinc-950 sm:text-2xl">
          Track Your Quote
        </h1>

        <p className="mt-2 text-sm leading-6 text-zinc-800 sm:text-base">
          Enter your tracking number to view status.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            name="trackingNumber"
            className="h-11 w-full flex-1 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200"
            value={tracking}
            onChange={(e) => setTracking(e.target.value)}
            placeholder="e.g. TRN-2026-AB12CD"
          />
          <button
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={search}
            disabled={loading || !tracking.trim()}
          >
            {loading ? "Checking..." : "Track"}
          </button>
        </div>

        {data ? (
          "ok" in data ? (
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900">
              <div className="grid gap-3">
                <div>
                  <span className="font-semibold text-zinc-950">Status:</span>{" "}
                  <span className="font-medium">{data.quote.status}</span>
                </div>

                <div>
                  <span className="font-semibold text-zinc-950">Tracking:</span>{" "}
                  <span className="break-all rounded bg-white px-2 py-1 font-mono text-zinc-950">
                    {data.quote.trackingNumber}
                  </span>
                </div>

                <div>
                  <span className="font-semibold text-zinc-950">Product:</span>{" "}
                  <span className="font-medium">{data.quote.productSlug ?? "-"}</span>
                </div>

                <div>
                  <span className="font-semibold text-zinc-950">Quantity:</span>{" "}
                  <span className="font-medium">{data.quote.quantity ?? "-"}</span>
                </div>

                <div>
                  <span className="font-semibold text-zinc-950">Destination:</span>{" "}
                  <span className="font-medium">{data.quote.destination ?? "-"}</span>
                </div>

                <div>
                  <span className="font-semibold text-zinc-950">Admin note:</span>{" "}
                  <span className="font-medium">{data.quote.adminNote ?? "-"}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
              {data.error}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}