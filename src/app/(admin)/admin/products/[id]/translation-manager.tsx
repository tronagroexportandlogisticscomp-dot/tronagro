"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Translation = {
  id: string;
  locale: string;
  name: string;
  description: string;
  nutritionalValue?: string | null;
};

const COMMON_LOCALES = ["en", "fr", "es", "de", "ar", "pt", "ru", "ja", "zh"];

export default function TranslationManager({
  productId,
  translations,
}: {
  productId: string;
  translations: Translation[];
}) {
  const router = useRouter();

  const [locale, setLocale] = useState("fr");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [nutri, setNutri] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const sorted = useMemo(() => {
    return [...translations].sort((a, b) => a.locale.localeCompare(b.locale));
  }, [translations]);

  function loadForEdit(t: Translation) {
    setLocale(t.locale);
    setName(t.name);
    setDesc(t.description);
    setNutri(t.nutritionalValue ?? "");
    setMessage(null);
  }

  async function saveTranslation() {
    setMessage(null);

    if (!locale.trim() || !name.trim() || !desc.trim()) {
      setMessage("Locale, name and description are required.");
      return;
    }

    setSaving(true);

    const res = await fetch(`/api/admin/products/${productId}/translations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale,
        name,
        description: desc,
        nutritionalValue: nutri || null,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setMessage(data?.error ?? "Failed to save translation");
      return;
    }

    setMessage("Saved ✅");
    router.refresh();
  }

  async function deleteTranslation(translationId: string) {
    if (!confirm("Delete this translation?")) return;

    const res = await fetch(`/api/admin/translations/${translationId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      setMessage("Failed to delete translation");
      return;
    }

    setMessage("Deleted ✅");
    router.refresh();
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const buttonClassName =
    "inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition";

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-zinc-950">Translations</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-800">
            Add or edit translations per language (locale).
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        {sorted.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="text-xs font-medium uppercase tracking-wide text-zinc-700">
                  {t.locale}
                </div>
                <div className="mt-1 break-words font-semibold text-zinc-950">
                  {t.name}
                </div>
                <p className="mt-1 break-words text-sm leading-6 text-zinc-800">
                  {t.description}
                </p>
                {t.nutritionalValue ? (
                  <p className="mt-2 break-words text-sm leading-6 text-zinc-800">
                    <span className="font-semibold text-zinc-950">Nutritional:</span>{" "}
                    {t.nutritionalValue}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  className={`${buttonClassName} border border-zinc-300 bg-white text-zinc-950 hover:bg-zinc-100`}
                  onClick={() => loadForEdit(t)}
                >
                  Edit
                </button>
                <button
                  className={`${buttonClassName} border border-red-200 bg-white text-red-700 hover:bg-red-50`}
                  onClick={() => deleteTranslation(t.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {sorted.length === 0 ? (
          <p className="text-sm leading-6 text-zinc-800">No translations yet.</p>
        ) : null}
      </div>

      <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
        <h3 className="text-base font-bold text-zinc-950">
          Add / Update Translation
        </h3>

        <div className="mt-4 grid gap-4">
          <div className="grid gap-2">
            <label htmlFor="locale" className="text-sm font-semibold text-zinc-900">
              Locale
            </label>
            <select
              id="locale"
              className={inputClassName}
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
            >
              {COMMON_LOCALES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
              <option value="custom">custom</option>
            </select>

            {locale === "custom" ? (
              <input
                className={inputClassName}
                placeholder="e.g. it, nl, tr..."
                onChange={(e) => setLocale(e.target.value)}
              />
            ) : null}
          </div>

          <div className="grid gap-2">
            <label htmlFor="tname" className="text-sm font-semibold text-zinc-900">
              Name
            </label>
            <input
              id="tname"
              className={inputClassName}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter translated name"
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="tdesc" className="text-sm font-semibold text-zinc-900">
              Description
            </label>
            <textarea
              id="tdesc"
              className={textareaClassName}
              rows={5}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Enter translated description"
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="tnut" className="text-sm font-semibold text-zinc-900">
              Nutritional Value (optional)
            </label>
            <input
              id="tnut"
              className={inputClassName}
              value={nutri}
              onChange={(e) => setNutri(e.target.value)}
              placeholder="Enter nutritional value"
            />
          </div>

          {message ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-3 text-sm font-medium text-zinc-900">
              {message}
            </div>
          ) : null}

          <button
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            onClick={saveTranslation}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Translation"}
          </button>
        </div>
      </div>
    </div>
  );
}

