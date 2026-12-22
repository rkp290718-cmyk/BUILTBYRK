
"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    title: "Apex Fitness",
    category: "Website Development",
    type: "Development",
    description: "A premium website concept for a modern fitness brand.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
  },
  {
    number: "02",
    title: "Digital Studio",
    category: "Creative Design",
    type: "Design",
    description: "A creative digital studio identity concept.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
  },
  {
    number: "03",
    title: "Modern Spaces",
    category: "Web Experience",
    type: "Development",
    description: "An architectural and interior design website concept.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
  },
];

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<
    (typeof projects)[number] | null
  >(null);

  const visibleProjects = projects.filter(
    (project) => filter === "All" || project.type === filter
  );

  return (
    <main className="min-h-screen bg-[#0c0b0a] px-5 pb-20 pt-12 text-[#f3f0ed] md:px-14">

      <p className="text-xs tracking-[0.3em] text-[#f15b43]">
        PORTFOLIO / SELECTED PROJECTS
      </p>

      <h1 className="mt-8 text-6xl font-black leading-none md:text-8xl">
        SELECTED
        <br />
        <span className="text-[#f15b43]">WORK.</span>
      </h1>

      <p className="mt-6 max-w-lg text-sm leading-7 text-white/50">
        A selection of creative concepts exploring design,
        development and digital experiences.
      </p>

      <div className="my-10 flex flex-wrap gap-3">
        {["All", "Development", "Design"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full border px-5 py-2 text-xs transition ${
              filter === item
                ? "border-[#f15b43] bg-[#f15b43] text-white"
                : "border-white/20 text-white/60 hover:border-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article key={project.number}>
            <button
              onClick={() => setSelected(project)}
              className="group block w-full text-left"
            >
              <div className="relative h-44 overflow-hidden rounded-lg bg-[#191613] md:h-52">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5" />

                <span className="absolute left-4 top-4 text-xs font-semibold text-white">
                  PROJECT / {project.number}
                </span>

                <span className="absolute bottom-3 right-4 text-2xl text-white">
                  ↗
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <h2 className="text-lg font-bold">{project.title}</h2>
                  <p className="mt-1 text-[10px] tracking-widest text-white/40">
                    {project.category}
                  </p>
                </div>
                <span className="text-xs text-[#f15b43]">
                  {project.number}
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs text-white/40">
        Illustrative portfolio concepts, not completed client projects.
      </p>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-white/10 bg-[#171411] p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex justify-between">
              <span className="text-xs text-[#f15b43]">
                PROJECT / {selected.number}
              </span>
              <button onClick={() => setSelected(null)}>
                CLOSE ×
              </button>
            </div>

            <h2 className="mt-8 text-3xl font-bold">
              {selected.title}
            </h2>

            <p className="mt-4 leading-7 text-white/50">
              {selected.description}
            </p>

            <button
              onClick={() => setSelected(null)}
              className="mt-8 rounded-full bg-[#f15b43] px-6 py-3 text-sm"
            >
              Close project
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
