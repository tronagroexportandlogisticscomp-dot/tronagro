"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type QuoteStatus = "PENDING" | "APPROVED" | "REJECTED";

export default function QuoteActions({
  quoteId,
  initialStatus,
  initialAdminNote,
}: {
  quoteId: string;
  initialStatus: QuoteStatus;
  initialAdminNote: string | null;
}) {
  const router = useRouter();

  const [status, setStatus] = useState<QuoteStatus>(initialStatus);
  const [adminNote, setAdminNote] = useState(initialAdminNote ?? "");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setMsg(null);
    setSaving(true);

    const res = await fetch(`/api/admin/quotes/${quoteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        adminNote: adminNote.trim() || null,
      }),
    });

    setSaving(false);

    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setMsg(data.error ?? "Failed to update quote");
      return;
    }

    setMsg("Quote updated ✅");
    router.refresh();
  }

  const fieldClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <h2 className="text-lg font-bold text-zinc-950">
        Admin Actions
      </h2>

      <div className="mt-4 grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="quoteStatus" className="text-sm font-semibold text-zinc-900">
            Status
          </label>
          <select
            id="quoteStatus"
            className={fieldClassName}
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value === "APPROVED"
                  ? "APPROVED"
                  : e.target.value === "REJECTED"
                  ? "REJECTED"
                  : "PENDING"
              )
            }
          >
            <option value="PENDING">PENDING</option>
            <option value="APPROVED">APPROVED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>

        <div className="grid gap-2">
          <label htmlFor="adminNote" className="text-sm font-semibold text-zinc-900">
            Admin Note
          </label>
          <textarea
            id="adminNote"
            className={textareaClassName}
            rows={5}
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            placeholder="Optional note for this quote"
          />
        </div>

        {msg ? (
          <div className="rounded-xl border border-zinc-200 bg-white p-3 text-sm font-medium text-zinc-900">
            {msg}
          </div>
        ) : null}

        <button
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          onClick={save}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}