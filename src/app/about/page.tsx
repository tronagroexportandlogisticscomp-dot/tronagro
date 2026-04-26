import Link from "next/link";
import { getSiteSetting } from "@/lib/site-settings";
import { prisma } from "@/lib/prisma";
import LocaleSwitcher from "@/components/LocaleSwitcher";


export const metadata = {
  title: "About",
  description: "Learn about Tronagro Export & Logistics, our leadership, approvals, and export credibility.",
};


export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSetting();
  const locales = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];

  const profile = await prisma.companyProfile.findFirst({
    include: {
      approvals: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const leadership = await prisma.leadershipMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-5">
            {settings.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-20 object-contain"
              />
            ) : null}
          </Link>

          <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4">
  <Link className="text-zinc-900 hover:text-black" href="/products">
    Products
  </Link>
  <Link className="text-zinc-900 hover:text-black" href="/quote">
    Request Quote
  </Link>
  <Link className="text-zinc-900 hover:text-black" href="/track">
    Track Quote
  </Link>
  <Link className="text-zinc-900 hover:text-black" href="/about">
    About
  </Link>

  <LocaleSwitcher locales={locales} />
</nav>
        </div>
      </header>

      {/* About content */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950">About {settings.siteName}</h1>

        <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          {settings.aboutHtml ? (
            <div
              className="max-w-none space-y-4 leading-relaxed text-zinc-900"
              dangerouslySetInnerHTML={{ __html: settings.aboutHtml }}
            />
          ) : (
            <p className="text-zinc-700">
              No About content yet. Go to Admin → Site Settings and add your About text.
            </p>
          )}
        </div>

        {/* CEO section */}
        {/* {profile ? (
          <section className="mt-10 rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Leadership</h2>

            <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr]">
              <div>
                {profile.ceoPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.ceoPhoto}
                    alt={profile.ceoName ?? "CEO"}
                    className="h-56 w-56 rounded-2xl object-cover border"
                  />
                ) : (
                  <div className="flex h-56 w-56 items-center justify-center rounded-2xl border bg-zinc-100 text-sm text-zinc-500">
                    No CEO photo yet
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  {profile.ceoName ?? "CEO Name"}
                </h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {profile.ceoTitle ?? "Company Leadership"}
                </p>

                <p className="mt-4 whitespace-pre-line text-zinc-700">
                  {profile.ceoBio ?? "No CEO bio added yet."}
                </p>
              </div>
            </div>
          </section>
        ) : null} */}

                {leadership.length ? (
          <section className="mt-10 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Leadership Team</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-800">
                  Meet the people behind Tronagro’s export operations and business direction.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((member) => (
                <div
                  key={member.id}
                  className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm"
                >
                  <div className="overflow-hidden rounded-2xl bg-zinc-100">
                    {member.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="h-72 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-72 items-center justify-center text-sm text-zinc-500">
                        No photo
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-zinc-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-700">
                      {member.title}
                    </p>

                    {member.bio ? (
                      <p className="mt-3 text-sm leading-6 text-zinc-800">
                        {member.bio}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Certifications / approvals */}
        <section className="mt-10 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">Approvals & Certifications</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-800">
            Documents and approvals that support export trust and buyer confidence.
          </p>

          {profile?.approvals?.length ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.approvals.map((approval) => (
                <div
                  key={approval.id}
                  className="rounded-2xl border bg-zinc-50 p-4"
                >
                  <div className="text-sm font-medium">{approval.title}</div>

                  <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={approval.imageUrl}
                      alt={approval.title}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-zinc-800">
              No approvals or certificates added yet.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

