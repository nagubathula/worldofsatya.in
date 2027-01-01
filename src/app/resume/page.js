import Link from "next/link";
import { Download } from "lucide-react";
import Footer from "@/components/Footer";
import PageTurn from "@/components/PageTurn";
import { RESUME, RESUME_PDF } from "@/data/resume";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resume | Satya Sai Nagubathula",
  description:
    "Resume of Satya Sai Nagubathula, a Gen AI and full stack engineer with a frontend focus: experience, skills, projects and education, with a PDF to download.",
  path: "/resume",
});

const linkClass =
  "text-ink underline decoration-black/25 underline-offset-[3px] transition-colors hover:decoration-black/70";

function TextLink({ href, children, className = linkClass }) {
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

// Turns the [label](href) links in the resume text into real ones.
function Rich({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <TextLink key={i} href={link[2]}>{link[1]}</TextLink> : part;
  });
}

// The section's name sits beside its content on wide screens, above it on phones.
function Section({ id, title, children }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-6 border-t border-black/[0.08] py-10 sm:py-14 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
    >
      <h2 id={id} className="text-xl font-semibold tracking-[-0.03em] text-ink">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Points({ items }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-secondary marker:text-black/25">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function ResumePage() {
  const { title, summary, links, experience, skills, projects, education, achievements, volunteering } = RESUME;

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-7xl px-4 sm:px-12">
      <main className="relative z-10 flex flex-col pt-24 sm:pt-36">
        <div className="mx-auto w-full max-w-5xl">
          <header className="mb-12 sm:mb-16">
            <h1 className="mb-4 text-6xl font-semibold tracking-[-0.05em] text-ink sm:text-8xl">
              Resume<span className="text-sage">.</span>
            </h1>
            <p className="text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
              Satya Sai Nagubathula, {title}
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-secondary sm:text-lg">{summary}</p>

            <div className="mt-8 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-8">
              <a
                href={RESUME_PDF}
                download="Satya_Sai_Nagubathula_Resume.pdf"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333336]"
              >
                <Download size={16} aria-hidden="true" /> Download PDF
              </a>
              <ul className="flex flex-col gap-x-6 gap-y-2 text-sm sm:flex-row sm:flex-wrap">
                {links.map((link) => (
                  <li key={link.href}><TextLink href={link.href}>{link.label}</TextLink></li>
                ))}
              </ul>
            </div>
          </header>

          <Section id="experience" title="Experience">
            <ol className="space-y-12">
              {experience.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{job.role}</h3>
                    <p className="shrink-0 text-sm tabular-nums text-ink-muted">{job.dates}</p>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{job.company}, {job.place}</p>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-secondary marker:text-black/25">
                    {job.points.map((point) => (
                      <li key={point.label}>
                        <strong className="font-semibold text-ink">{point.label}:</strong> <Rich text={point.text} />
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="skills" title="Skills">
            <dl className="space-y-4 text-[15px] leading-relaxed">
              {skills.map((skill) => (
                <div key={skill.label} className="sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-semibold text-ink">{skill.label}</dt>
                  <dd className="text-ink-secondary">{skill.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="projects" title="Projects">
            <ul className="space-y-9">
              {projects.map((project) => (
                <li key={project.name}>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    <TextLink href={project.href}>{project.name}</TextLink>
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{project.stack}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{project.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="education" title="Education">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{education.degree}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-secondary marker:text-black/25">
              {education.schools.map((school) => (
                <li key={school.name}>
                  {school.name}
                  {school.note && <span className="block text-sm text-ink-muted">{school.note}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] font-semibold text-ink">
              <TextLink href={education.certificate.href}>{education.certificate.name}</TextLink>
            </p>
            <p className="mt-1 text-sm text-ink-muted">{education.certificate.detail}</p>
          </Section>

          <Section id="achievements" title="Achievements">
            <Points items={achievements} />
          </Section>

          <Section id="volunteering" title="Volunteering and Community">
            <Points items={volunteering} />
          </Section>
        </div>

        <PageTurn prev={{ href: "/about", title: "About" }} next={{ href: "/works", title: "Works" }} />
      </main>
      <Footer />
    </div>
  );
}
