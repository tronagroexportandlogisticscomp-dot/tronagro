"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteProductButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function deleteProduct() {
    const ok = window.confirm("Delete this product? This cannot be undone.");
    if (!ok) return;

    setDeleting(true);

    const res = await fetch(`/api/admin/products/${productId}`, {
      method: "DELETE",
    });

    setDeleting(false);

    if (!res.ok) {
      alert("Failed to delete product");
      return;
    }

    router.refresh();
  }

  return (
    <button
      onClick={deleteProduct}
      disabled={deleting}
      className="font-medium text-red-700 hover:underline disabled:opacity-60"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}