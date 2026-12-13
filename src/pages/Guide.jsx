import { useState } from "react";
import { ArrowRight, Download, Lock } from "lucide-react";
import { useLang } from "../i18n";
import { usePageMeta } from "../hooks/usePageMeta";
import { DOWNLOAD_URL } from "../config";
import { Accordion, Button, cn, Reveal, SectionHeading } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/CtaBand";
import { FRAME_IMAGES } from "../data/frames";

const privacyTone = [
  {
    card: "border-[#cfe2fb] bg-[#f4f9ff]",
    icon: "bg-[#e3f0fd] text-[#1d63c9]",
    dot: "bg-logo",
  },
  {
    card: "border-brand-200 bg-brand-50/60",
    icon: "bg-brand-100 text-brand-700",
    dot: "bg-brand-500",
  },
  {
    card: "border-brand-100 bg-white",
    icon: "bg-brand-50 text-brand-600",
    dot: "bg-brand-300",
  },
];

export function Guide() {
  const { c } = useLang();
  const t = c.guidePage;
  const [role, setRole] = useState("manager");
  usePageMeta(t.meta.title, t.meta.description);

  const steps = role === "manager" ? t.roles.manager : t.roles.member;

  return (
    <>
      <PageHero badge={t.hero.badge} title={t.hero.title} desc={t.hero.desc} note={t.hero.note}>
        <Button href="#langkah" size="lg">
          {t.hero.cta}
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button href={DOWNLOAD_URL} variant="secondary" size="lg">
          <Download className="h-4.5 w-4.5" />
          {c.common.download}
        </Button>
      </PageHero>

      {/* Quick start */}
      <section id="langkah" className="scroll-mt-24 pb-20 pt-4 sm:pb-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.quickStart.eyebrow}
              title={t.quickStart.title}
              desc={t.quickStart.desc}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.quickStart.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="relative h-full rounded-[1.5rem] border border-line bg-white p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(13,148,136,0.85)]">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-[0.95rem] font-bold leading-snug">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="peran" className="scroll-mt-24 border-y border-line bg-white/60 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.roles.eyebrow}
              title={t.roles.title}
              desc={t.roles.desc}
              align="center"
            />
          </Reveal>

          <Reveal delay={80} className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label={t.roles.title}
              className="inline-flex w-full max-w-md rounded-full border border-line bg-white p-1"
            >
              {[
                { key: "manager", label: t.roles.managerTab },
                { key: "member", label: t.roles.memberTab },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={role === tab.key}
                  onClick={() => setRole(tab.key)}
                  className={cn(
                    "flex-1 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                    role === tab.key
                      ? "bg-brand-600 text-white shadow-[0_10px_22px_-12px_rgba(13,148,136,0.9)]"
                      : "text-ink-soft hover:bg-brand-50",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div role="tabpanel" className="mt-8 rounded-[1.75rem] border border-line bg-white p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-line bg-paper/50 p-5">
                  <span className="text-[0.68rem] font-extrabold tracking-[0.16em] text-brand-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm font-bold">{step.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section id="privasi" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.privacy.eyebrow}
              title={t.privacy.title}
              desc={t.privacy.desc}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.privacy.items.map((item, index) => {
              const tone = privacyTone[index];
              return (
                <Reveal key={item.name} delay={index * 70}>
                  <div className={cn("h-full rounded-[1.5rem] border p-6", tone.card)}>
                    <div className="flex items-center justify-between">
                      <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", tone.icon)}>
                        <Lock className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-lg font-extrabold">{item.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <p className="mt-6 flex items-start gap-2 rounded-2xl border border-brand-100 bg-brand-50/60 px-5 py-4 text-sm leading-relaxed text-brand-900">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
              {t.privacy.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Validation flow */}
      <section id="validasi" className="relative scroll-mt-24 overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 dark-grid" />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow={t.validation.eyebrow}
              title={t.validation.title}
              desc={t.validation.desc}
              tone="dark"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {t.validation.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70} className="relative">
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-6">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-white">
                    {index + 1}
                  </span>
                  <p className="mt-4 text-sm font-bold">{step.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-brand-100/60">{step.desc}</p>
                </div>
                {index < t.validation.steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-brand-400/50 md:block" />
                )}
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-relaxed text-brand-200/60">
              {t.validation.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} desc={t.faq.desc} />
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={t.faq.items} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={t.cta.title}
        desc={t.cta.desc}
        note={t.cta.note}
        showPhone
        image={FRAME_IMAGES.guide.cta}
        imageAlt="TimKerja home screen"
      />
    </>
  );
}
