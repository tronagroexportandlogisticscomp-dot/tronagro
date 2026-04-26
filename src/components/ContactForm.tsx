"use client";

import { useState } from "react";

type ContactResponse =
  | { ok: true }
  | { error: string };

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);
    setLoading(true);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        company,
        subject,
        message,
      }),
    });

    const data = (await res.json().catch(() => ({
      error: "Invalid server response",
    }))) as ContactResponse;

    setLoading(false);

    if (!res.ok) {
      setResult("error" in data ? data.error : "Failed to send message");
      return;
    }

    setResult("Message sent ✅ We will get back to you soon.");
    setFullName("");
    setEmail("");
    setCompany("");
    setSubject("");
    setMessage("");
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  const textareaClassName =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 outline-none transition focus:border-black focus:ring-2 focus:ring-zinc-200";

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-zinc-950 sm:text-2xl">
        Send us a message
      </h2>

      <form onSubmit={submit} className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="contact-fullName"
            >
              Full Name *
            </label>
            <input
              id="contact-fullName"
              className={inputClassName}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="contact-email"
            >
              Email *
            </label>
            <input
              id="contact-email"
              type="email"
              className={inputClassName}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="contact-company"
            >
              Company
            </label>
            <input
              id="contact-company"
              className={inputClassName}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter company name"
            />
          </div>

          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-zinc-900"
              htmlFor="contact-subject"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              className={inputClassName}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter subject"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <label
            className="text-sm font-semibold text-zinc-900"
            htmlFor="contact-message"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            className={textareaClassName}
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what product or service you are interested in..."
          />
        </div>

        {result ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-900">
            {result}
          </div>
        ) : null}

        <button
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}