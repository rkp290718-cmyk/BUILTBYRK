const projects = [
  {
    number: "01",
    title: "Apex Fitness",
    type: "WEBSITE DEVELOPMENT",
    color: "from-orange-500/40 to-black",
  },
  {
    number: "02",
    title: "Digital Studio",
    type: "CREATIVE DESIGN",
    color: "from-purple-500/40 to-black",
  },
  {
    number: "03",
    title: "Modern Spaces",
    type: "WEB EXPERIENCE",
    color: "from-blue-500/40 to-black",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0c0b0a] text-[#f3f0ed]">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between px-6 py-7 md:px-14">
        <a href="#" className="text-xl font-black tracking-tight">
          ROHAN<span className="text-[#f15b43]">.</span>
        </a>

        <div className="hidden gap-9 text-xs tracking-widest text-white/60 md:flex">
          <a href="#work" className="hover:text-[#f15b43]">WORK</a>
          <a href="#about" className="hover:text-[#f15b43]">ABOUT</a>
          <a href="#contact" className="hover:text-[#f15b43]">CONTACT</a>
        </div>

        <a href="#contact"
          className="rounded-full border border-white/20 px-5 py-3 text-[10px] tracking-widest hover:bg-white hover:text-black">
          LET'S TALK ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="flex min-h-[82vh] flex-col justify-center px-5 pb-20 pt-16 md:px-14">

        <div className="mb-16 flex items-center justify-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#f15b43]" />
          <span className="text-[11px] tracking-[0.25em] text-white/65">
            AVAILABLE FOR CREATIVE PROJECTS
          </span>
        </div>

        <div className="mx-auto w-full max-w-[1500px]">

          {/* FIRST HEADLINE */}
          <div className="flex items-center justify-center gap-3 md:gap-6">
            <span className="text-[14vw] font-black leading-[0.95] tracking-[-0.075em] md:text-[10.2vw]">
              CREA<span className="text-[#f15b43]">TIVE</span>
            </span>

            <div
              className="h-[11vw] w-[20vw] shrink-0 rounded-full bg-cover bg-center md:h-[8vw] md:w-[15vw]"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1508615070457-7baeba4003ab?w=700)",
              }}
            />
          </div>

          {/* SECOND HEADLINE */}
          <div className="mt-3 flex items-center justify-center gap-3 md:gap-6">

            <div
              className="h-[11vw] w-[20vw] shrink-0 rounded-full bg-cover bg-center md:h-[8vw] md:w-[15vw]"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=700)",
              }}
            />

            <span className="text-[12.5vw] font-black leading-[0.95] tracking-[-0.075em] md:text-[9.5vw]">
              <span className="text-[#f15b43]">DEVE</span>LOPER
            </span>
          </div>
        </div>

        {/* HERO BOTTOM */}
        <div className="mt-20 flex flex-col items-start justify-between gap-9 md:flex-row md:items-end">

          <p className="max-w-[420px] text-base leading-8 text-white/50 md:text-lg">
            Crafting immersive digital experiences through code, design
            and creativity. Building modern websites that make an impression.
            Based in Ahmedabad, India.
          </p>

          <a
            href="#work"
            className="rounded-full bg-[#f15b43] px-10 py-6 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-[#ff735b]"
          >
            View Selected Works ↗
          </a>
        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="border-t border-white/10 px-6 py-28 md:px-14">

        <p className="mb-10 text-xs tracking-[0.3em] text-[#f15b43]">
          01 / THE PERSON BEHIND THE PIXELS
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Design with
            <span className="text-[#f15b43]"> purpose.</span>
            <br />
            Built with
            <span className="text-white/40"> passion.</span>
          </h2>

          <p className="max-w-lg self-end text-lg leading-9 text-white/50">
            I'm Rohan, a creative developer interested in the intersection
            of technology, design and digital experiences. I turn ideas
            into modern, functional websites.
          </p>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="px-6 py-24 md:px-14">

        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-[#f15b43]">
              02 / SELECTED WORK
            </p>
            <h2 className="text-5xl font-bold md:text-7xl">
              Selected work<span className="text-[#f15b43]">.</span>
            </h2>
          </div>
          <span className="hidden text-sm text-white/40 md:block">
            2026 — 2027
          </span>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.number} className="group project-card">
               <div className={`relative flex h-44 md:h-64 items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br ${project.color}`}>
                <span className="text-6xl md:text-8xl font-black text-white/10 transition duration-700 group-hover:scale-110">
                  {project.number}
                </span>
                <span className="absolute bottom-6 right-7 text-3xl text-white transition group-hover:-translate-y-2 group-hover:translate-x-2">
                  ↗
                </span>
              </div>

              <div className="flex items-center justify-between py-5">
                <div>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="mt-2 text-[10px] tracking-widest text-white/40">
                    {project.type}
                  </p>
                </div>
                <span className="text-sm text-[#f15b43]">
                  {project.number}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-white/40">
          Concept projects for portfolio presentation.
        </p>
      </section>

      {/* STUDIO */}
      <section className="mx-5 my-16 bg-[#171411] px-7 py-16 md:mx-14 md:px-16 md:py-24">
        <p className="mb-7 text-xs tracking-[0.3em] text-[#f15b43]">
          03 / MY CREATIVE VENTURE
        </p>

        <h2 className="text-4xl font-black tracking-tight md:text-7xl">
          RK WEBSITE
          <br />
          BUILDER<span className="text-[#f15b43]">.</span>
        </h2>

        <p className="mt-8 max-w-lg leading-8 text-white/50">
          Creating digital identities and powerful websites for businesses
          ready to establish their online presence.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-32 md:px-14 md:py-40">
        <p className="mb-8 text-xs tracking-[0.3em] text-[#f15b43]">
          04 / START SOMETHING
        </p>

        <h2 className="text-6xl font-black leading-[1.05] tracking-tight md:text-9xl">
          LET'S MAKE
          <br />
          <span className="text-[#f15b43]">IT HAPPEN.</span>
        </h2>

        <a
          href="mailto:rohanbuildswebsite@gmail.com"
          className="mt-12 inline-block rounded-full bg-[#f15b43] px-9 py-6 font-semibold transition hover:scale-105"
        >
          Get in touch ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-5 border-t border-white/10 px-6 py-9 text-xs text-white/40 md:flex-row md:px-14">
        <span className="font-black tracking-widest text-white">ROHAN.</span>
        <span>Independent Creative Developer · India</span>
        <a href="#" className="hover:text-[#f15b43]">BACK TO TOP ↑</a>
        <span>© 2026</span>
      </footer>

    </main>
  );
}
