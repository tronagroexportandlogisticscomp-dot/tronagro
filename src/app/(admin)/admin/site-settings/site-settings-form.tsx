"use client";

import { useState } from "react";
import type { SiteSetting } from "@prisma/client";

export default function SiteSettingsForm({ initial }: { initial: SiteSetting }) {
  const [siteName, setSiteName] = useState(initial.siteName);
  const [logoUrl, setLogoUrl] = useState(initial.logoUrl ?? "");
  const [aboutHtml, setAboutHtml] = useState(initial.aboutHtml ?? "");
  const [facebookUrl, setFacebookUrl] = useState(initial.facebookUrl ?? "");
  const [instagramUrl, setInstagramUrl] = useState(initial.instagramUrl ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(initial.linkedinUrl ?? "");
  const [twitterUrl, setTwitterUrl] = useState(initial.twitterUrl ?? "");
  const [whatsappUrl, setWhatsappUrl] = useState(initial.whatsappUrl ?? "");

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setMsg(null);
    setSaving(true);

    const res = await fetch("/api/admin/site-settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteName,
        logoUrl: logoUrl || null,
        aboutHtml: aboutHtml || null,
        facebookUrl: facebookUrl || null,
        instagramUrl: instagramUrl || null,
        linkedinUrl: linkedinUrl || null,
        twitterUrl: twitterUrl || null,
        whatsappUrl: whatsappUrl || null,
      }),
    });

    setSaving(false);

    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      ok?: boolean;
    };

    if (!res.ok) {
      setMsg(data.error ?? "Failed to save");
      return;
    }

    setMsg("Saved ✅");
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const labelClassName = "text-sm font-semibold text-zinc-900";

  return (
    <div className="grid gap-5">
      {msg ? (
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-900">
          {msg}
        </div>
      ) : null}

      <div className="grid gap-2">
        <label className={labelClassName} htmlFor="siteName">
          Site Name
        </label>
        <input
          id="siteName"
          aria-label="Site Name"
          className={inputClassName}
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          placeholder="Enter site name"
        />
      </div>

      <div className="grid gap-2">
        <label className={labelClassName} htmlFor="logoUrl">
          Logo URL
        </label>
        <input
          id="logoUrl"
          aria-label="Logo URL"
          className={inputClassName}
          value={logoUrl}
          onChange={(e) => setLogoUrl(e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="grid gap-2">
        <label className={labelClassName} htmlFor="aboutHtml">
          About (HTML or text)
        </label>
        <textarea
          id="aboutHtml"
          aria-label="About content"
          className={textareaClassName}
          rows={6}
          value={aboutHtml}
          onChange={(e) => setAboutHtml(e.target.value)}
          placeholder="Write About content..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="facebookUrl">
            Facebook
          </label>
          <input
            id="facebookUrl"
            aria-label="Facebook URL"
            className={inputClassName}
            value={facebookUrl}
            onChange={(e) => setFacebookUrl(e.target.value)}
            placeholder="https://facebook.com/..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="instagramUrl">
            Instagram
          </label>
          <input
            id="instagramUrl"
            aria-label="Instagram URL"
            className={inputClassName}
            value={instagramUrl}
            onChange={(e) => setInstagramUrl(e.target.value)}
            placeholder="https://instagram.com/..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="linkedinUrl">
            LinkedIn
          </label>
          <input
            id="linkedinUrl"
            aria-label="LinkedIn URL"
            className={inputClassName}
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="https://linkedin.com/in/..."
          />
        </div>

        <div className="grid gap-2">
          <label className={labelClassName} htmlFor="twitterUrl">
            Twitter/X
          </label>
          <input
            id="twitterUrl"
            aria-label="Twitter or X URL"
            className={inputClassName}
            value={twitterUrl}
            onChange={(e) => setTwitterUrl(e.target.value)}
            placeholder="https://x.com/..."
          />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label className={labelClassName} htmlFor="whatsappUrl">
            WhatsApp
          </label>
          <input
            id="whatsappUrl"
            aria-label="WhatsApp URL"
            className={inputClassName}
            value={whatsappUrl}
            onChange={(e) => setWhatsappUrl(e.target.value)}
            placeholder="https://wa.me/234..."
          />
        </div>
      </div>

      <button
        className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
        onClick={save}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}