import QuotePageClient from "./quote-page-client";

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;

  return <QuotePageClient initialProduct={product ?? ""} />;
}

