
"use client";

import { useState } from "react";

const servicess = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, functional websites built around your business goals.",
    features: [
      "Custom website development",
      "Mobile responsive layouts",
      "Contact forms and navigation",
      "Performance optimisation",
    ],
  },
  {
    number: "02",
    title: "UI / UX Design",
    description:
      "Thoughtful interfaces that make digital experiences easier to use.",
    features: [
      "Website layouts",
      "Visual direction",
      "User-friendly navigation",
      "Design systems",
    ],
  },
  {
    number: "03",
    title: "Responsive Web Design",
    description:
      "A consistent experience across desktop, tablet and mobile.",
    features: [
      "Mobile-first layouts",
      "Tablet optimisation",
      "Flexible components",
      "Cross-device testing",
    ],
  },
  {
    number: "04",
    title: "Website Redesign",
    description:
      "Give an existing website a clearer and more modern experience.",
    features: [
      "Visual refresh",
      "Layout improvements",
      "Content structure",
      "Usability improvements",
    ],
  },
];

export default function servicessPage() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#0c0b0a] px-5 pb-24 pt-16 text-[#f3f0ed] md:px-14">

      {/* HEADER */}
      <p className="text-xs tracking-[0.3em] text-[#f15b43]">
        WHAT I DO / servicess
      </p>

      <h1 className="mt-8 text-6xl font-black leading-[0.95] tracking-tight md:text-9xl">
        IDEAS INTO
        <br />
        <span className="text-[#f15b43]">DIGITAL.</span>
      </h1>

      <div className="mt-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <p className="max-w-lg leading-8 text-white/50">
          I create thoughtful digital experiences that help
          businesses build their online presence.
        </p>

        <span className="text-xs tracking-widest text-white/40">
          04 servicess / BUILTBYRK
        </span>
      </div>

      {/* servicess */}
      <section className="mt-20 border-t border-white/15">

        {servicess.map((servicess, index) => (
          <article
            key={servicess.number}
            className="border-b border-white/15"
          >
            <button
              type="button"
              onClick={() =>
                setActive(active === index ? null : index)
              }
              aria-expanded={active === index}
              className="flex w-full items-center justify-between gap-5 py-7 text-left md:py-9"
            >
              <div className="flex items-center gap-5 md:gap-10">
                <span className="text-xs text-[#f15b43]">
                  {servicess.number}
                </span>

                <span className="text-xl font-semibold tracking-tight transition-colors hover:text-[#f15b43] md:text-3xl">
                  {servicess.title}
                </span>
              </div>

              <span className="text-2xl text-[#f15b43]">
                {active === index ? "−" : "+"}
              </span>
            </button>

            {active === index && (
              <div className="grid gap-6 pb-8 pl-9 md:grid-cols-2 md:pl-16">
                <p className="max-w-md leading-7 text-white/50">
                  {servicess.description}
                </p>

                <ul className="space-y-3">
                  {servicess.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-white/70"
                    >
                      <span className="mr-3 text-[#f15b43]">↗</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </section>

      {/* PROCESS */}
      <section className="mt-24 border-t border-white/10 pt-12">
        <p className="text-xs tracking-[0.3em] text-[#f15b43]">
          THE PROCESS
        </p>

        <h2 className="mt-5 text-4xl font-bold md:text-6xl">
          Simple. Clear. Effective.
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Discuss", "Understand your idea and goals."],
            ["02", "Plan", "Define the structure and direction."],
            ["03", "Create", "Design and develop your website."],
            ["04", "Deliver", "Test and prepare the final website."],
          ].map(([number, title, detail]) => (
            <div key={number} className="border-t border-white/20 pt-5">
              <span className="text-xs text-[#f15b43]">{number}</span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/45">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mt-24 border-t border-white/10 py-16">
        <p className="text-xs tracking-[0.3em] text-[#f15b43]">
          HAVE A PROJECT IN MIND?
        </p>

        <h2 className="mt-6 text-4xl font-black leading-tight md:text-7xl">
          LET'S MAKE IT
          <br />
          <span className="text-[#f15b43]">HAPPEN.</span>
        </h2>

        <a
          href="/contact"
          className="mt-9 inline-block rounded-full bg-[#f15b43] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#ff765f]"
        >
          Discuss your project ↗
        </a>
      </section>

    </main>
  );
}
