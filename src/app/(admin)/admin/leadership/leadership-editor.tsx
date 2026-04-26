"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LeadershipEditor({
  mode,
  memberId,
  initialName,
  initialTitle,
  initialBio,
  initialPhotoUrl,
  initialSortOrder,
}: {
  mode: "create" | "edit";
  memberId: string | null;
  initialName: string;
  initialTitle: string;
  initialBio: string;
  initialPhotoUrl: string;
  initialSortOrder: number;
}) {
  const router = useRouter();

  const [name, setName] = useState(initialName);
  const [title, setTitle] = useState(initialTitle);
  const [bio, setBio] = useState(initialBio);
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const [sortOrder, setSortOrder] = useState(String(initialSortOrder));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setMsg(null);
    setSaving(true);

    const payload = {
      name: name.trim(),
      title: title.trim(),
      bio: bio.trim() || null,
      photoUrl: photoUrl.trim() || null,
      sortOrder: Number(sortOrder || "0"),
    };

    const res = await fetch(
      mode === "create"
        ? "/api/admin/leadership"
        : `/api/admin/leadership/${memberId}`,
      {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      member?: { id: string };
    };

    if (!res.ok) {
      setMsg(data.error ?? "Save failed");
      return;
    }

    if (mode === "create" && data.member?.id) {
      router.push(`/admin/leadership/${data.member.id}`);
      router.refresh();
      return;
    }

    setMsg("Saved ✅");
    router.refresh();
  }

  async function remove() {
    if (!memberId) return;
    const ok = window.confirm("Delete this leadership member?");
    if (!ok) return;

    setMsg(null);
    setDeleting(true);

    const res = await fetch(`/api/admin/leadership/${memberId}`, {
      method: "DELETE",
    });

    setDeleting(false);

    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setMsg(data.error ?? "Delete failed");
      return;
    }

    router.push("/admin/leadership");
    router.refresh();
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const labelClassName = "text-sm font-semibold text-zinc-900";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="lname" className={labelClassName}>
            Name
          </label>
          <input
            id="lname"
            className={inputClassName}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="ltitle" className={labelClassName}>
            Title
          </label>
          <input
            id="ltitle"
            className={inputClassName}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Chief Executive Officer"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="lphoto" className={labelClassName}>
            Photo URL
          </label>
          <input
            id="lphoto"
            className={inputClassName}
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="lsort" className={labelClassName}>
            Sort Order
          </label>
          <input
            id="lsort"
            type="number"
            className={inputClassName}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            placeholder="0"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="lbio" className={labelClassName}>
            Bio
          </label>
          <textarea
            id="lbio"
            className={textareaClassName}
            rows={6}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Write leadership bio..."
          />
        </div>

        {msg ? (
          <div className="rounded-xl border border-zinc-200 bg-white p-3 text-sm font-medium text-zinc-900">
            {msg}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            onClick={save}
            disabled={saving}
          >
            {saving ? "Saving..." : mode === "create" ? "Create Member" : "Save Changes"}
          </button>

          {mode === "edit" ? (
            <button
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
              onClick={remove}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

