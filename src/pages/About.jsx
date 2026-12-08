import {
  Check,
  Database,
  Eye,
  FileText,
  Layers,
  LogIn,
  Mail,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { useLang } from "../i18n";
import { usePageMeta } from "../hooks/usePageMeta";
import { CONTACT_EMAIL } from "../config";
import { Button, cn, Eyebrow, Reveal, SectionHeading } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/CtaBand";
import { LogoMark } from "../components/Logo";

const valueIcons = [Sparkles, Layers, Eye];
const techIcons = [Smartphone, Database, LogIn, FileText];

export function About() {
  const { c } = useLang();
  const t = c.aboutPage;
  usePageMeta(t.meta.title, t.meta.description);

  return (
    <>
      <PageHero badge={t.hero.badge} title={t.hero.title} desc={t.hero.desc} note={t.hero.est}>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {t.tech.items.map((item) => (
            <span
              key={item.name}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-soft"
            >
              {item.name}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Story */}
      <section className="pb-20 pt-6 sm:pb-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{t.story.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-[1.9rem] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-4xl">
              {t.story.title}
            </h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-muted">{t.story.body1}</p>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-muted">{t.story.body2}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-8 text-white shadow-soft sm:p-10">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute inset-0 dark-grid opacity-40" />
              <div className="relative">
                <LogoMark className="h-12 w-12" />
                <p className="mt-8 text-2xl font-bold leading-snug sm:text-[1.7rem]">
                  “{t.story.quote}”
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
                  <span className="text-sm font-bold">TimKerja</span>
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                  <span className="text-xs text-brand-100/70">{t.hero.est}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problem & solution */}
      <section className="border-y border-line bg-white/60 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.compare.eyebrow} title={t.compare.title} align="center" />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Reveal className="rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-rose-500">
                {t.compare.problemTitle}
              </p>
              <ul className="mt-5 space-y-3">
                {t.compare.problems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                      <X className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90} className="relative overflow-hidden rounded-[1.75rem] bg-brand-950 p-7 text-white sm:p-8">
              <div className="pointer-events-none absolute inset-0 dark-grid opacity-70" />
              <div className="relative">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-300">
                  {t.compare.solutionTitle}
                </p>
                <ul className="mt-5 space-y-3">
                  {t.compare.solutions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-400/20 text-brand-200">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-relaxed text-brand-100/75">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.values.eyebrow} title={t.values.title} />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.values.items.map((item, index) => {
              const Icon = valueIcons[index];
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="h-full rounded-[1.5rem] border border-line bg-white p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech */}
      <section className="border-y border-line bg-white/60 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.tech.eyebrow} title={t.tech.title} desc={t.tech.desc} />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.tech.items.map((item, index) => {
              const Icon = techIcons[index];
              return (
                <Reveal key={item.name} delay={index * 60}>
                  <div className="h-full rounded-[1.5rem] border border-line bg-white p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <p className="mt-4 text-sm font-bold">{item.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.roadmap.eyebrow} title={t.roadmap.title} desc={t.roadmap.desc} />
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {t.roadmap.phases.map((phase, index) => (
              <Reveal key={phase.name} delay={index * 70}>
                <div className="h-full rounded-[1.5rem] border border-line bg-white p-7">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-lg font-extrabold">{phase.name}</p>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[0.6rem] font-bold ring-1",
                        index === 0
                          ? "bg-brand-50 text-brand-700 ring-brand-100"
                          : index === 1
                            ? "bg-amber-50 text-amber-700 ring-amber-100"
                            : "bg-paper text-ink-muted ring-line",
                      )}
                    >
                      {phase.status}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <span
                          className={cn(
                            "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                            index === 0 ? "bg-brand-500" : index === 1 ? "bg-amber-400" : "bg-line",
                          )}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="pb-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white px-6 py-10 text-center shadow-card sm:px-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-[1.8rem]">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
              {t.contact.desc}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={`mailto:${CONTACT_EMAIL}`} size="lg">
                <Mail className="h-4 w-4" />
                {t.contact.cta}
              </Button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm font-semibold text-ink-soft underline decoration-line underline-offset-4 transition hover:text-brand-700"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-muted">{t.contact.response}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand title={t.cta.title} desc={t.cta.desc} note={t.cta.note} />
    </>
  );
}
