import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import {
  ArrowUpRightIcon,
  FileIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { ProjectGallery } from "@/components/project-gallery";
import { Reveal } from "@/components/reveal";
import {
  CONTACT,
  EXPERIENCE,
  EXPERIENCE_PROJECTS,
  FEATURED_PROJECT,
  HANDS_ON_EXPERIENCE,
  PROFILE,
  SKILLS,
  SKILLS_INTRO,
  type Metric,
} from "@/data/portfolio";
import { TechIcon } from "@/components/tech-icon";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { href: CONTACT.github, name: "GitHub", Icon: GithubIcon },
  { href: CONTACT.linkedin, name: "LinkedIn", Icon: LinkedinIcon },
  { href: `mailto:${CONTACT.email}`, name: "Email", Icon: MailIcon },
].filter((s) => s.href);

const CONTAINER = "mx-auto max-w-[1120px] px-8";

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

// Biến "**chữ**" thành chữ đậm màu nhấn.
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-accent">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-10">
      <span className="label">{label}</span>
      <h2 className="mt-4 text-[26px] font-bold tracking-tight md:text-[30px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-[640px] text-[13.5px] leading-[1.7] text-ink-subtle">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="pill">
          {t}
        </span>
      ))}
    </div>
  );
}

function Highlights({
  items,
  columns = false,
}: {
  items: string[];
  columns?: boolean;
}) {
  return (
    <ul
      className={`grid gap-2 text-[13.5px] leading-[1.7] text-ink-muted ${
        columns ? "md:grid-cols-2 md:gap-x-10 md:gap-y-3" : ""
      }`}
    >
      {items.map((h) => (
        <li key={h} className="flex gap-2.5">
          <span className="text-accent" aria-hidden="true">
            ▹
          </span>
          <span><RichText text={h} /></span>
        </li>
      ))}
    </ul>
  );
}

function Metrics({ items, className = "flex flex-wrap" }: { items: Metric[]; className?: string }) {
  return (
    <div className={`${className} gap-3`}>
      {items.map((m) => (
        <div key={m.label} className="metric">
          <div className="metric-value">{m.value}</div>
          <div className="text-[11px] tracking-[0.08em] text-ink-subtle uppercase">
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function GithubLink({ href, label = "GitHub" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-link inline-flex w-fit items-center gap-1.5 text-[12px] tracking-[0.1em] uppercase"
    >
      <GithubIcon width={15} height={15} />
      {label}
      <ArrowUpRightIcon width={13} height={13} />
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="flex gap-5">
      {SOCIALS.map(({ href, name, Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className="icon-link"
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
        >
          <Icon width={20} height={20} />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const codeLines: [string, string][] = [
    ["fullName", PROFILE.name],
    ["role", PROFILE.role],
    ...Object.entries(PROFILE.code),
  ];

  return (
    <div className="min-w-0 overflow-x-clip">
      <Navbar items={NAV} name={PROFILE.name} initials={PROFILE.initials} />

      <main>
        {/* HERO */}
        <section id="home" className="relative">
          <div className="orb top-[-120px] left-[-160px] h-[420px] w-[420px] opacity-60" />
          <div
            className={`${CONTAINER} relative flex min-h-[calc(100svh-70px)] flex-wrap items-center gap-14 py-20`}
          >
            <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-6">
              <Reveal>
                <span className="label">{PROFILE.role}</span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="m-0 text-[clamp(32px,4.4vw,50px)] leading-[1.2] font-extrabold tracking-tight md:whitespace-pre-line">
                  {PROFILE.headline.map((seg, i) => (
                    <span
                      key={i}
                      className={seg.gradient ? "gradient-text" : seg.highlight ? "glow-text" : undefined}
                    >
                      {seg.text}
                    </span>
                  ))}
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="max-w-[560px] text-[15px] leading-[1.8] text-ink-muted">
                  <RichText text={PROFILE.intro} />
                </p>
              </Reveal>
              <Reveal delay={300} className="mt-2 flex flex-wrap gap-3.5">
                <a href="#projects" className="btn-primary">
                  View projects
                </a>
                <a
                  href={PROFILE.cvUrl}
                  className="btn-ghost"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileIcon width={16} height={16} />
                  Download CV
                </a>
              </Reveal>
              <Reveal delay={400} className="mt-3">
                <SocialLinks />
              </Reveal>
            </div>

            <Reveal
              delay={250}
              className="relative flex max-w-[540px] min-w-[280px] flex-[1_1_380px] flex-col gap-5"
            >
              <div className="orb right-[-40px] bottom-[-160px] h-[320px] w-[320px] [animation-delay:-3s]" />
              <div className="code-card relative overflow-hidden">
                <div className="flex items-center gap-2.5 border-b border-edge px-4 py-3">
                  <span className="live-dot" />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                    developer.js
                  </span>
                </div>
                <div className="p-5 font-mono text-[13.5px] leading-[1.75]">
                  <div>
                    <span className="text-code-keyword">const</span>{" "}
                    <span className="font-bold text-ink">developer</span>{" "}
                    <span className="text-ink-faint">=</span> {"{"}
                  </div>
                  {codeLines.map(([key, value]) => (
                    <div key={key} className="pl-4">
                      <span className="text-code-prop">{key}</span>
                      <span className="text-ink-faint">:</span>{" "}
                      <span className="text-accent">&quot;{value}&quot;</span>
                      <span className="text-ink-faint">,</span>
                    </div>
                  ))}
                  <div>
                    {"};"}
                    <span className="caret" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={`${CONTAINER} py-24`}>
          <div className="grid items-center gap-12 md:grid-cols-[minmax(0,340px)_1fr] lg:grid-cols-[400px_1fr] lg:gap-20">
            {PROFILE.avatar && (
              <Reveal className="avatar-card mx-auto w-full max-w-[400px] md:mx-0">
                <Image
                  src={PROFILE.avatar}
                  alt={`Portrait of ${PROFILE.name}`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 340px, 90vw"
                  className="object-cover"
                />
              </Reveal>
            )}
            <div className="flex min-w-0 flex-col gap-5">
              <Reveal>
                <span className="label">About</span>
                <h2 className="mt-4 mb-1 text-[26px] font-bold tracking-tight md:text-[30px]">
                  A bit about me.
                </h2>
              </Reveal>
              {PROFILE.about.map((p, i) => (
                <Reveal key={i} delay={i * 120}>
                  <p className="text-[14.5px] leading-[1.85] text-ink-muted">
                    <RichText text={p} />
                  </p>
                </Reveal>
              ))}

              <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                <Reveal delay={200}>
                  <div className="card card-hover h-full p-5">
                    <div className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      Education · {PROFILE.education.period}
                    </div>
                    <div className="text-[14px] leading-[1.6] font-bold">
                      {PROFILE.education.school}
                    </div>
                    <div className="mt-1.5 text-[13px] text-ink-muted">
                      {PROFILE.education.major}
                    </div>
                    <div className="mt-3 text-[13px] text-ink-muted">
                      GPA{" "}
                      <span className="font-bold text-accent">
                        {PROFILE.education.gpa}
                      </span>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={280}>
                  <div className="card card-hover h-full p-5">
                    <div className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      Certifications
                    </div>
                    {PROFILE.certificates.map((c) => (
                      <div key={c.name} className="flex items-baseline gap-3">
                        <span className="text-[14px] font-bold">{c.name}</span>
                        <span className="metric-value text-[22px]">{c.score}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="relative border-y border-line bg-canvas-alt"
        >
          <div className={`${CONTAINER} py-24`}>
            <SectionHeader
              label="Experience"
              title="What I’ve worked on."
            />
            <div className="flex flex-col gap-6">
              <Reveal>
                <article className="card card-hover flex flex-col gap-5 p-7 md:p-8">
                  <h3 className="text-xl font-bold">{HANDS_ON_EXPERIENCE.title}</h3>
                  <Highlights items={HANDS_ON_EXPERIENCE.highlights} />
                </article>
              </Reveal>
              {EXPERIENCE_PROJECTS.map((project) => (
                <Reveal key={project.id}>
                  <article id={project.id} className="card card-hover flex scroll-mt-24 flex-col gap-6 p-7 md:p-8">
                    <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
                      <div className="min-w-0 space-y-4">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                            <h3 className="text-xl font-bold">{project.title}</h3>
                            {project.githubUrl && <GithubLink href={project.githubUrl} />}
                          </div>
                          {project.role && (
                            <div className="mt-1.5 text-[13px] text-ink-muted">{project.role}</div>
                          )}
                        </div>
                        <p className="text-[13.5px] leading-[1.7] text-ink-muted">{project.description}</p>
                        <Tags items={project.tags} />
                      </div>
                      <div className="min-w-0 md:order-first">
                        {project.images?.length ? (
                          <ProjectGallery
                            images={project.images}
                            title={project.title}
                            address={project.address}
                          />
                        ) : (
                          <div className="grid aspect-[16/10] place-items-center rounded-xl border border-dashed border-edge-strong bg-canvas p-4 text-center text-[13px] text-ink-subtle">
                            Demo screenshots
                          </div>
                        )}
                      </div>
                    </div>
                    {project.highlights && <Highlights items={project.highlights} columns />}
                    {project.metrics && <Metrics items={project.metrics} />}
                  </article>
                </Reveal>
              ))}
              {EXPERIENCE.map((exp) => (
                <Reveal key={exp.project}>
                  <article className="card card-hover flex flex-col gap-5 p-7 md:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <h3 className="text-xl font-bold">{exp.project}</h3>
                        {exp.githubUrl && <GithubLink href={exp.githubUrl} />}
                      </div>
                      <div className="mt-1.5 text-[13px] text-ink-muted">
                        {exp.role}
                      </div>
                    </div>

                    <Highlights items={exp.highlights} />
                    {exp.metrics && <Metrics items={exp.metrics} />}
                    <Tags items={exp.tags} />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="relative">
          <div className={`${CONTAINER} relative py-24`}>
            <div className="orb top-[40px] left-[-120px] h-[340px] w-[340px] opacity-60 [animation-delay:-5s]" />

            <Reveal className="relative mb-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
              <div>
                <span className="label">Skills</span>
                <h2 className="mt-4 text-[26px] font-bold tracking-tight md:text-[30px]">
                  Tools I work with.
                </h2>
              </div>
              <p className="max-w-[520px] text-[14.5px] leading-[1.85] text-ink-muted">
                {SKILLS_INTRO}
              </p>
            </Reveal>

            <div className="skill-table relative">
              {SKILLS.map((group, index) => (
                <Reveal key={group.category} delay={index * 70} className="skill-row">
                  <h3 className="skill-row-label">{group.category}</h3>
                  <div className="skill-tags">
                    {group.tiles?.length ? (
                      <div className="skill-tag-list">
                        {group.tiles.map((tile, tileIndex) => (
                          <span
                            key={tile.name}
                            className="skill-chip"
                            style={{ "--i": tileIndex } as React.CSSProperties}
                          >
                            <span className="skill-chip-icon">
                              <TechIcon icon={tile.icon} size={20} />
                            </span>
                            {tile.name}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {group.concepts?.length ? (
                      <div className="skill-tag-list">
                        {group.concepts.map((concept, conceptIndex) => (
                          <span
                            key={concept}
                            className="pill skill-chip-concept"
                            style={{ "--i": (group.tiles?.length ?? 0) + conceptIndex } as React.CSSProperties}
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="relative border-y border-line bg-canvas-alt"
        >
          <div className={`${CONTAINER} py-24`}>
            <SectionHeader
              label="Projects"
              title="What I’ve built."
              subtitle="AI agents, RAG systems, and full-stack applications with measured results."
            />

            <Reveal as="article" className="flex flex-col gap-8">
              <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
                {FEATURED_PROJECT.images?.length && (
                  <div className="min-w-0">
                    <ProjectGallery
                      images={FEATURED_PROJECT.images}
                      title={FEATURED_PROJECT.title}
                      address={FEATURED_PROJECT.address}
                      priority
                    />
                  </div>
                )}
                <div className="flex min-w-0 flex-col gap-4 only:col-span-full">
                  <div>
                    <div className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      Featured Project
                      {FEATURED_PROJECT.period && ` · ${FEATURED_PROJECT.period}`}
                    </div>
                    <h3 className="text-xl font-bold">{FEATURED_PROJECT.title}</h3>
                    {FEATURED_PROJECT.role && (
                      <div className="mt-1 text-[13px] text-ink-subtle">
                        {FEATURED_PROJECT.role}
                      </div>
                    )}
                  </div>
                  <p className="text-[14px] leading-[1.75] text-ink-muted">
                    {FEATURED_PROJECT.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {FEATURED_PROJECT.demoUrl && (
                      <a
                        href={FEATURED_PROJECT.demoUrl}
                        className="btn-primary"
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Demo
                        <ArrowUpRightIcon width={15} height={15} />
                      </a>
                    )}
                    {FEATURED_PROJECT.githubUrl && (
                      <a
                        href={FEATURED_PROJECT.githubUrl}
                        className="btn-ghost"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <GithubIcon width={16} height={16} />
                        GitHub
                      </a>
                    )}
                  </div>
                  <Tags items={FEATURED_PROJECT.tags} />
                </div>
              </div>

              {FEATURED_PROJECT.metrics && (
                <div>
                  <h4 className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                    Results
                  </h4>
                  <Metrics
                    items={FEATURED_PROJECT.metrics}
                    className="grid grid-cols-2 sm:grid-cols-4 [&>.metric]:min-w-0"
                  />
                </div>
              )}

              {FEATURED_PROJECT.highlights && (
                <div>
                  <h4 className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                    Technical Highlights
                  </h4>
                  <Highlights items={FEATURED_PROJECT.highlights} columns />
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden">
          <div className="orb bottom-[-200px] left-1/2 h-[360px] w-[560px] -translate-x-1/2 opacity-50" />
          <div className={`${CONTAINER} relative py-24`}>
            <SectionHeader
              label="Contact"
              title="Let’s talk."
              subtitle="If you’re hiring for an AI engineering role or would like to connect, send me a message."
            />
            <div className="flex flex-wrap gap-12">
              <Reveal className="flex flex-[1_1_240px] flex-col gap-5 text-[13.5px] text-ink-muted">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-link flex w-fit items-center gap-3"
                >
                  <MailIcon className="shrink-0 text-accent" /> {CONTACT.email}
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link flex w-fit items-center gap-3"
                >
                  <GithubIcon className="shrink-0 text-accent" />{" "}
                  {stripProtocol(CONTACT.github)}
                </a>
                {CONTACT.linkedin && (
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link flex w-fit items-center gap-3"
                  >
                    <LinkedinIcon className="shrink-0 text-accent" />{" "}
                    {stripProtocol(CONTACT.linkedin)}
                  </a>
                )}
                <div className="flex items-center gap-3">
                  <MapPinIcon className="shrink-0 text-accent" /> {CONTACT.location}
                </div>
              </Reveal>
              <Reveal delay={120} className="flex min-w-[280px] flex-[999_1_320px]">
                <ContactForm email={CONTACT.email} />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line">
        <div
          className={`${CONTAINER} flex flex-wrap items-center justify-between gap-4 py-8`}
        >
          <div className="text-[12px] text-ink-faint">
            © {year} {PROFILE.name} · {PROFILE.role}
          </div>
          <SocialLinks />
        </div>
      </footer>
    </div>
  );
}
