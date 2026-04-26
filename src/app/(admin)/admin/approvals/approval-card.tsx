// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function ApprovalCard({
//   id,
//   title,
//   imageUrl,
// }: {
//   id: string;
//   title: string;
//   imageUrl: string;
// }) {
//   const router = useRouter();
//   const [deleting, setDeleting] = useState(false);

//   async function remove() {
//     const ok = window.confirm("Delete this approval?");
//     if (!ok) return;

//     setDeleting(true);

//     const res = await fetch(`/api/admin/ceo/approvals/${id}`, {
//       method: "DELETE",
//     });

//     setDeleting(false);

//     if (!res.ok) {
//       alert("Failed to delete approval");
//       return;
//     }

//     router.refresh();
//   }

//   return (
//     <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm">
//       <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:justify-between">
//         <div className="min-w-0">
//           <div className="break-words text-sm font-semibold text-zinc-950">
//             {title}
//           </div>
//         </div>

//         <button
//           className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
//           onClick={remove}
//           disabled={deleting}
//         >
//           {deleting ? "Deleting..." : "Delete"}
//         </button>
//       </div>

//       <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-white">
//         {/* eslint-disable-next-line @next/next/no-img-element */}
//         <img
//           src={imageUrl}
//           alt={title}
//           className="h-48 w-full object-cover sm:h-56"
//         />
//       </div>
//     </div>
//   );
// }

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApprovalCard({
  id,
  title,
  imageUrl,
}: {
  id: string;
  title: string;
  imageUrl: string;
}) {
  const router = useRouter();

  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editTitle, setEditTitle] = useState(title);
  const [editImageUrl, setEditImageUrl] = useState(imageUrl);

  async function saveEdit() {
    setSaving(true);

    const res = await fetch(`/api/admin/ceo/approvals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        imageUrl: editImageUrl,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      alert("Failed to update approval");
      return;
    }

    setEditing(false);
    router.refresh();
  }

  async function remove() {
    const ok = window.confirm("Delete this approval?");
    if (!ok) return;

    setDeleting(true);

    const res = await fetch(`/api/admin/ceo/approvals/${id}`, {
      method: "DELETE",
    });

    setDeleting(false);

    if (!res.ok) {
      alert("Failed to delete approval");
      return;
    }

    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="break-words text-center text-sm font-semibold text-zinc-950 sm:text-left">
            {title}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
  <button
    className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
    onClick={() => setEditing((v) => !v)}
  >
    {editing ? "Cancel" : "Edit"}
  </button>

  <button
    className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
    onClick={remove}
    disabled={deleting}
  >
    {deleting ? "Deleting..." : "Delete"}
  </button>
</div>
      </div>

      {editing ? (
        <div className="mt-4 grid gap-3">
          <input
            className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none focus:border-black"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Approval title"
          />

          <input
            className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none focus:border-black"
            value={editImageUrl}
            onChange={(e) => setEditImageUrl(e.target.value)}
            placeholder="Image URL"
          />

          <button
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:w-fit"
            onClick={saveEdit}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      ) : null}

      <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <img
          src={editImageUrl}
          alt={editTitle}
          className="h-48 w-full object-cover sm:h-56"
        />
      </div>
    </div>
  );
}
