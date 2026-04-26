"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type ProductType = "RAW" | "PROCESSED";

export default function NewProductPage() {
  const router = useRouter();

  const [type, setType] = useState<ProductType>("RAW");
  const [slug, setSlug] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [descEn, setDescEn] = useState("");
  const [nutriEn, setNutriEn] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toProductType(value: string): ProductType {
    return value === "PROCESSED" ? "PROCESSED" : "RAW";
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!slug.trim() || !nameEn.trim() || !descEn.trim()) {
      setError("Slug, Name (EN) and Description (EN) are required.");
      return;
    }

    setSaving(true);

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        slug: slug.trim(),
        thumbnailUrl: thumbnailUrl.trim() || null,
        translation: {
          locale: "en",
          name: nameEn.trim(),
          description: descEn.trim(),
          nutritionalValue: nutriEn.trim() || null,
        },
      }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setError(data?.error ?? "Failed to create product");
      return;
    }

    // router.push("/admin/products");

    // const data = (await res.json()) as { product?: { id: string } };

    const data = (await res.json().catch(() => ({}))) as {
      product?: { id: string };
    };

    console.log("CREATE PRODUCT RESPONSE:", data);

  if (data.product?.id) {
    router.push(`/admin/products/${data.product.id}`);
  } else {
    setError("Product was created but no product ID was returned.");
    router.push("/admin/products");
  }

  router.refresh();

  if (data.product?.id) {

    router.push(`/admin/products/${data.product.id}`);
  } else {
  router.push("/admin/products");
  }

    router.refresh();
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const labelClassName = "text-sm font-semibold text-zinc-900";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
        Add Product
      </h1>

      <p className="mt-1 text-sm leading-6 text-zinc-800">
        Create a product with English translation.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="type" className={labelClassName}>
            Type
          </label>
          <select
            id="type"
            className={inputClassName}
            value={type}
            onChange={(e) => setType(toProductType(e.target.value))}
          >
            <option value="RAW">RAW</option>
            <option value="PROCESSED">PROCESSED</option>
          </select>
        </div>

        <div className="grid gap-2">
          <label htmlFor="slug" className={labelClassName}>
            Slug (unique)
          </label>
          <input
            id="slug"
            className={inputClassName}
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="e.g. raw-hibiscus"
            autoComplete="off"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="thumbnailUrl" className={labelClassName}>
            Thumbnail URL (optional)
          </label>
          <input
            id="thumbnailUrl"
            className={inputClassName}
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://..."
            autoComplete="off"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="nameEn" className={labelClassName}>
            Name (EN)
          </label>
          <input
            id="nameEn"
            className={inputClassName}
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="descEn" className={labelClassName}>
            Description (EN)
          </label>
          <textarea
            id="descEn"
            className={textareaClassName}
            rows={5}
            value={descEn}
            onChange={(e) => setDescEn(e.target.value)}
            placeholder="Enter product description"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="nutriEn" className={labelClassName}>
            Nutritional Value (EN) (optional)
          </label>
          <input
            id="nutriEn"
            className={inputClassName}
            value={nutriEn}
            onChange={(e) => setNutriEn(e.target.value)}
            placeholder="Enter nutritional value"
          />
        </div>

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <button
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          disabled={saving}
        >
          {saving ? "Saving..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}

