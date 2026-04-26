"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApprovalForm({
  companyId,
}: {
  companyId: string | null;
}) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setMsg(null);

    if (!companyId) {
      setMsg("No company profile found yet.");
      return;
    }

    setSaving(true);

    const res = await fetch("/api/admin/ceo/approvals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        companyId,
      }),
    });

    setSaving(false);

    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setMsg(data.error ?? "Failed to add approval");
      return;
    }

    setMsg("Approval added ✅");
    setTitle("");
    setImageUrl("");
    router.refresh();
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <h2 className="text-lg font-bold text-zinc-950 text-center sm:text-left">
        Add Approval
      </h2>

      <div className="mt-4 grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="approval-title" className="text-sm font-semibold text-zinc-900">
            Title
          </label>
          <input
            id="approval-title"
            className={inputClassName}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Export Certificate"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="approval-image" className="text-sm font-semibold text-zinc-900">
            Image URL
          </label>
          <input
            id="approval-image"
            className={inputClassName}
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://..."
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
          {saving ? "Saving..." : "Add Approval"}
        </button>
      </div>
    </div>
  );
}

