
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "Website Development",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `BUILTBYRK Project Enquiry - ${form.project}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject: ${form.project}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:rohanbuildswebsite@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#0c0b0a] px-5 pb-24 pt-16 text-[#f3f0ed] md:px-14">

      <p className="text-xs tracking-[0.3em] text-[#f15b43]">
        CONTACT / START A PROJECT
      </p>

      <h1 className="mt-10 text-6xl font-black leading-[0.95] md:text-9xl">
        LET'S TALK
        <br />
        <span className="text-[#f15b43]">IDEAS.</span>
      </h1>

      <p className="mt-8 max-w-lg leading-8 text-white/50">
        Have an idea or a project in mind? Tell me about it.
        Let's explore what we can build together.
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
            <p className="mt-2 text-sm">I'll get back to you as soon as possible.</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="mb-2 block text-xs text-white/50">
              YOUR NAME
            </label>
            <input
              required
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
            className="rounded-full bg-[#f15b43] px-8 py-4 text-sm font-semibold transition hover:bg-[#ff765f]"
          >
            Send enquiry ↗
          </button>

          {submitted && (
            <p className="text-sm text-white/60">
              Your email app should open with your enquiry.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
