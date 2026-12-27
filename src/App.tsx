import { useEffect, useState } from "react";

const pages = [
  { id: "about", label: "About", number: "01", summary: "The person behind the work" },
  { id: "skills", label: "Skills", number: "02", summary: "Tech stack & what I’m learning" },
  { id: "projects", label: "Projects", number: "03", summary: "The work, case by case" },
  { id: "contact", label: "Contact", number: "04", summary: "Open a line" },
] as const;

type Page = (typeof pages)[number];

function pageHref(page: Page["id"]) {
  return `?view=${page}`;
}

const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "C", "C++", "Java"],
  },
  {
    group: "Web Development",
    items: ["FastAPI", "HTML5", "CSS", "Tailwind CSS", "React", "TypeScript", "JavaScript"],
  },
  {
    group: "AI / Machine Learning",
    items: ["PyTorch", "NumPy", "pandas", "Seaborn", "Matplotlib", "Ollama"],
  },
  {
    group: "Cloud",
    items: ["Microsoft Azure"],
  },
  {
    group: "Spoken Languages",
    items: ["Japanese (N5)", "German (A1)"],
  },
  {
    group: "Currently Learning",
    items: ["Swift", "React Native"],
  },
];

const projectTools = ["React.js", "Tailwind CSS"];
const githubProfile = "https://github.com/shajan2008";
const githubProjects = [
  {
    number: "02",
    category: "Academic tools",
    title: "Student Record Manager",
    description: "A C++ record manager backed by a circular linked list and CSV storage, with both a terminal app and an HTML interface.",
    tools: ["C++", "HTML", "CSV"],
    url: `${githubProfile}/Student-record-manager`,
    artwork: "records",
  },
  {
    number: "03",
    category: "Productivity",
    title: "Kanban Pomodoro Timer",
    description: "A Kanban board for organizing tasks alongside a Pomodoro timer for focused work sessions.",
    tools: ["Vanilla JavaScript", "HTML", "CSS"],
    url: `${githubProfile}/Kanban-Pomodoro-`,
    artwork: "kanban",
  },
  {
    number: "04",
    category: "Freelance finance",
    title: "Freelancer Billing Dashboard",
    description: "An invoice tracker for freelancers billing clients in Germany, Austria, and Switzerland, with EUR/CHF conversion and local browser storage.",
    tools: ["Vanilla JavaScript", "HTML", "CSS"],
    url: `${githubProfile}/freelancer-billing-dashboard`,
    artwork: "billing",
  },
] as const;

const email = "shajan072008@gmail.com";

const fieldNotes = [
  {
    label: "Learning",
    title: "From web development to machine learning",
    text: "I’m building my skills through hands-on projects, including web apps that solve everyday problems. I’m also studying machine learning and deep learning and looking for an internship where I can learn from an engineering team.",
    tags: ["Web development", "Machine learning", "Deep learning"],
  },
  {
    label: "Building",
    title: "Campus software and NEYDRIX",
    text: "I built On Duty Tracker for SRM Trichy so students can submit on-duty requests and faculty can review them. Alongside my college work, I’m building NEYDRIX, my company.",
    tags: ["On Duty Tracker", "NEYDRIX"],
  },
  {
    label: "Offline",
    title: "What I do away from my projects",
    text: "I play video games, read novels, and practice touch typing. I also watch anime, especially Detective Conan.",
    tags: ["Detective Conan", "Video games", "Novels", "Touch typing"],
  },
];

const workflow = [
  { label: "Submit", text: "A student submits an on-duty request." },
  { label: "Review", text: "A faculty member reviews the submitted request." },
  { label: "Approve", text: "The faculty member can approve the request after reviewing it." },
];

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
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

function BowTie() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 24" fill="currentColor" className="size-7 shrink-0 text-signal">
      <path d="M12 9 4 5a1 1 0 0 0-1.4.9v12.2a1 1 0 0 0 1.4.9l8-4m8-6 8-4a1 1 0 0 1 1.4.9v12.2a1 1 0 0 1-1.4.9l-8-4" />
      <rect x="13" y="8" width="6" height="8" rx="1.5" />
    </svg>
  );
}

function Choice({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`min-h-11 cursor-pointer rounded-sm border px-4 text-sm font-semibold ${active ? "border-file bg-file text-ink" : "border-blue-200/30 bg-panel text-slate-200 hover:border-file hover:text-paper"}`}>
      {children}
    </button>
  );
}

function CaseArtwork() {
  return (
    <figure className="min-w-0 border border-blue-200/30 bg-panel p-2.5 shadow-[6px_6px_0_#050819] sm:p-3">
      <svg aria-hidden="true" viewBox="0 0 580 350" className="block w-full bg-[#172d83]">
        <defs>
          <pattern id="halftone" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#090e20" />
          </pattern>
          <linearGradient id="case-lens" x2="1" y2="1">
            <stop stopColor="#7daeff" stopOpacity=".86" />
            <stop offset="1" stopColor="#203789" stopOpacity=".6" />
          </linearGradient>
        </defs>
        <path d="M0 0h580v350H0z" fill="#203b9a" />
        <path d="M0 0h320L50 350H0zm580 0v110L337 350H228z" fill="#375ad4" />
        <path d="M0 0h580v350H0z" fill="url(#halftone)" opacity=".53" />
        <path d="M0 144 78 204 0 175M0 80l143 111L0 121M0 23l166 149L0 64M580 16 407 146 580 55m0 29-145 88 145-49m0 31-136 42 136-11" fill="#a1bcff" opacity=".38" />
        <circle cx="345" cy="139" r="108" fill="none" stroke="#9dbbff" strokeDasharray="4 7" opacity=".7" />
        <circle cx="345" cy="139" r="92" fill="none" stroke="#9dbbff" opacity=".35" />
        <path d="M0 311V226h27v-18h19v18h20v37h25v-56h36v-33h28v33h17v85h36v-58h46v33h30v-86h19v-24h11v24h19v53h27v-28h41v64h28v-89h47v31h24v-56h39v-16h14v16h22v-46h25v190H0z" fill="#111d4b" />
        <path d="M0 311 580 263v87H0z" fill="#090e20" />
        <path d="M0 311 580 263" stroke="#7597ff" strokeWidth="2" />
        <path d="M52 241v26m67-37v30m27-64v62m85-7v34m77-86v28m73 0v21m71-42v44m60-61v55m48-94v70" fill="none" stroke="#ffd475" strokeWidth="4" strokeDasharray="3 8" opacity=".68" />
        <g transform="rotate(-8 285 173)">
          <path d="m99 161 35 12m307 0 35-12M257 173c20-13 36-13 55 0" fill="none" stroke="#090e20" strokeLinecap="round" strokeWidth="17" />
          <path d="M124 151q60-21 125 0 13 4 12 21l-4 29q-4 30-39 33h-37q-43 0-51-32zm196 0q64-21 125 0l-6 51q-8 32-51 32h-37q-35-3-39-33l-4-29q-1-17 12-21z" fill="url(#case-lens)" stroke="#090e20" strokeWidth="10" strokeLinejoin="round" />
          <path d="m142 177 90-22 11 5-98 25zm4 19 93-24m86 21 104-26m-100 42 96-24" fill="#fff8e7" stroke="#edf4ff" strokeWidth="3" opacity=".8" />
          <path d="M153 145q42-11 82-1m98 1q50-15 91-2" fill="none" stroke="#fff8e7" strokeWidth="2" opacity=".8" />
        </g>
        <g transform="translate(328 235) rotate(-9)">
          <path d="M49 21 10 5Q2 2 2 12v47q0 8 8 5l39-18m19-25L107 5q8-3 8 7v47q0 8-8 5L68 46" fill="#f34759" stroke="#090e20" strokeWidth="5" strokeLinejoin="round" />
          <path d="m14 16 27 12m34 0 28-12" fill="none" stroke="#ffadb4" strokeWidth="2" />
          <rect x="48" y="20" width="21" height="28" rx="4" fill="#ff6671" stroke="#090e20" strokeWidth="5" />
        </g>
        <path d="M500 55h30m-15-15v30m-20 4h11m-5-6v12M78 278h26m-13-13v26" stroke="#fff2c9" strokeWidth="2" />
        <path d="M17 42V17h25m496 0h25v25M17 308v25h25m496 0h25v-25" fill="none" stroke="#fff2c9" strokeWidth="2" />
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pt-2.5 font-mono text-sm text-blue-100">
        <span className="font-semibold text-file">FIG. 01</span>
        <span>Beika after dark</span>
      </figcaption>
    </figure>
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
      <p className="mb-3 flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-file">
        <span className="h-0.5 w-7 shrink-0 bg-signal" />
        {eyebrow}
      </p>
      <h1 className="max-w-3xl font-display text-5xl leading-[0.95] font-bold uppercase text-paper sm:text-6xl lg:text-7xl">
        {title}
      </h1>
    </div>
  );
}

function Portrait() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#10131b] md:aspect-[4/5]">
      {failed ? (
        <span className="text-6xl font-semibold tracking-tight text-blue-300" role="img" aria-label="Shajan S initials">SS</span>
      ) : (
        <img
          alt="Portrait of Shajan S"
          className="h-full w-full object-cover object-[center_35%]"
          src="/assets/photo.jpg"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function AboutPage() {
  const [selected, setSelected] = useState(0);
  const note = fieldNotes[selected];

  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:items-start lg:gap-16">
          <div>
            <SectionHeading eyebrow="File 01 / About" title="Meet Shajan S." />
            <p className="max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
              I’m a second-year college student who builds web projects and studies machine learning. I like taking on projects that require skills I haven’t picked up yet.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              My first featured project here is On Duty Tracker, a tool for handling on-duty requests at SRM Trichy. I’m also building NEYDRIX and looking for an internship where I can contribute to real projects and get better at building software.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {pages.filter(({ id }) => id === "projects" || id === "contact").map(({ id, label }) => (
                <a href={pageHref(id)} key={id} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-300/40 px-4 text-sm font-semibold text-blue-200 hover:bg-blue-300/10">
                  {id === "projects" ? "See my work" : label}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[24rem] -rotate-2 border border-blue-300/25 bg-paper p-3 shadow-[6px_6px_0_#284797] sm:p-4">
            <Portrait />
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pb-1">
              <span className="text-sm font-extrabold text-ink">Shajan S</span>
              <span className="font-mono text-sm text-[#264375]">PROFILE NO. 01</span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-12">
          <section aria-labelledby="field-notes" className="border border-blue-300/25 border-l-4 border-l-file bg-panel p-5 sm:p-7">
            <h2 id="field-notes" className="font-display text-3xl font-bold uppercase text-paper">Field notes</h2>
            <div role="group" aria-label="Field note topics" className="mt-4 flex flex-wrap gap-2">
              {fieldNotes.map(({ label }, index) => (
                <Choice key={label} active={selected === index} onClick={() => setSelected(index)}>{label}</Choice>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true" className="mt-5">
              <h3 className="text-lg font-semibold text-slate-100">{note.title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-300">{note.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {note.tags.map((tag) => <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-sm text-blue-200">{tag}</li>)}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

function SkillsExplorer() {
  const [filter, setFilter] = useState("All");
  const visibleSkills = filter === "All" ? skills : skills.filter(({ group }) => group === filter);

  return (
    <>
      <div role="group" aria-label="Filter skills" className="mb-4 flex flex-wrap gap-2">
        {["All", ...skills.map(({ group }) => group)].map((group) => (
          <Choice key={group} active={filter === group} onClick={() => setFilter(group)}>{group}</Choice>
        ))}
      </div>
      <p role="status" className="mb-4 text-sm text-slate-300">{visibleSkills.reduce((total, { items }) => total + items.length, 0)} skills shown</p>
      <div className="grid gap-4 md:grid-cols-2">
        {visibleSkills.map(({ group, items }) => (
          <div className={`border border-blue-300/25 border-t-2 bg-panel p-5 sm:p-8 ${group === "Currently Learning" ? "border-t-signal" : "border-t-file"}`} key={group}>
            <h2 className="mb-4 font-display text-3xl font-bold uppercase text-paper sm:mb-5">{group}</h2>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-slate-200" key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

function ProjectWalkthrough() {
  const [step, setStep] = useState(0);

  return (
    <div className="mt-6 border-t border-white/15 pt-5">
      <h3 className="text-base font-semibold text-white">How a request works</h3>
      <div role="group" aria-label="Request workflow steps" className="mt-3 flex flex-wrap gap-2">
        {workflow.map(({ label }, index) => (
          <Choice key={label} active={step === index} onClick={() => setStep(index)}>{`${index + 1}. ${label}`}</Choice>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true" className="mt-3 text-sm leading-6 text-slate-200">{workflow[step].text}</p>
    </div>
  );
}

function CopyEmail() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Couldn’t copy. You can select the address below.");
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={copy} className="min-h-11 cursor-pointer rounded-lg border border-blue-200/60 px-4 text-sm font-semibold text-white hover:bg-blue-900">
        Copy email address
      </button>
      <p role="status" className="text-sm text-blue-100">{status}</p>
    </div>
  );
}

function ProjectArtwork() {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="flex min-w-0 flex-col justify-center gap-3 border-b border-blue-200/20 bg-[#182953] p-4 sm:p-6 md:border-r md:border-b-0">
      {failed ? (
        <div className="grid aspect-video place-items-center border border-blue-200/25 bg-panel p-4 text-center text-sm text-blue-100">
          Login screenshot unavailable.
        </div>
      ) : (
        <img
          alt="On Duty Tracker login page with Student, Mentor, and HOD sign-in tabs. The Student tab is selected."
          src="/assets/on-duty-tracker-login.webp"
          width={1600}
          height={909}
          className="block h-auto w-full rounded-sm border border-blue-200/25"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-sm text-blue-100">
        <span className="font-semibold text-file">FIG. 01</span>
        <span>Student portal · Login screen</span>
      </figcaption>
    </figure>
  );
}

type GithubProject = (typeof githubProjects)[number];

function ProjectSketch({ artwork }: { artwork: GithubProject["artwork"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 120" className="mx-auto h-28 w-full max-w-64">
      <path d="M21 31V15h16m166 0h16v16M21 89v16h16m166 0h16V89" fill="none" stroke="#7392d4" strokeWidth="1.5" />
      {artwork === "records" ? (
        <g fill="none" strokeWidth="2">
          <rect x="53" y="29" width="134" height="70" rx="3" fill="#101b38" stroke="#7392d4" />
          <path d="M53 47h134m-134 17h134M53 81h134m-94-34v52m52-52v52" stroke="#7392d4" />
          <path d="M64 38h33m-33 17h13m-13 18h17m-17 17h11m31-35h23m-23 18h19m-19 17h25m28-35h15m-15 18h11m-11 17h15" stroke="#ffd475" strokeLinecap="round" />
        </g>
      ) : artwork === "kanban" ? (
        <g fill="none" strokeWidth="2">
          <path d="M48 34h38v62H48zm45 0h38v62H93zm45 0h38v62h-38z" fill="#101b38" stroke="#7392d4" />
          <path d="M56 44h19m26 0h19m26 0h19" stroke="#a7c1ff" strokeLinecap="round" />
          <path d="M56 55h22v11H56zm0 18h22v11H56zm45-18h22v11h-22z" fill="#304b8c" stroke="#7392d4" />
          <circle cx="165" cy="72" r="26" fill="#101b38" stroke="#ffd475" />
          <path d="M165 56v16l9 6" stroke="#ffd475" strokeLinecap="round" />
        </g>
      ) : (
        <g fill="none" strokeWidth="2">
          <path d="M65 27h92l17 17v54H65z" fill="#101b38" stroke="#7392d4" />
          <path d="M157 27v17h17M78 43h44m-44 12h29m-29 15h29m-29 14h79" stroke="#7392d4" strokeLinecap="round" />
          <path d="M116 76V65h8v11zm14 0V57h8v19zm14 0V49h8v27z" fill="#ffd475" stroke="#ffd475" />
          <path d="M47 51h9m-9 9h9m127 10h10m-10 9h10" stroke="#a7c1ff" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

function GithubProjectCard({ project }: { project: GithubProject }) {
  return (
    <article className="flex min-w-0 flex-col border border-blue-200/25 border-t-2 border-t-file bg-panel">
      <div className="border-b border-blue-200/20 bg-[#182953] px-4 py-3">
        <ProjectSketch artwork={project.artwork} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-sm font-semibold text-file">Case {project.number} / {project.category}</p>
        <h3 className="mt-2 font-display text-3xl leading-none font-bold uppercase text-paper">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
        <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2 pb-4">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-slate-200">{tool}</li>
          ))}
        </ul>
        <div className="mt-auto">
          <a href={project.url} aria-label={`View ${project.title} on GitHub`} className="group inline-flex min-h-11 items-center gap-2 rounded-sm border border-file/50 px-3 text-sm font-semibold text-file hover:bg-file hover:text-ink">
            View on GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const view = new URLSearchParams(window.location.search).get("view");
  const page = pages.find(({ id }) => id === view);

  useEffect(() => {
    document.title = page ? `${page.label} | Shajan S` : "Shajan S | Portfolio";
  }, [page]);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <header className="border-b border-blue-200/20 bg-[#0c142b]">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 px-5 py-2 sm:px-8 lg:px-12"
        >
          <a
            href="?"
            aria-current={!page ? "page" : undefined}
            className="inline-flex min-h-11 items-center gap-2 font-display text-2xl font-bold uppercase tracking-wide text-paper hover:text-file"
          >
            <BowTie /> Shajan S
          </a>
          <div className="flex flex-wrap items-center gap-x-3 text-sm font-medium sm:gap-x-6">
            {pages.map((item) =>
              page?.id === item.id ? (
                <span key={item.id} aria-current="page" className="inline-flex min-h-11 items-center px-1 text-file underline underline-offset-8">
                  {item.label}
                </span>
              ) : (
                <a key={item.id} className="inline-flex min-h-11 items-center px-1 text-slate-300 hover:text-white hover:underline hover:underline-offset-8" href={pageHref(item.id)} target="_blank" rel="noopener noreferrer">
                  {item.label}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ),
            )}
          </div>
        </nav>
      </header>

      <main className="flex-1 bg-[radial-gradient(ellipse_at_90%_0%,#182854_0%,transparent_55%)]">
        {!page && (
        <section
          className="px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
              <div>
                <p className="mb-5 inline-flex items-center gap-2 border-l-4 border-signal bg-file px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-wide text-ink">The portfolio files</p>
                <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8] font-extrabold uppercase text-paper">
                  Shajan S<span className="text-signal">.</span>
                </h1>
                <p className="mt-6 max-w-md text-base leading-7 text-slate-200 sm:text-lg">
                  A second-year college student building web projects and exploring machine learning.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={pageHref("projects")} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 rounded-sm bg-file px-5 py-3 text-sm font-extrabold text-ink hover:bg-paper">
                    View projects<span className="sr-only"> (opens in a new tab)</span><ArrowUpRight />
                  </a>
                  <p className="flex items-center gap-2 text-sm text-blue-100"><span aria-hidden="true" className="size-2 bg-signal" /> Open to internships</p>
                </div>
              </div>
              <CaseArtwork />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/30 pb-3 sm:mt-14">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-paper">File index</h2>
              <p className="text-sm text-blue-100">Pages open in a new tab.</p>
            </div>
            <nav aria-label="Explore the portfolio" className="mt-4 grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
              {pages.map((item) => (
                <a key={item.id} href={pageHref(item.id)} target="_blank" rel="noopener noreferrer" className="group border border-blue-200/25 border-t-2 border-t-[#597bd2] bg-panel p-4 hover:border-file hover:bg-[#202f57] sm:p-5">
                  <span className="flex items-center justify-between gap-2 text-file">
                    <span className="font-mono text-sm">FILE {item.number}</span>
                    <ArrowUpRight />
                  </span>
                  <span className="mt-2 block font-display text-3xl font-bold uppercase text-paper">{item.label}</span>
                  <span className="mt-1 block text-sm text-slate-300">{item.summary}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
        )}

        {page?.id === "about" && <AboutPage />}

        {page?.id === "skills" && (
        <section
          className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="File 02 / Skills"
              title="Skills & tools"
            />
            <SkillsExplorer />
          </div>
        </section>
        )}

        {page?.id === "projects" && (
        <section
          className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="File 03 / Projects"
              title="Selected work"
            />
            <article className="grid overflow-hidden border border-blue-200/25 border-t-2 border-t-file bg-panel md:grid-cols-2">
              <ProjectArtwork />
              <div className="self-center p-6 sm:p-9 lg:p-12">
                <p className="font-mono text-sm font-semibold text-file">Case 01 / Campus workflow</p>
                <h2 className="mt-3 font-display text-4xl font-bold uppercase text-paper">On Duty Tracker</h2>
                <p className="mt-3 text-base leading-7 text-slate-300">
                  Built for SRM Trichy so students can submit on-duty requests for faculty to review and approve.
                </p>
                <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
                  {projectTools.map((tool) => (
                    <li className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-slate-200" key={tool}>{tool}</li>
                  ))}
                </ul>
                <ProjectWalkthrough />
              </div>
            </article>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-blue-200/25 pb-2">
              <h2 className="font-display text-3xl font-bold uppercase text-paper">More from GitHub</h2>
              <a href={`${githubProfile}?tab=repositories`} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-file hover:text-paper hover:underline">
                All repositories <ArrowUpRight />
              </a>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {githubProjects.map((project) => <GithubProjectCard key={project.url} project={project} />)}
            </div>
          </div>
        </section>
        )}

        {page?.id === "contact" && (
        <section
          className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="File 04 / Contact" title="Let’s get in touch." />
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
              <div>
                <p className="max-w-xl text-base leading-7 text-blue-100">
                  I&apos;m currently looking for internship opportunities.
                  Reach out to start a conversation.
                </p>
              </div>
              <a
                className="group inline-flex w-fit items-center gap-3 rounded-sm bg-file px-6 py-3.5 text-sm font-extrabold text-ink hover:bg-paper"
                href={`mailto:${email}`}
              >
                Email me
                <ArrowUpRight />
              </a>
            </div>
            <CopyEmail />
            <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3">
              {[
                ["Email", email, `mailto:${email}`],
                ["GitHub", "github.com/shajan2008", githubProfile],
                ["LinkedIn", "linkedin.com/in/shajan-s-31424a3b4", "https://www.linkedin.com/in/shajan-s-31424a3b4"],
              ].map(([label, value, href]) => (
                <a
                  className="group min-w-0 border border-blue-300/30 bg-panel px-4 py-4 hover:border-file hover:bg-[#202f57] sm:px-5 sm:py-5"
                  href={href}
                  key={label}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  target={label === "Email" ? undefined : "_blank"}
                >
                  <p className="flex items-center justify-between gap-2 text-sm font-semibold text-blue-100">
                    <span>{label}{label !== "Email" && <span className="sr-only"> (opens in a new tab)</span>}</span>
                    <ArrowUpRight />
                  </p>
                  <p className="mt-2 text-sm font-medium text-white [overflow-wrap:anywhere]">
                    {value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="border-t border-blue-200/20 bg-[#0c142b] px-5 py-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex min-h-11 max-w-7xl flex-wrap items-center justify-between gap-x-4 text-sm text-slate-300">
          <p>© {new Date().getFullYear()} Shajan S</p>
          {page && <a className="inline-flex min-h-11 items-center hover:text-white hover:underline" href="?">← Portfolio home</a>}
        </div>
      </footer>
    </div>
  );
}
