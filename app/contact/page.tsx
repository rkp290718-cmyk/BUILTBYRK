"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "Website Development",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Something went wrong.");
        return;
      }

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        project: "Website Development",
        message: "",
      });
    } catch {
      setError("Unable to send your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0c0b0a] px-5 pb-24 pt-16 text-[#f3f0ed] md:px-14">
      <p className="text-xs tracking-[0.3em] text-[#f15b43]">
        CONTACT / START A PROJECT
      </p>

      <h1 className="mt-10 text-6xl font-black leading-[0.95] md:text-9xl">
        LET&apos;S TALK
        <br />
        <span className="text-[#f15b43]">IDEAS.</span>
      </h1>

      <p className="mt-8 max-w-lg leading-8 text-white/50">
        Have an idea or a project in mind? Tell me about it.
        Let&apos;s explore what we can build together.
      </p>

      <div className="mt-16 grid gap-14 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-widest text-[#f15b43]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 text-3xl font-bold">
            Start a conversation.
          </h2>

          <p className="mt-5 leading-8 text-white/50">
            BUILTBYRK
            <br />
            Creative Development
            <br />
            Ahmedabad, India
          </p>

          <div className="mt-10 border-t border-white/10 pt-7">
            <p className="text-xs text-white/40">RESPONSE</p>
            <p className="mt-2 text-sm">
              I&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-2 block text-xs text-white/50">
              YOUR NAME
            </label>
            <input
              required
              maxLength={100}
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Enter your name"
              className="w-full border-b border-white/20 bg-transparent py-4 text-sm outline-none transition focus:border-[#f15b43]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-white/50">
              EMAIL ADDRESS
            </label>
            <input
              required
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="you@example.com"
              className="w-full border-b border-white/20 bg-transparent py-4 text-sm outline-none transition focus:border-[#f15b43]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-white/50">
              PROJECT TYPE
            </label>
            <select
              value={form.project}
              onChange={(e) =>
                setForm({ ...form, project: e.target.value })
              }
              className="w-full border-b border-white/20 bg-[#0c0b0a] py-4 text-sm outline-none focus:border-[#f15b43]"
            >
              <option>Website Development</option>
              <option>UI / UX Design</option>
              <option>Website Redesign</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-white/50">
              TELL ME ABOUT YOUR PROJECT
            </label>
            <textarea
              required
              maxLength={5000}
              rows={4}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              placeholder="Write a few details..."
              className="w-full resize-y border-b border-white/20 bg-transparent py-4 text-sm outline-none focus:border-[#f15b43]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-[#f15b43] px-8 py-4 text-sm font-semibold transition hover:bg-[#ff765f] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send enquiry ↗"}
          </button>

          {submitted && (
            <p className="text-sm text-green-400">
              Your enquiry has been received successfully!
            </p>
          )}

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}
        </form>
      </div>
    </main>
  );
}