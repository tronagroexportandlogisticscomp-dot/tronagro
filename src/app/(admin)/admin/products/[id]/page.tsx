import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import TranslationManager from "./translation-manager";
import ProductEditor from "./product-editor";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
    include: { translations: true },
  });

  if (!product) return notFound();

  const normalizedType =
    product.type === "PROCESSED" ? "PROCESSED" : "RAW";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
        Edit Product
      </h1>

      <div className="mt-4 grid gap-2 text-sm text-zinc-900">
        <p className="break-all">
          <span className="font-semibold text-zinc-950">Slug:</span>{" "}
          <span className="font-medium">{product.slug}</span>
        </p>

        <p>
          <span className="font-semibold text-zinc-950">Type:</span>{" "}
          <span className="font-medium">{product.type}</span>
        </p>
      </div>

      <div className="mt-6">
        <ProductEditor
          productId={product.id}
          initialSlug={product.slug}
          initialType={normalizedType}
          initialCategory={product.category}
          initialThumbnailUrl={product.thumbnailUrl}
          initialVideoUrl={product.videoUrl}
          initialGalleryImage1={product.galleryImage1}
          initialGalleryImage2={product.galleryImage2}
          initialGalleryImage3={product.galleryImage3}
          initialGalleryImage4={product.galleryImage4}
        />
      </div>

      <div className="mt-8">
        <TranslationManager
          productId={product.id}
          translations={product.translations}
        />
      </div>
    </div>
  );
}