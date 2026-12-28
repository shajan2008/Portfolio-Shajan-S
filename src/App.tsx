import { useEffect, useId, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaJava, FaLanguage } from "react-icons/fa";
import { SiC, SiCplusplus, SiCss, SiFastapi, SiHtml5, SiJavascript, SiNumpy, SiOllama, SiPandas, SiPython, SiPytorch, SiReact, SiSwift, SiTailwindcss, SiTypescript } from "react-icons/si";
import { TbChartDots3, TbChartLine } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { projectCatalog, type GithubProject } from "./projectCatalog";
import { languages, projectTranslations, translations, type Copy, type Language } from "./locale";

const pages = [
  { id: "about", number: "01" },
  { id: "skills", number: "02" },
  { id: "projects", number: "03" },
  { id: "contact", number: "04" },
] as const;

type Page = (typeof pages)[number];

function pageHref(page: Page["id"] | undefined, language: Language) {
  const query = new URLSearchParams();
  if (page) query.set("view", page);
  if (language !== "en") query.set("lang", language);
  return `?${query}`;
}

function getLanguage(value: string | null): Language {
  return languages.find(({ id }) => id === value)?.id ?? "en";
}

function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setDark(next === "dark");
    try {
      window.localStorage.setItem("shajan-portfolio-theme", next);
    } catch {
      // The toggle still works for the current page when storage is unavailable.
    }
  }

  return (
    <button type="button" aria-label={label} title={label} aria-pressed={dark} onClick={toggleTheme} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-rule bg-sheet text-detective hover:border-detective hover:bg-note aria-pressed:bg-note">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></> : <path d="M20.7 15.2A8.5 8.5 0 0 1 8.8 3.3a8.8 8.8 0 1 0 11.9 11.9Z" />}
      </svg>
    </button>
  );
}

function LanguagePicker({
  language,
  label,
  onChange,
}: {
  language: Language;
  label: string;
  onChange: (language: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function closeAndFocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      ref={pickerRef}
      className="relative shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          closeAndFocus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-rule bg-sheet px-2 text-sm font-semibold text-ink hover:border-detective aria-expanded:border-detective aria-expanded:bg-note sm:gap-2 sm:px-3"
      >
        <span className="sr-only">{label}: </span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="hidden size-4 shrink-0 text-detective min-[400px]:block">
          <circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" />
        </svg>
        <span lang={language}>{languages.find(({ id }) => id === language)?.label}</span>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={`size-4 text-detective ${open ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div id={panelId} hidden={!open} role="group" aria-label={label} className="absolute top-full right-0 z-30 mt-2 w-44 rounded-md border border-rule bg-sheet p-1.5 shadow-paper-offset">
        {languages.map(({ id, label: name }) => (
          <button
            key={id}
            type="button"
            lang={id}
            aria-pressed={id === language}
            onClick={() => {
              onChange(id);
              closeAndFocus();
            }}
            className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-3 text-left text-sm font-semibold text-ink hover:bg-paper aria-pressed:bg-note aria-pressed:text-detective"
          >
            {name}
            {id === language && <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4 shrink-0 text-signal"><path d="m3 8 3 3 7-7" /></svg>}
          </button>
        ))}
      </div>
    </div>
  );
}

const skills = [
  {
    group: "programming",
    items: ["Python", "C", "C++", "Java"],
  },
  {
    group: "web",
    items: ["FastAPI", "HTML5", "CSS", "Tailwind CSS", "React", "TypeScript", "JavaScript"],
  },
  {
    group: "ai",
    items: ["PyTorch", "NumPy", "Pandas", "Seaborn", "Matplotlib", "Ollama"],
  },
  {
    group: "cloud",
    items: ["Microsoft Azure"],
  },
  {
    group: "spoken",
    items: [],
  },
  {
    group: "learning",
    items: ["Swift", "React Native"],
  },
] as const;

const skillIcons: Partial<Record<string, IconType>> = {
  Python: SiPython,
  C: SiC,
  "C++": SiCplusplus,
  Java: FaJava,
  FastAPI: SiFastapi,
  HTML5: SiHtml5,
  CSS: SiCss,
  "Tailwind CSS": SiTailwindcss,
  React: SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  PyTorch: SiPytorch,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  Seaborn: TbChartDots3,
  Matplotlib: TbChartLine,
  Ollama: SiOllama,
  "Microsoft Azure": VscAzure,
  Swift: SiSwift,
  "React Native": SiReact,
};

const githubProfile = "https://github.com/shajan2008";

const email = "shajan072008@gmail.com";
const primaryLink = "group inline-flex min-h-11 w-fit items-center gap-2.5 rounded-md bg-action px-5 py-3 text-sm font-bold text-action-ink hover:bg-action-hover";
const textLink = "group inline-flex min-h-11 w-fit items-center gap-2.5 text-sm font-bold text-detective underline decoration-rule underline-offset-4 hover:text-signal hover:decoration-signal";
const chip = "rounded-md border border-rule bg-paper px-3 py-1.5 text-sm text-muted";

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
    <button type="button" aria-pressed={active} onClick={onClick} className={`min-h-11 min-w-11 max-w-full cursor-pointer rounded-md border px-3 py-2 text-sm font-semibold [overflow-wrap:anywhere] sm:px-4 ${active ? "border-action bg-action text-action-ink" : "border-rule bg-sheet text-ink hover:border-detective hover:text-detective"}`}>
      {children}
    </button>
  );
}

function GlassesSketch() {
  return (
    <svg aria-hidden="true" viewBox="0 0 94 43" className="h-8 w-[4.4rem] shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
      <path d="m9 23-5-8m80 8 6-8M41 25q6-7 13-.5M10 19q15-7 30-1l1 10q-2 11-16 11T10 27zm45-1q14-6 29 0l-1 10q-2 11-16 11T54 27zM17 24l12-4m33 5 13-5" />
      <path className="stroke-signal" d="m79 4 2 6m-8-4 3 4m11-2-2 3" />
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
      <p className="mb-3 flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-signal">
        <span className="h-0.5 w-7 shrink-0 bg-signal" />
        {eyebrow}
      </p>
      <h1 className="max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight [overflow-wrap:anywhere] text-ink min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
        {title}
      </h1>
    </div>
  );
}

function Portrait({ copy }: { copy: Copy["about"] }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex aspect-[6/7] w-full items-center justify-center overflow-hidden bg-note">
      {failed ? (
        <span className="font-display text-6xl font-semibold tracking-tight text-detective" role="img" aria-label={copy.initials}>SS</span>
      ) : (
        <img
          alt={copy.portrait}
          className="absolute inset-0 h-full w-full object-cover object-[center_56%]"
          src="/assets/photo.jpg"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function PortraitCard({ copy, home = false }: { copy: Copy; home?: boolean }) {
  return (
    <figure className="relative mx-auto w-[calc(100%_-_1.5rem)] max-w-[19.5rem] rotate-2 border border-rule bg-sheet p-2.5 pb-0 shadow-paper-photo sm:p-3 sm:pb-0">
      <span aria-hidden="true" className="absolute top-0 left-1/2 z-10 h-6 w-23 -translate-x-1/2 -translate-y-1/2 -rotate-7 bg-tape/85" />
      <Portrait copy={copy.about} />
      <figcaption className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 px-1 py-2.5">
        <span className="font-display text-base font-semibold text-ink">Shajan S</span>
        <span className="font-mono text-sm text-muted">{home ? copy.fandom : copy.about.profile}</span>
      </figcaption>
      {home && (
        <span aria-hidden="true" className="absolute right-[-0.75rem] bottom-16 hidden -rotate-9 border border-rule bg-sheet px-3 py-2 text-detective shadow-paper-detail min-[360px]:block sm:right-[-1.75rem]">
          <GlassesSketch />
        </span>
      )}
    </figure>
  );
}

function ResumeDownload({ language, label }: { language: Language; label: string }) {
  const filename = `shajan-s-resume-${language}.pdf`;
  return (
    <a href={`/assets/${filename}`} download={filename} className="inline-flex min-h-11 max-w-full items-center justify-center gap-2.5 rounded-md border border-rule bg-sheet px-4 py-2 text-center text-sm font-bold text-detective hover:border-detective hover:bg-note">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
        <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
      </svg>
      <span>{label} <span className="rounded-sm border border-rule px-1.5 py-0.5 font-mono text-xs font-semibold text-muted">PDF</span></span>
    </a>
  );
}

function ProfileAside({ copy, language, home = false }: { copy: Copy; language: Language; home?: boolean }) {
  return (
    <div className="min-w-0">
      <PortraitCard copy={copy} home={home} />
      <div className="mt-6 flex justify-center">
        <ResumeDownload language={language} label={copy.downloadResume} />
      </div>
    </div>
  );
}

function AboutPage({ copy, language }: { copy: Copy; language: Language }) {
  const [selected, setSelected] = useState(0);
  const fieldNotes = copy.about.entries;
  const note = fieldNotes[selected];

  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:items-start lg:gap-16">
          <div>
            <SectionHeading eyebrow={`${copy.file} 01 / ${copy.pages.about.label}`} title={copy.pages.about.title} />
            <p className="max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
              {copy.about.intro}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              {copy.about.work}
            </p>
            <a href={pageHref("projects", language)} target="_blank" rel="noopener noreferrer" className={`${primaryLink} mt-6`}>
              {copy.about.seeWork}<span className="sr-only">{copy.opensTab}</span><ArrowUpRight />
            </a>
          </div>
          <ProfileAside copy={copy} language={language} />
        </div>
        <div className="mt-12">
          <section aria-labelledby="field-notes" className="max-w-3xl border border-rule border-l-4 border-l-signal bg-sheet p-5 sm:p-7">
            <h2 id="field-notes" className="font-display text-3xl font-semibold text-ink">{copy.about.notes}</h2>
            <div role="group" aria-label={copy.about.topics} className="mt-4 flex flex-wrap gap-2">
              {fieldNotes.map(({ label }, index) => (
                <Choice key={index} active={selected === index} onClick={() => setSelected(index)}>{label}</Choice>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true" className="mt-5">
              <h3 className="text-lg font-semibold text-ink">{note.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{note.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {note.tags.map((tag) => <li key={tag} className={chip}>{tag}</li>)}
              </ul>
            </div>
          </section>
        </div>
        <section aria-labelledby="about-contact" className="mt-10 flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule pt-5">
          <h2 id="about-contact" className="font-display text-2xl font-semibold text-ink">{copy.pages.contact.title}</h2>
          <a href={pageHref("contact", language)} target="_blank" rel="noopener noreferrer" className={textLink}>
            {copy.pages.contact.label}<span className="sr-only">{copy.opensTab}</span><ArrowUpRight />
          </a>
        </section>
      </div>
    </section>
  );
}

function SkillsExplorer({ copy }: { copy: Copy["skills"] }) {
  const [filter, setFilter] = useState<"all" | (typeof skills)[number]["group"]>("all");
  const visibleSkills = skills.filter(({ group }) => filter === "all" || group === filter)
    .map(({ group, items }) => ({ group, items: group === "spoken" ? copy.spoken : items }));

  return (
    <>
      <div role="group" aria-label={copy.filter} className="mb-4 flex flex-wrap gap-2">
        <Choice active={filter === "all"} onClick={() => setFilter("all")}>{copy.all}</Choice>
        {skills.map(({ group }) => (
          <Choice key={group} active={filter === group} onClick={() => setFilter(group)}>{copy.groups[group]}</Choice>
        ))}
      </div>
      <p role="status" className="mb-4 text-sm text-muted">{copy.count(visibleSkills.reduce((total, { items }) => total + items.length, 0))}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {visibleSkills.map(({ group, items }) => (
          <div className={`min-w-0 border border-rule bg-sheet p-5 sm:p-7 ${group === "learning" ? "border-t-2 border-t-signal" : ""}`} key={group}>
            <h2 className="mb-4 font-display text-3xl font-semibold [overflow-wrap:anywhere] text-ink sm:mb-5">{copy.groups[group]}</h2>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => {
                const Icon = group === "spoken" ? FaLanguage : skillIcons[item];
                return (
                  <li className={`${chip} inline-flex max-w-full items-center gap-2`} key={item}>
                    {Icon && <Icon aria-hidden="true" focusable="false" className="size-4 shrink-0 text-detective" />}
                    <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

function ProjectWalkthrough({ copy }: { copy: Copy["projects"] }) {
  const [step, setStep] = useState(0);
  const { workflow } = copy;

  return (
    <div className="mt-6 border-t border-rule pt-5">
      <h3 className="text-base font-semibold text-ink">{copy.how}</h3>
      <div role="group" aria-label={copy.steps} className="mt-3 flex flex-wrap gap-2">
        {workflow.map(({ label }, index) => (
          <Choice key={index} active={step === index} onClick={() => setStep(index)}>{`${index + 1}. ${label}`}</Choice>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true" className="mt-3 text-sm leading-6 text-muted">{workflow[step].text}</p>
    </div>
  );
}

function CopyEmail({ copy }: { copy: Copy["contact"] }) {
  const [status, setStatus] = useState<"copied" | "copyError" | null>(null);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("copyError");
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={copyAddress} className="min-h-11 cursor-pointer rounded-md border border-rule bg-sheet px-4 text-sm font-semibold text-detective hover:border-detective">
        {copy.copy}
      </button>
      <p role="status" className="text-sm text-muted">{status && copy[status]}</p>
    </div>
  );
}

function ProjectArtwork({ copy }: { copy: Copy }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="flex min-w-0 flex-col justify-center gap-3 bg-note p-4 sm:p-6">
      {failed ? (
        <div className="grid aspect-video place-items-center border border-rule bg-sheet p-4 text-center text-sm text-muted">
          {copy.projects.unavailable}
        </div>
      ) : (
        <img
          alt={copy.projects.screenshotAlt}
          src="/assets/on-duty-tracker-login.webp"
          width={1600}
          height={909}
          className="block h-auto w-full rounded-sm border border-rule shadow-paper-detail"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-sm text-muted">
        <span className="font-semibold uppercase text-signal">{copy.figure}</span>
        <span>{copy.projects.screenshot}</span>
      </figcaption>
    </figure>
  );
}

function GithubCaseEntry({ project, copy }: { project: GithubProject; copy: Copy }) {
  return (
    <article className="grid items-start gap-x-5 gap-y-2 border-b border-rule px-4 py-5 sm:grid-cols-[5.75rem_minmax(0,1fr)_auto] sm:px-6 sm:py-6">
      <p className="w-fit -rotate-3 rounded-sm border border-signal/35 px-2 py-1 font-mono text-sm font-semibold text-signal">
        {copy.case} {project.number}
      </p>
      <div className="min-w-0">
        <p className="text-sm font-bold text-detective">{project.category}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight font-semibold [overflow-wrap:anywhere] text-ink sm:text-3xl">{project.title}</h3>
        <p className="mt-2 max-w-[38rem] text-base leading-7 text-muted">{project.description}</p>
        <ul aria-label={copy.projects.stack} className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
          {project.tools.map((tool) => <li key={tool} className={`${chip} bg-transparent py-1`}>{tool}</li>)}
        </ul>
      </div>
      <a href={project.url} aria-label={copy.projects.githubLabel(project.title)} className={textLink}>
        {copy.projects.github} <ArrowUpRight />
      </a>
    </article>
  );
}

export default function App() {
  const view = new URLSearchParams(window.location.search).get("view");
  const page = pages.find(({ id }) => id === view);
  const [language, setLanguage] = useState(() => getLanguage(new URLSearchParams(window.location.search).get("lang")));
  const copy = translations[language];
  function localizeProject<T extends { title: string; category: string; description: string }>(project: T): T {
    if (language === "en") return project;
    const translated = Object.prototype.hasOwnProperty.call(projectTranslations[language], project.title)
      ? projectTranslations[language][project.title]
      : undefined;
    return translated ? { ...project, ...translated } : project;
  }
  const featured = localizeProject(projectCatalog.featured);
  const repositories = projectCatalog.repositories.map(localizeProject);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = page ? `${copy.pages[page.id].label} | Shajan S` : `Shajan S | ${copy.portfolio}`;
  }, [copy, language, page]);

  function changeLanguage(next: Language) {
    const url = new URL(window.location.href);
    if (next === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
    setLanguage(next);
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="border-b border-rule bg-sheet">
        <nav
          aria-label={copy.navigation}
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-3 sm:gap-x-4 sm:px-8 lg:px-10"
        >
          <a
            href={pageHref(undefined, language)}
            aria-current={!page ? "page" : undefined}
            className="inline-flex min-h-11 items-center gap-1.5 font-display text-xl font-semibold tracking-tight whitespace-nowrap text-ink hover:text-signal min-[360px]:gap-2 min-[360px]:text-2xl"
          >
            <BowTie /> Shajan S
          </a>
          <div className="order-last flex w-full flex-wrap items-center justify-between gap-x-1 text-sm font-semibold sm:justify-start sm:gap-x-4 md:order-0 md:w-auto md:gap-x-6">
            {pages.map((item) =>
              page?.id === item.id ? (
                <span key={item.id} aria-current="page" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-signal underline underline-offset-8">
                  {copy.pages[item.id].label}
                </span>
              ) : (
                <a key={item.id} className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-muted hover:text-signal hover:underline hover:underline-offset-8" href={pageHref(item.id, language)} target="_blank" rel="noopener noreferrer">
                  {copy.pages[item.id].label}<span className="sr-only">{copy.opensTab}</span>
                </a>
              ),
            )}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle label={copy.darkMode} />
            <LanguagePicker language={language} label={copy.language} onChange={changeLanguage} />
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {!page && (
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <section aria-labelledby="home-title" className="grid items-center gap-8 py-10 sm:gap-10 sm:py-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:py-16 lg:gap-16 lg:py-20">
              <div className="min-w-0">
                <p className="mb-5 inline-flex items-center gap-2 font-mono text-sm font-medium leading-6 text-detective">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-signal" /> {copy.internships}
                </p>
                <h1 id="home-title" className="font-display leading-none font-semibold tracking-tight">
                  <span className="mb-2 block text-3xl font-medium tracking-normal text-detective italic sm:text-4xl">{copy.hello}</span>
                  <span className="text-[clamp(3rem,14vw,3.65rem)] sm:text-[clamp(3.65rem,8.2vw,7.4rem)]">Shajan S<span aria-hidden="true" className="text-signal">.</span></span>
                </h1>
                <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">{copy.introduction}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a href={pageHref("projects", language)} target="_blank" rel="noopener noreferrer" className={primaryLink}>
                    {copy.viewProjects}<span className="sr-only">{copy.opensTab}</span><ArrowUpRight />
                  </a>
                  <a href={pageHref("about", language)} target="_blank" rel="noopener noreferrer" className={textLink}>
                    {copy.pages.about.label}<span className="sr-only">{copy.opensTab}</span><ArrowUpRight />
                  </a>
                </div>
                <p className="mt-7 flex items-center gap-3 font-display text-lg leading-relaxed text-signal italic">
                  <span aria-hidden="true" className="h-px w-6 shrink-0 bg-signal" /> {copy.motto}
                </p>
              </div>
              <ProfileAside copy={copy} language={language} home />
            </section>
            <section aria-labelledby="home-work" className="border-t border-rule pb-12 pt-7 sm:pb-16 sm:pt-9">
              <h2 id="home-work" className="mb-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{copy.pages.projects.title}</h2>
              <article className="grid items-stretch overflow-hidden border border-rule bg-sheet md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="self-center p-5 sm:p-8 lg:p-9">
                  <p className="font-mono text-sm font-semibold text-signal">{copy.case} {featured.number} / {featured.category}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{featured.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-7 text-muted">{featured.description}</p>
                  <a href={pageHref("projects", language)} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-2`}>
                    {copy.readCase}<span className="sr-only">{copy.opensTab}</span><ArrowUpRight />
                  </a>
                </div>
                <ProjectArtwork copy={copy} />
              </article>
            </section>
          </div>
        )}

        {page?.id === "about" && <AboutPage copy={copy} language={language} />}

        {page?.id === "skills" && (
        <section
          className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow={`${copy.file} ${page.number} / ${copy.pages.skills.label}`}
              title={copy.pages.skills.title}
            />
            <SkillsExplorer copy={copy.skills} />
          </div>
        </section>
        )}

        {page?.id === "projects" && (
        <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 grid items-center gap-6 sm:mb-12 md:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
              <div className="min-w-0">
                <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-signal">{copy.projects.notebook} / {copy.file} {page.number}</p>
                <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight [overflow-wrap:anywhere] text-ink min-[400px]:text-5xl sm:text-6xl lg:text-7xl">{copy.pages.projects.title}</h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{copy.projects.intro}</p>
              </div>
              <aside className="w-fit max-w-full rotate-2 border border-rule bg-note px-5 py-3 shadow-paper-offset md:justify-self-end">
                <div className="flex items-center gap-3 text-detective">
                  <GlassesSketch />
                  <p className="font-mono text-sm font-semibold text-signal">{copy.fandom}</p>
                </div>
                <p className="mt-1.5 font-display text-base text-ink italic">{copy.motto}</p>
              </aside>
            </div>
            <article className="grid overflow-hidden border border-rule bg-sheet md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              <ProjectArtwork copy={copy} />
              <div className="min-w-0 self-center p-6 sm:p-9 lg:p-12">
                <p className="inline-block border-b border-signal/35 pb-1 font-mono text-sm font-semibold text-signal">{copy.projects.featured} · {copy.case} {featured.number}</p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">{featured.title}</h2>
                <p className="mt-3 text-base leading-7 text-muted"><strong className="text-ink">{copy.projects.context}:</strong> {copy.projects.contextNote}</p>
                <ul aria-label={copy.projects.stack} className="mt-4 flex flex-wrap gap-2">
                  {featured.tools.map((tool) => (
                    <li className={chip} key={tool}>{tool}</li>
                  ))}
                </ul>
                <ProjectWalkthrough copy={copy.projects} />
              </div>
            </article>
            <section aria-labelledby="github-cases" className="mt-12 sm:mt-16">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <div>
                  <h2 id="github-cases" className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{copy.projects.more}</h2>
                  <p className="mt-2 font-mono text-sm text-muted">{copy.projects.caseCount(repositories.length)}</p>
                </div>
                <a href={`${githubProfile}?tab=repositories`} className={textLink}>
                  {copy.projects.all} <ArrowUpRight />
                </a>
              </div>
              <ul role="list" className="border-x border-t border-rule bg-sheet">
                {repositories.map((project) => (
                  <li key={project.url}><GithubCaseEntry project={project} copy={copy} /></li>
                ))}
              </ul>
            </section>
          </div>
        </section>
        )}

        {page?.id === "contact" && (
        <section
          className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow={`${copy.file} ${page.number} / ${copy.pages.contact.label}`} title={copy.pages.contact.title} />
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
              <div>
                <p className="max-w-xl text-lg leading-7 text-muted">
                  {copy.contact.intro}
                </p>
              </div>
              <a
                className={primaryLink}
                href={`mailto:${email}`}
              >
                {copy.contact.emailMe}
                <ArrowUpRight />
              </a>
            </div>
            <CopyEmail copy={copy.contact} />
            <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3">
              {[
                ["Email", email, `mailto:${email}`],
                ["GitHub", "github.com/shajan2008", githubProfile],
                ["LinkedIn", "linkedin.com/in/shajan-s-31424a3b4", "https://www.linkedin.com/in/shajan-s-31424a3b4"],
              ].map(([label, value, href]) => (
                <a
                  className="group min-w-0 border border-rule bg-sheet p-4 hover:border-detective hover:bg-note sm:p-5"
                  href={href}
                  key={label}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  target={label === "Email" ? undefined : "_blank"}
                >
                  <p className="flex items-center justify-between gap-2 text-sm font-semibold text-detective">
                    <span>{label === "Email" ? copy.contact.email : label}{label !== "Email" && <span className="sr-only">{copy.opensTab}</span>}</span>
                    <ArrowUpRight />
                  </p>
                  <p className="mt-2 text-sm font-medium text-muted [overflow-wrap:anywhere]">
                    {value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="border-t border-rule bg-sheet px-5 py-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex min-h-11 max-w-6xl flex-wrap items-center justify-between gap-x-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} Shajan S</p>
          {page && <a className={textLink} href={pageHref(undefined, language)}>← {copy.home}</a>}
        </div>
      </footer>
    </div>
  );
}
