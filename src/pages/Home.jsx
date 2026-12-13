import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  AtSign,
  Building2,
  Check,
  CheckCircle2,
  Download,
  Eye,
  GraduationCap,
  LayoutGrid,
  ListChecks,
  Lock,
  MessagesSquare,
  MoveRight,
  Palette,
  Quote,
  Rocket,
  ShieldCheck,
  Star,
  Timer,
  Users,
} from "lucide-react";
import { useLang } from "../i18n";
import { usePageMeta } from "../hooks/usePageMeta";
import { CONTACT_EMAIL, DOWNLOAD_URL } from "../config";
import {
  Accordion,
  ArrowLink,
  AvatarStack,
  Button,
  cn,
  Eyebrow,
  Marquee,
  Reveal,
  SectionHeading,
} from "../components/ui";
import { DeviceFrame } from "../components/DeviceFrame";
import { BoardScreen, HomeScreen } from "../components/PhoneScreens";
import { FRAME_IMAGES } from "../data/frames";

const trustIcons = [Rocket, Palette, LayoutGrid, Users, GraduationCap, Building2];
const featureIcons = [LayoutGrid, ListChecks, ShieldCheck, MessagesSquare];

export function Home() {
  const { c, lang } = useLang();
  const t = c.home;
  usePageMeta(t.meta.title, t.meta.description);

  const toneDot = {
    high: "bg-rose-400",
    medium: "bg-amber-400",
    done: "bg-brand-500",
  };

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero-glow relative overflow-hidden pb-16 pt-10 sm:pt-14 lg:pb-24">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="container-page relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6">
            <div className="max-w-xl">
              <Reveal>
                <Eyebrow className="normal-case tracking-[0.12em]">{t.hero.badge}</Eyebrow>
                <h1 className="mt-6 text-[clamp(2.2rem,9vw,4.15rem)] font-extrabold leading-[1.03] tracking-[-0.035em]">
                  {t.hero.titleA}
                  <br />
                  <span className="text-gradient">{t.hero.titleB}</span>
                </h1>
                <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href={DOWNLOAD_URL} size="lg">
                    <Download className="h-4.5 w-4.5" />
                    {c.common.download}
                  </Button>
                  <Button to="/fitur" variant="secondary" size="lg">
                    {c.common.viewFeatures}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>
                <p className="mt-4 text-xs font-medium text-ink-muted">{t.hero.note}</p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {t.features.items.map((item) => (
                    <span
                      key={item.title}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-3 py-1.5 text-[0.7rem] font-semibold text-ink-soft backdrop-blur"
                    >
                      <Check className="h-3 w-3 text-brand-600" strokeWidth={3} />
                      {item.title}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={120} className="relative">
              <div className="relative mx-auto h-[560px] w-full max-w-[560px] sm:h-[620px]">
                <div className="absolute left-1/2 top-[12%] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-brand-200/50 blur-3xl sm:h-[430px] sm:w-[430px]" />

                <div className="absolute right-[1%] top-[1%] w-[56%] max-w-[232px] rotate-[7deg] sm:right-[4%] sm:w-[48%]">
                  <DeviceFrame
                    image={FRAME_IMAGES.home.heroBoard}
                    imageAlt="TimKerja board screen"
                  >
                    <BoardScreen />
                  </DeviceFrame>
                </div>

                <div className="absolute left-[4%] top-[8%] w-[64%] max-w-[252px] -rotate-[6deg] sm:left-[7%] sm:w-[54%]">
                  <DeviceFrame
                    image={FRAME_IMAGES.home.heroHome}
                    imageAlt="TimKerja home screen"
                  >
                    <HomeScreen />
                  </DeviceFrame>
                </div>

                <div className="floaty absolute top-[23%] z-20 hidden w-[198px] lg:-left-5 lg:block">
                  <div className="rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-soft backdrop-blur">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.72rem] font-bold">{t.hero.floatTasks.title}</p>
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[0.55rem] font-bold text-brand-700">
                        {t.hero.floatTasks.badge}
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {t.hero.floatTasks.items.map((item) => (
                        <div key={item.title} className="flex items-start gap-2">
                          <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", toneDot[item.tone])} />
                          <div className="min-w-0">
                            <p
                              className={cn(
                                "truncate text-[0.66rem] font-semibold leading-tight",
                                item.tone === "done" && "text-ink-muted line-through",
                              )}
                            >
                              {item.title}
                            </p>
                            <p className="text-[0.56rem] text-ink-muted">{item.meta}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="floaty-slow absolute bottom-[3%] right-0 z-20 hidden w-[186px] lg:block">
                  <div className="rounded-2xl border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur">
                    <div className="flex items-center gap-3">
                      <p className="text-[1.65rem] font-extrabold leading-none">{t.hero.floatStat.value}</p>
                      <div>
                        <div className="flex gap-0.5 text-amber-400">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star key={index} className="h-2.5 w-2.5" fill="currentColor" strokeWidth={0} />
                          ))}
                        </div>
                        <p className="mt-0.5 text-[0.55rem] leading-tight text-ink-muted">
                          {t.hero.floatStat.reviews}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 border-t border-line pt-2.5">
                      <AvatarStack
                        initials={["RA", "NA", "BA", "IL"]}
                        size="h-6 w-6"
                        className="[&>div>span]:border-white"
                      />
                      <span className="text-[0.58rem] font-medium text-ink-muted">
                        {t.hero.floatStat.members}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Trust strip ---------------- */}
      <section className="border-y border-line bg-white/70">
        <div className="container-page py-7">
          <p className="text-center text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
            {t.trust.eyebrow}
          </p>
          <div className="mt-5">
            <Marquee>
              {[...t.trust.items, ...t.trust.items].map((item, index) => {
                const Icon = trustIcons[index % trustIcons.length];
                return (
                  <span
                    key={`${item}-${index}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-brand-600" />
                    {item}
                  </span>
                );
              })}
            </Marquee>
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="py-20 sm:py-28">
        <div className="container-page grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{t.about.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-xl text-[1.9rem] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[2.7rem]">
              {t.about.title}
            </h2>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink-muted">
              {t.about.body1}
            </p>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink-muted">
              {t.about.body2}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.about.cards.map((card, index) => {
                const Icon = index === 0 ? ShieldCheck : Eye;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(8,33,30,0.03)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <p className="mt-3.5 text-sm font-bold">{card.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100} className="relative">
            <div className="relative mx-auto w-full max-w-[400px]">
              <div className="blob absolute inset-x-2 inset-y-6 bg-gradient-to-br from-brand-100 via-brand-50 to-white" />
              <div className="absolute inset-16 rounded-full bg-brand-200/40 blur-3xl" />
              <div className="relative mx-auto w-[68%] max-w-[280px] py-9">
                <DeviceFrame
                  image={FRAME_IMAGES.home.aboutBoard}
                  imageAlt="TimKerja board on a phone"
                >
                  <BoardScreen />
                </DeviceFrame>
              </div>
              <span className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-brand-100 bg-white px-4 py-2 text-[0.68rem] font-bold text-brand-800 shadow-card sm:block">
                {t.about.chip}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Structure bento ---------------- */}
      <section className="relative py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.structure.eyebrow}
              title={t.structure.title}
              desc={t.structure.desc}
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Reveal className="relative flex flex-col justify-center overflow-hidden rounded-[1.75rem] bg-brand-950 p-7 text-white sm:p-9 md:col-span-2">
              <div className="pointer-events-none absolute inset-0 dark-grid opacity-60" />
              <div className="relative">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-300/70">
                  {t.structure.eyebrow}
                </p>
                <h3 className="mt-3 max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">
                  {t.structure.cards[0].title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-100/70">
                  {t.structure.cards[0].desc}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {t.structure.levels.map((level, index) => (
                    <Fragment key={level}>
                      <span className="rounded-xl bg-white/10 px-3.5 py-2 text-[0.78rem] font-bold ring-1 ring-white/10 sm:px-4 sm:text-sm">
                        {level}
                      </span>
                      {index < t.structure.levels.length - 1 && (
                        <MoveRight className="h-4 w-4 text-brand-300/45" />
                      )}
                    </Fragment>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-2 text-[0.68rem] font-semibold text-brand-200/60">
                  <CheckCircle2 className="h-4 w-4 text-brand-300" />
                  {t.structure.cards[2].desc}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-600">
                {t.structure.cards[1].title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.structure.cards[1].desc}</p>
              <div className="mt-6 space-y-2.5">
                {c.guidePage.privacy.items.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-xl border border-line bg-paper/60 px-3 py-2.5"
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        index === 0 ? "bg-logo" : index === 1 ? "bg-brand-500" : "bg-brand-300",
                      )}
                    />
                    <span className="text-xs font-bold">{item.name}</span>
                    <Lock className="ml-auto h-3.5 w-3.5 text-ink-muted" />
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50/70 px-3 py-2.5">
                  <AtSign className="h-3.5 w-3.5 text-brand-600" />
                  <span className="font-mono text-[0.72rem] font-bold tracking-[0.12em] text-brand-900">
                    BRD-02E956
                  </span>
                  <span className="ml-auto text-[0.58rem] font-semibold uppercase tracking-wider text-brand-600/70">
                    {lang === "id" ? "Kode undangan" : "Invite code"}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-600">
                {t.structure.cards[2].title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.structure.cards[2].desc}</p>
              <div className="mt-6 rounded-xl border border-line bg-paper/60 p-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-logo text-[0.55rem] font-bold text-white">
                    NA
                  </span>
                  <div className="h-2 w-20 rounded-full bg-[#dcebe7]" />
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-brand-600 py-1.5 text-[0.6rem] font-bold text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-white py-1.5 text-[0.6rem] font-bold text-ink-muted ring-1 ring-line">
                    <Timer className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160} className="relative flex flex-col justify-center overflow-hidden rounded-[1.75rem] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-brand-50/40 p-7 sm:p-8 md:col-span-2">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-sm">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-600">
                    {t.structure.cards[3].title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {t.structure.cards[3].desc}
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Lock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-amber-900">Due date</p>
                    <p className="text-[0.65rem] font-medium text-amber-700">14:00 · 02 Nov</p>
                  </div>
                  <span className="ml-2 rounded-full bg-white px-2.5 py-1 text-[0.58rem] font-bold text-amber-700 ring-1 ring-amber-200">
                    Locked
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Feature grid ---------------- */}
      <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 dark-grid" />
        <div className="container-page relative">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={t.features.eyebrow}
                title={t.features.title}
                desc={t.features.desc}
                tone="dark"
              />
            </Reveal>
            <Reveal delay={100}>
              <Button to="/fitur" variant="outline-light" size="md">
                {c.common.seeAllFeatures}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.items.map((item, index) => {
              const Icon = featureIcons[index];
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <Link
                    to={`/fitur#${item.link}`}
                    className="group flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30 hover:bg-white/[0.09]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-400/15 text-brand-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-100/65">{item.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-200/80 transition group-hover:text-brand-100">
                      {c.common.learnMore}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Steps ---------------- */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.steps.eyebrow} title={t.steps.title} desc={t.steps.desc} align="center" />
          </Reveal>
          <div className="relative mt-12 grid gap-4 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-12 hidden border-t border-dashed border-brand-200 md:block" />
            {t.steps.items.map((step, index) => (
              <Reveal key={step.title} delay={index * 90} className="relative">
                <div className="relative h-full rounded-[1.75rem] border border-line bg-white p-7">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-extrabold text-white shadow-[0_8px_20px_-8px_rgba(13,148,136,0.8)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="pb-6">
        <div className="container-page">
          <Reveal className="grid gap-8 rounded-[2rem] border border-line bg-white px-7 py-9 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
            {t.stats.items.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col gap-1",
                  index > 0 && "lg:border-l lg:border-line lg:pl-8",
                )}
              >
                <span className="text-4xl font-extrabold tracking-tight text-gradient">{stat.value}</span>
                <span className="text-sm font-bold">{stat.label}</span>
                <span className="text-xs text-ink-muted">{stat.sub}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <Reveal className="flex flex-col justify-between rounded-[1.75rem] bg-brand-600 p-8 text-white lg:row-span-2">
              <div>
                <Quote className="h-9 w-9 text-white/30" fill="currentColor" strokeWidth={0} />
                <p className="mt-6 text-xl font-semibold leading-snug sm:text-2xl">
                  “{t.testimonials.items[0].quote}”
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xs font-bold ring-1 ring-white/20">
                  {t.testimonials.items[0].initials}
                </span>
                <div>
                  <p className="text-sm font-bold">{t.testimonials.items[0].name}</p>
                  <p className="text-xs text-brand-100/70">{t.testimonials.items[0].role}</p>
                </div>
              </div>
            </Reveal>

            {t.testimonials.items.slice(1).map((item, index) => (
              <Reveal key={item.name} delay={index * 80} className="rounded-[1.75rem] border border-line bg-white p-7">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-4 text-[0.95rem] font-medium leading-relaxed text-ink-soft">
                  “{item.quote}”
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[0.6rem] font-bold text-brand-800">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-xs font-bold">{item.name}</p>
                    <p className="text-[0.68rem] text-ink-muted">{item.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs text-ink-muted">{t.testimonials.note}</p>
        </div>
      </section>

      {/* ---------------- Guide teaser ---------------- */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading eyebrow={t.guide.eyebrow} title={t.guide.title} desc={t.guide.desc} />
            </Reveal>
            <Reveal delay={80}>
              <ArrowLink to="/panduan">{c.common.openGuide}</ArrowLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.guide.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <Link
                  to={["/panduan#langkah", "/panduan#privasi", "/panduan#validasi"][index]}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="w-fit rounded-full bg-brand-50 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-brand-700">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-[0.68rem] font-medium text-ink-muted">{item.time}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="border-y border-line bg-white/60 py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} desc={t.faq.desc} />
            <div className="mt-7 rounded-2xl border border-line bg-paper/70 p-5">
              <p className="text-sm font-bold">{t.faq.contactLabel}</p>
              <ArrowLink href={`mailto:${CONTACT_EMAIL}`} className="mt-2">
                {t.faq.contactCta}
              </ArrowLink>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={t.faq.items} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

function CtaSection() {
  const { c } = useLang();

  return (
    <section className="pb-20 pt-20 sm:pb-28">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-brand-950 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute inset-0 dark-grid" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-logo/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl">
                {c.home.cta.title}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-brand-100/70">
                {c.home.cta.desc}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={DOWNLOAD_URL} variant="light" size="lg">
                  <Download className="h-4.5 w-4.5" />
                  {c.common.download}
                </Button>
                <Button to="/panduan" variant="outline-light" size="lg">
                  {c.common.readGuide}
                </Button>
              </div>
              <p className="mt-4 text-xs font-medium text-brand-200/50">{c.home.cta.note}</p>
            </div>

            <div className="relative mx-auto hidden w-[190px] rotate-[6deg] lg:block">
              <DeviceFrame
                image={FRAME_IMAGES.home.cta}
                imageAlt="TimKerja home screen"
              >
                <HomeScreen />
              </DeviceFrame>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
