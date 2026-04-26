import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminLeadershipPage() {
  const members = await prisma.leadershipMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
            Leadership Team
          </h1>
          <p className="mt-1 text-sm leading-6 text-zinc-800">
            Manage executives and leadership members.
          </p>
        </div>

        <Link
          href="/admin/leadership/new"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 sm:w-auto"
        >
          Add Member
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b text-zinc-700">
              <th className="py-3">Photo</th>
              <th className="py-3">Name</th>
              <th className="py-3">Title</th>
              <th className="py-3">Sort</th>
              <th className="py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b">
                <td className="py-3">
                  {member.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="h-14 w-14 rounded-xl border border-zinc-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-xs font-medium text-zinc-700">
                      No photo
                    </div>
                  )}
                </td>

                <td className="py-3 font-medium text-zinc-900">
                  {member.name}
                </td>

                <td className="py-3 text-zinc-900">{member.title}</td>

                <td className="py-3 text-zinc-900">{member.sortOrder}</td>

                <td className="py-3">
                  <Link
                    href={`/admin/leadership/${member.id}`}
                    className="font-medium text-zinc-900 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {members.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-zinc-800">
            No leadership members yet.
          </p>
        ) : null}
      </div>
    </div>
  );
}