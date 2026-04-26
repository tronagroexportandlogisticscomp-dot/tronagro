"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteQuoteButton({ quoteId }: { quoteId: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function deleteQuote() {
    const ok = window.confirm("Delete this quote? This cannot be undone.");
    if (!ok) return;

    setDeleting(true);

    const res = await fetch(`/api/admin/quotes/${quoteId}`, {
      method: "DELETE",
    });

    setDeleting(false);

    if (!res.ok) {
      alert("Failed to delete quote");
      return;
    }

    router.refresh();
  }

  return (
    <button
      onClick={deleteQuote}
      disabled={deleting}
      className="rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white disabled:opacity-60"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}