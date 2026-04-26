"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function LocaleSwitcher({ locales }: { locales: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const current = (sp.get("locale") ?? "en").toLowerCase();

  function setLocale(nextLocale: string) {
    const params = new URLSearchParams(sp.toString());
    params.set("locale", nextLocale);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <select
      aria-label="Select language"
      className="rounded-lg border bg-white px-2 py-1 text-xs"
      value={current}
      onChange={(e) => setLocale(e.target.value)}
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {l}
        </option>
      ))}
    </select>
  );
}