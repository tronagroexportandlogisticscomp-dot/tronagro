import Link from "next/link";
import LeadershipEditor from "../leadership-editor";

export default function NewLeadershipMemberPage() {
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
        Add Leadership Member
      </h1>

      <div className="mt-6">
        <LeadershipEditor
          mode="create"
          memberId={null}
          initialName=""
          initialTitle=""
          initialBio=""
          initialPhotoUrl=""
          initialSortOrder={0}
        />
      </div>
    </div>
  );
}