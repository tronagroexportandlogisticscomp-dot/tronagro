import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LeadershipEditor from "../leadership-editor";

export default async function EditLeadershipMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const member = await prisma.leadershipMember.findUnique({
    where: { id },
  });

  if (!member) return notFound();

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <Link
          className="text-sm font-medium text-zinc-900 hover:underline"
          href="/admin/leadership"
        >
          ← Back to leadership
        </Link>
      </div>

      <h1 className="text-xl font-bold text-zinc-950 sm:text-2xl">
        Edit Leadership Member
      </h1>

      <div className="mt-6">
        <LeadershipEditor
          mode="edit"
          memberId={member.id}
          initialName={member.name}
          initialTitle={member.title}
          initialBio={member.bio ?? ""}
          initialPhotoUrl={member.photoUrl ?? ""}
          initialSortOrder={member.sortOrder}
        />
      </div>
    </div>
  );
}