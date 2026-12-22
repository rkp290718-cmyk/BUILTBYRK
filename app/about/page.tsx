
"use client";

import { useState } from "react";

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Responsive Design",
  "UI/UX Design",
  "Creative Development",
  "Web Design",
];

const milestones = [
  {
    year: "01",
    title: "Discover",
    detail: "Understanding the idea, audience and purpose behind a project.",
  },
  {
    year: "02",
    title: "Design",
    detail: "Creating layouts, visual systems and thoughtful user experiences.",
  },
  {
    year: "03",
    title: "Develop",
    detail: "Turning the design into a responsive and functional website.",
  },
  {
    year: "04",
    title: "Refine",
    detail: "Testing, improving and polishing the final experience.",
  },
];

export default function AboutPage() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#0c0b0a] px-5 pb-24 pt-12 text-[#f3f0ed] md:px-14">

      {/* INTRO */}
      <p className="text-xs tracking-[0.3em] text-[#f15b43]">
        ABOUT / THE PERSON BEHIND THE PIXELS
      </p>

      <h1 className="mt-10 text-6xl font-black leading-[0.95] tracking-tight md:text-9xl">
        MORE THAN
        <br />
        <span className="text-[#f15b43]">JUST CODE.</span>
      </h1>

      <p className="mt-8 max-w-xl text-base leading-8 text-white/50">
        I believe great digital experiences are built where
        creativity, technology and purpose meet.
      </p>

      {/* PROFILE */}
      <section className="mt-16 grid gap-10 md:grid-cols-2 md:items-center">

        <div className="relative overflow-hidden rounded-xl bg-[#191613]">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000"
            alt="Creative workspace"
            className="h-72 w-full object-cover md:h-[420px]"
          />
          <span className="absolute bottom-5 left-5 text-xs tracking-widest text-white">
            CREATIVITY IN PROGRESS
          </span>
        </div>

        <div>
          <p className="text-xs tracking-widest text-[#f15b43]">
            HELLO, I'M ROHAN
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Building ideas
            <br />
            into experiences.
          </h2>

          <p className="mt-6 leading-8 text-white/55">
            I'm Rohan, an aspiring creative developer based in
            Ahmedabad, India. I enjoy exploring web development,
            visual design and new technologies.
          </p>

          <p className="mt-4 leading-8 text-white/55">
            My goal is to create websites that are visually
            distinctive, easy to use and meaningful to the
            businesses and people they serve.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#f15b43] px-7 py-4 text-sm font-semibold transition hover:bg-[#ff735b]"
          >
            Let's connect ↗
          </a>
        </div>
      </section>

      {/* SKILLS */}
      <section className="mt-28 border-t border-white/10 pt-14">

        <p className="text-xs tracking-[0.3em] text-[#f15b43]">
          01 / MY TOOLKIT
        </p>

        <h2 className="mt-5 text-4xl font-bold md:text-6xl">
          Skills & interests.
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className="rounded-lg border border-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#f15b43]"
            >
              <span className="text-xs text-[#f15b43]">
                0{index + 1}
              </span>
              <p className="mt-4 text-sm font-semibold">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="mt-28 border-t border-white/10 pt-14">

        <p className="text-xs tracking-[0.3em] text-[#f15b43]">
          02 / HOW I WORK
        </p>

        <h2 className="mt-5 text-4xl font-bold md:text-6xl">
          From idea to reality.
        </h2>

        <div className="mt-10">
          {milestones.map((item, index) => (
            <div
              key={item.year}
              className="border-b border-white/10"
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <div className="flex items-center gap-5">
                  <span className="text-sm text-[#f15b43]">
                    {item.year}
                  </span>
                  <span className="text-xl font-semibold md:text-2xl">
                    {item.title}
                  </span>
                </div>

                <span className="text-2xl text-[#f15b43]">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <p className="max-w-xl pb-7 pl-12 leading-7 text-white/50">
                  {item.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* END */}
      <section className="mt-28 rounded-xl bg-[#191613] px-7 py-14 md:px-14">
        <p className="text-xs tracking-[0.3em] text-[#f15b43]">
          HAVE AN IDEA?
        </p>

        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          LET'S BUILD
          <br />
          SOMETHING.
        </h2>

        <a
          href="/contact"
          className="mt-8 inline-block border-b border-[#f15b43] pb-2 text-sm"
        >
          Start a conversation ↗
        </a>
      </section>

    </main>
  );
}
