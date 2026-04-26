"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ProductType = "RAW" | "PROCESSED";

export default function ProductEditor({
  productId,
  initialSlug,
  initialType,
  initialCategory,
  initialThumbnailUrl,
  initialVideoUrl,
  initialGalleryImage1,
  initialGalleryImage2,
  initialGalleryImage3,
  initialGalleryImage4,
}: {
  productId: string;
  initialSlug: string;
  initialType: ProductType;
  initialCategory: string | null;
  initialThumbnailUrl: string | null;
  initialVideoUrl: string | null;
  initialGalleryImage1: string | null;
  initialGalleryImage2: string | null;
  initialGalleryImage3: string | null;
  initialGalleryImage4: string | null;
}) {
  const router = useRouter();

  const [slug, setSlug] = useState(initialSlug);
  const [type, setType] = useState<ProductType>(initialType);
  const [category, setCategory] = useState(initialCategory ?? "");
  const [thumbnailUrl, setThumbnailUrl] = useState(initialThumbnailUrl ?? "");
  const [videoUrl, setVideoUrl] = useState(initialVideoUrl ?? "");
  const [galleryImage1, setGalleryImage1] = useState(initialGalleryImage1 ?? "");
  const [galleryImage2, setGalleryImage2] = useState(initialGalleryImage2 ?? "");
  const [galleryImage3, setGalleryImage3] = useState(initialGalleryImage3 ?? "");
  const [galleryImage4, setGalleryImage4] = useState(initialGalleryImage4 ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function uploadThumbnail(file: File) {
    setMsg(null);
    setUploading(true);

    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setUploading(false);

    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setMsg(data?.error ?? "Upload failed");
      return;
    }

    const data = (await res.json()) as { url: string };
    setThumbnailUrl(data.url);
    setMsg("Uploaded ✅");
  }

  async function save() {
    setMsg(null);
    setSaving(true);

    const res = await fetch(`/api/admin/products/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        type,
        category: category.trim() || null,
        thumbnailUrl: thumbnailUrl.trim() || null,
        videoUrl: videoUrl.trim() || null,
        galleryImage1: galleryImage1.trim() || null,
        galleryImage2: galleryImage2.trim() || null,
        galleryImage3: galleryImage3.trim() || null,
        galleryImage4: galleryImage4.trim() || null,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setMsg(data?.error ?? "Save failed");
      return;
    }

    setMsg("Saved ✅");
    router.refresh();
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const selectClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const fileClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const labelClassName = "text-sm font-semibold text-zinc-900";

  return (
    <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <h2 className="text-lg font-bold text-zinc-950">
        Product Details
      </h2>

      <div className="mt-4 grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="ptype" className={labelClassName}>
            Type
          </label>
          <select
            id="ptype"
            className={selectClassName}
            value={type}
            onChange={(e) => setType(e.target.value === "PROCESSED" ? "PROCESSED" : "RAW")}
          >
            <option value="RAW">RAW</option>
            <option value="PROCESSED">PROCESSED</option>
          </select>
        </div>

        <div className="grid gap-2">
          <label htmlFor="pcategory" className={labelClassName}>
            Category
          </label>
          <input
            id="pcategory"
            className={inputClassName}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Spices, Nuts, Seeds"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="pslug" className={labelClassName}>
            Slug
          </label>
          <input
            id="pslug"
            className={inputClassName}
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Enter product slug"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="pthumb" className={labelClassName}>
            Thumbnail (upload or URL)
          </label>

          <input
            id="pthumb"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className={fileClassName}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadThumbnail(f);
            }}
          />

          <input
            className={inputClassName}
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="or paste image URL"
            autoComplete="off"
          />

          {uploading ? (
            <p className="text-sm font-medium text-zinc-800">Uploading...</p>
          ) : null}

          {thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbnailUrl}
              alt="thumbnail preview"
              className="mt-2 h-32 w-full max-w-xs rounded-xl border border-zinc-200 object-cover"
            />
          ) : null}
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="videoUrl">
            Product Video URL (optional)
          </label>
          <input
            id="videoUrl"
            className={inputClassName}
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://...mp4 (direct link recommended)"
            autoComplete="off"
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="galleryImage1">
            Gallery Image 1
          </label>
          <input
            id="galleryImage1"
            className={inputClassName}
            value={galleryImage1}
            onChange={(e) => setGalleryImage1(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="galleryImage2">
            Gallery Image 2
          </label>
          <input
            id="galleryImage2"
            className={inputClassName}
            value={galleryImage2}
            onChange={(e) => setGalleryImage2(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="galleryImage3">
            Gallery Image 3
          </label>
          <input
            id="galleryImage3"
            className={inputClassName}
            value={galleryImage3}
            onChange={(e) => setGalleryImage3(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="galleryImage4">
            Gallery Image 4
          </label>
          <input
            id="galleryImage4"
            className={inputClassName}
            value={galleryImage4}
            onChange={(e) => setGalleryImage4(e.target.value)}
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
          {saving ? "Saving..." : "Save Product Details"}
        </button>
      </div>
    </div>
  );
}