import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
} from "lucide-react";
import { portfolioData } from "@/lib/data";
import Nav from "@/components/site/nav";
import Reveal from "@/components/site/reveal";
import ProjectGallery from "@/components/site/project-gallery";
import AskAITrigger from "@/components/site/ask-ai-trigger";
import SystemsDemo from "@/components/site/systems-demo";
import ContactForm from "@/components/contact-form";
import AskAI from "@/components/ask-ai";
import WhatsAppButton from "@/components/whatsapp-button";

const d = portfolioData;

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium text-primary">{kicker}</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">{title}</h2>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-700">
      {children}
    </span>
  );
}

export default function Home() {
  const wa = `https://wa.me/${d.contact.whatsapp}?text=${encodeURIComponent(
    "Hi Rishabh, I saw your portfolio and would like to connect."
  )}`;

  return (
    <div id="top" className="min-h-screen bg-white text-zinc-900">
      <Nav />
      <Reveal />

      <main className="mx-auto max-w-5xl px-5">
        {/* ---------- Hero ---------- */}
        <section className="pb-20 pt-32 sm:pt-40">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-600">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              {d.hero.status}
            </p>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">{d.hero.hello}</h1>
            <p className="mt-5 text-xl leading-relaxed text-zinc-800 sm:text-2xl">{d.hero.line}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">{d.hero.sub}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                Contact me <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={d.contact.resume}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-3 text-sm font-medium transition-colors hover:bg-zinc-50"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <AskAITrigger className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {d.location}
              </span>
              <a href={d.contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-zinc-900">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={d.contact.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-zinc-900">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="reveal border-t border-zinc-200 py-20">
          <SectionTitle kicker="About" title="A little about me" />
          <div className="grid gap-10 md:grid-cols-[1fr_260px]">
            <div className="space-y-4 text-base leading-relaxed text-zinc-700 sm:text-lg">
              {d.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="grid h-fit grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-1">
              {d.quickFacts.map((f) => (
                <div key={f.label} className="bg-white p-4">
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">{f.label}</dt>
                  <dd className="mt-1 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="work" className="reveal border-t border-zinc-200 py-20">
          <SectionTitle kicker="Experience" title="Where I have worked" />
          <div className="space-y-12">
            {d.jobs.map((job) => (
              <div key={job.company} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-10">
                <div>
                  <p className="text-sm text-zinc-500">{job.period}</p>
                  {job.current && (
                    <span className="mt-2 inline-block rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                      Current job
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    {job.role} · <span className="text-zinc-600">{job.company}</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-zinc-700">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Live demo ---------- */}
        <section id="demo" className="reveal border-t border-zinc-200 py-20">
          <SectionTitle kicker="Live demo" title="How my systems work" />
          <p className="-mt-6 mb-8 max-w-2xl text-zinc-600">
            These are small live versions of two systems I built. Press the buttons and see what happens.
          </p>
          <SystemsDemo />
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="border-t border-zinc-200 py-20">
          <div className="reveal">
            <SectionTitle kicker="Projects" title="Things I have built" />
          </div>
          <div className="space-y-8">
            {d.projects.map((project) => (
              <article
                key={project.title}
                className="reveal rounded-2xl border border-zinc-200 p-6 transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-8"
              >
                <div className={`grid gap-8 ${project.images.length > 0 ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-zinc-500">
                        {project.company}
                        {project.period && <> · {project.period}</>}
                      </span>
                      {project.tag && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                          {project.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
                    <p className="mt-3 leading-relaxed text-zinc-600">{project.summary}</p>

                    {project.stats && (
                      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                        {project.stats.map((s) => (
                          <div key={s.label}>
                            <p className="text-2xl font-bold tracking-tight">{s.value}</p>
                            <p className="text-xs text-zinc-500">{s.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {project.flow && (
                      <div className="mt-6">
                        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                          {project.flowTitle ?? "How it works"}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                          {project.flow.map((step, i) => (
                            <span key={step} className="inline-flex items-center gap-2">
                              <span className="rounded-md bg-zinc-100 px-2.5 py-1 font-medium">{step}</span>
                              {i < project.flow!.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <ul className="mt-6 space-y-2 text-sm text-zinc-700 sm:text-base">
                      {project.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>

                    {(project.links.live || project.links.github || project.links.video) && (
                      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
                        {project.links.live && (
                          <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                            Live site <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {project.links.video && (
                          <a href={project.links.video} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-900">
                            <PlayCircle className="h-4 w-4" /> Watch demo
                          </a>
                        )}
                        {project.links.github && (
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-900">
                            <Github className="h-4 w-4" /> Code
                          </a>
                        )}
                      </div>
                    )}

                    {project.images.length === 0 && (
                      <p className="mt-6 text-xs text-zinc-400">
                        No screenshots — this is a government project with real data.
                      </p>
                    )}
                  </div>

                  {project.images.length > 0 && <ProjectGallery images={project.images} />}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="reveal border-t border-zinc-200 py-20">
          <SectionTitle kicker="Skills" title="What I work with" />
          <div className="grid gap-8 sm:grid-cols-2">
            {d.skills.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-semibold text-zinc-900">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 rounded-xl bg-zinc-50 p-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">Education</p>
              <p className="mt-1 font-semibold">
                {d.education.degree} · {d.education.year}
              </p>
              <p className="text-sm text-zinc-600">{d.education.college}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">Certificate</p>
              <p className="mt-1 font-semibold">{d.education.certificate}</p>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="reveal border-t border-zinc-200 py-20">
          <SectionTitle kicker="Contact" title="Let's talk" />
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-lg leading-relaxed text-zinc-700">
                I am open to Full Stack, Node.js and React / Next.js jobs. If you have a role for me, send a
                message. I usually reply within a day.
              </p>
              <div className="mt-8 space-y-3">
                <a href={`mailto:${d.contact.email}`} className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900">
                  <Mail className="h-5 w-5 text-zinc-400" /> {d.contact.email}
                </a>
                <a href={`tel:${d.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900">
                  <Phone className="h-5 w-5 text-zinc-400" /> {d.contact.phone}
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900">
                  <MessageCircle className="h-5 w-5 text-zinc-400" /> Chat on WhatsApp
                </a>
                <a href={d.contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900">
                  <Linkedin className="h-5 w-5 text-zinc-400" /> LinkedIn
                </a>
                <a href={d.contact.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900">
                  <Github className="h-5 w-5 text-zinc-400" /> GitHub
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-6">
              <h3 className="mb-4 font-semibold">Send me a message</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {d.name}</p>
          <p>Built by me with Next.js and Tailwind CSS</p>
        </div>
      </footer>

      <WhatsAppButton />
      <AskAI />
    </div>
  );
}
