import TrackPageClient from "./track-page-client";

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ tracking?: string }>;
}) {
  const { tracking } = await searchParams;

  return <TrackPageClient initialTracking={tracking ?? ""} />;
}


