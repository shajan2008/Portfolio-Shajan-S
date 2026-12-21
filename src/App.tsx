const skills = [
  {
    group: "Languages",
    items: ["Japanese (N5)", "German (A1)"],
  },
  {
    group: "Tools & technologies",
    items: [
      "Python",
      "Java",
      "Spring Boot",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "HTML",
      "C/C++",
    ],
  },
];

type Project = {
  number: string;
  title: string;
  description: string;
  tools?: string[];
  link?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "On Duty Tracker",
    description:
      "On Duty Tracker, built for SRM Trichy to let students submit OD requests for faculty review and approval.",
    tools: [
      "React.js",
      "Tailwind CSS",
      "Spring Boot",
    ],
  },
  {
    number: "02",
    title: "Coming soon",
    description: "Project details will be added soon.",
  },
  {
    number: "03",
    title: "Coming soon",
    description: "Project details will be added soon.",
  },
];

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M7 17 17 7M8 7h9v9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8 sm:mb-10 lg:mb-12">
      <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">
        <span className="h-px w-7 bg-blue-500" />
        {eyebrow}
      </p>
      <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#080a0f] text-[#f6f7fb]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#080a0f]/80 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <a
            href="#home"
            className="text-base font-semibold tracking-[-0.02em] text-white transition-colors hover:text-blue-400"
          >
            Shajan S<span className="text-blue-500">.</span>
          </a>
          <div className="flex items-center gap-4 text-xs font-medium text-white/55 sm:gap-7 sm:text-sm">
            <a className="nav-link hidden sm:block" href="#about">
              About
            </a>
            <a className="nav-link hidden sm:block" href="#skills">
              Skills
            </a>
            <a className="nav-link" href="#projects">
              Projects
            </a>
            <a
              className="rounded-full border border-white/15 px-4 py-2 text-white transition-all hover:border-blue-500/60 hover:bg-blue-500/10 hover:text-blue-300"
              href="#contact"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="relative flex min-h-[85svh] scroll-mt-18 items-center overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-12"
        >
          <div
            aria-hidden="true"
            className="absolute -right-48 top-20 h-[34rem] w-[34rem] rounded-full bg-blue-600/10 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-400/5 blur-[100px]"
          />

          <div className="relative mx-auto w-full max-w-7xl">
            <p className="mb-7 flex items-center gap-3 text-sm font-medium text-blue-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-400 opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
              </span>
              Open to internship opportunities
            </p>
            <h1 className="max-w-5xl text-[clamp(3.25rem,11vw,8rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-white">
              Shajan S<span className="text-blue-500">.</span>
            </h1>
            <div className="mt-7 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-6 sm:mt-9 sm:gap-8 sm:pt-7 md:flex-row md:items-end">
              <p className="max-w-xl text-base leading-7 text-white/58 sm:text-lg sm:leading-8 lg:text-xl">
                A second-year college student building, learning, and looking
                for an opportunity to grow through a meaningful internship.
              </p>
              <a
                href="#projects"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_0_rgba(37,99,235,0)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_12px_32px_-10px_rgba(37,99,235,0.75)]"
              >
                View projects
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-18 border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="01 / About" title="A little about me" />
            <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-16">
              <div>
                <p className="text-lg leading-relaxed text-white/72 sm:text-xl lg:text-2xl">
                  I&apos;m currently in a phase of self-discovery. I love video
                  games and tech, and in my free time I enjoy watching anime,
                  touch typing and reading novels. I&apos;m working on projects
                  that require skills I&apos;m still building, and I&apos;m
                  learning as I go.
                </p>
                <div className="mt-6 border-l border-blue-500/60 pl-4 sm:mt-8 sm:pl-5">
                  <p className="text-xl leading-relaxed text-white/72 sm:text-2xl sm:leading-relaxed">
                    I&apos;m currently studying deep learning and machine
                    learning while building my company, NEYDRIX.
                  </p>
                </div>
              </div>
              <div className="group relative mx-auto aspect-[4/5] w-full max-w-[16rem] sm:max-w-xs md:max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#10131b]">
                <img
                  alt="Portrait of Shajan S"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  src="/assets/photo.jpg"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-18 border-t border-white/8 bg-[#0b0e14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="02 / Skills"
              title="Skills & tools"
            />
            <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
              {skills.map((skill) => (
                <div className="bg-[#0b0e14] p-5 sm:p-8" key={skill.group}>
                  <h3 className="mb-4 text-sm font-semibold text-white sm:mb-5">
                    {skill.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, index) => (
                      <span
                        className="rounded-full border border-dashed border-white/15 bg-white/[0.025] px-3.5 py-2 text-xs text-white/45 transition-colors hover:border-blue-500/40 hover:text-blue-300"
                        key={`${item}-${index}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-18 border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="03 / Projects"
              title="Selected work"
            />
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017] last:md:col-span-2 lg:last:col-span-1 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/35"
                  key={project.number}
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-white/8 bg-[#121722]">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(37,99,235,0.12)),radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.13),transparent_36%)] transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-5 flex items-center justify-center rounded-lg border border-dashed border-white/12">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/25">
                        Project image
                      </span>
                    </div>
                    <span className="absolute right-5 top-5 font-mono text-xs text-blue-400/70">
                      {project.number}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/48">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.tools ?? []).map((tool, index) => (
                        <span
                          className="rounded-md bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-white/40"
                          key={`${tool}-${index}`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    {project.link ? (
                      <a
                        aria-label={`View ${project.title}`}
                        className="group/link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                        href={project.link}
                        rel="noreferrer"
                        target="_blank"
                      >
                        View project
                        <ArrowUpRight />
                      </a>
                    ) : project.title === "Coming soon" ? null : (
                      <p className="mt-5 text-sm font-medium text-white/35">
                        Project link coming soon
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-18 border-t border-white/8 bg-blue-600 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
              04 / Contact
            </p>
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
              <div>
                <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                  Let&apos;s build something worth learning from.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
                  I&apos;m currently looking for internship opportunities.
                  Reach out to start a conversation.
                </p>
              </div>
              <a
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                href="mailto:shajan072008@gmail.com"
              >
                Email me
                <ArrowUpRight />
              </a>
            </div>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl bg-white/20 sm:mt-12 sm:grid-cols-3">
              {[
                ["Email", "shajan072008@gmail.com", "mailto:shajan072008@gmail.com"],
                ["GitHub", "github.com/shajan2008", "https://github.com/shajan2008"],
                ["LinkedIn", "linkedin.com/in/shajan-s-31424a3b4", "https://www.linkedin.com/in/shajan-s-31424a3b4"],
              ].map(([label, value, href]) => (
                <a
                  className="bg-blue-600 px-4 py-4 transition-colors sm:px-5 sm:py-5 hover:bg-blue-700"
                  href={href}
                  key={label}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  target={label === "Email" ? undefined : "_blank"}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    {label}
                  </p>
                  <p className="mt-2 break-all text-sm font-medium text-white">
                    {value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#080a0f] px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Shajan S</p>
          <a className="transition-colors hover:text-white/70" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
