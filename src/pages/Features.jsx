import { Check, Download, X } from "lucide-react";
import { useLang } from "../i18n";
import { usePageMeta } from "../hooks/usePageMeta";
import { DOWNLOAD_URL } from "../config";
import { ArrowLink, Button, CheckItem, cn, Reveal, SectionHeading } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/CtaBand";
import { DeviceFrame } from "../components/DeviceFrame";
import { BoardScreen, ChatScreen, HomeScreen, TaskDetailScreen } from "../components/PhoneScreens";
import { FRAME_IMAGES } from "../data/frames";
import {
  NotificationPanel,
  ReportPanel,
  SettingsPanel,
  ValidationPanel,
} from "../components/MockPanels";

function PhoneVisual({ children }) {
  return <div className="mx-auto w-[232px] sm:w-[262px]">{children}</div>;
}

export function Features() {
  const { c } = useLang();
  const t = c.featuresPage;
  usePageMeta(t.meta.title, t.meta.description);

  const visuals = {
    struktur: (
      <PhoneVisual>
        <DeviceFrame image={FRAME_IMAGES.features.board} imageAlt="TimKerja board screen">
          <BoardScreen />
        </DeviceFrame>
      </PhoneVisual>
    ),
    kontrol: <ValidationPanel />,
    kolaborasi: (
      <PhoneVisual>
        <DeviceFrame
          image={FRAME_IMAGES.features.taskDetail}
          imageAlt="TimKerja task detail screen"
        >
          <TaskDetailScreen />
        </DeviceFrame>
      </PhoneVisual>
    ),
    chat: (
      <PhoneVisual>
        <DeviceFrame image={FRAME_IMAGES.features.chat} imageAlt="TimKerja chat screen">
          <ChatScreen />
        </DeviceFrame>
      </PhoneVisual>
    ),
    notifikasi: <NotificationPanel />,
    beranda: (
      <PhoneVisual>
        <DeviceFrame image={FRAME_IMAGES.features.home} imageAlt="TimKerja home screen">
          <HomeScreen />
        </DeviceFrame>
      </PhoneVisual>
    ),
    laporan: <ReportPanel />,
    tampilan: <SettingsPanel />,
  };

  return (
    <>
      <PageHero badge={t.hero.badge} title={t.hero.title} desc={t.hero.desc}>
        <Button href={DOWNLOAD_URL} size="lg">
          <Download className="h-4.5 w-4.5" />
          {c.common.download}
        </Button>
        <Button to="/panduan" variant="secondary" size="lg">
          {c.common.readGuide}
        </Button>
      </PageHero>

      <div className="container-page -mt-2 pb-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {t.hero.anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-ink-soft transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800"
            >
              {anchor.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {t.sections.map((section, index) => {
          const reversed = index % 2 === 1;
          return (
            <section
              key={section.id}
              id={section.id}
              className={cn(
                "scroll-mt-24 border-t border-line py-16 sm:py-24",
                reversed && "bg-white/55",
              )}
            >
              <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(reversed && "lg:order-2")}>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-600">
                    {section.eyebrow}
                  </p>
                  <h2 className="mt-4 text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[2.1rem] lg:text-[2.45rem]">
                    {section.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink-muted">
                    {section.desc}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <CheckItem key={bullet}>{bullet}</CheckItem>
                    ))}
                  </ul>
                  {section.id === "kontrol" && (
                    <ArrowLink to="/panduan#validasi" className="mt-6">
                      {c.common.readGuide}
                    </ArrowLink>
                  )}
                </Reveal>

                <Reveal delay={100} className={cn(reversed && "lg:order-1")}>
                  <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-brand-50/80 via-white to-brand-50/40 p-6 sm:p-10">
                    <span className="pointer-events-none absolute -top-5 right-3 select-none text-[7rem] font-extrabold leading-none text-brand-700/[0.06]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative">{visuals[section.id]}</div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.comparison.eyebrow}
              title={t.comparison.title}
              desc={t.comparison.desc}
              align="center"
            />
          </Reveal>

          <Reveal delay={100} className="mt-10 overflow-hidden rounded-[1.75rem] border border-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-paper/70">
                    <th className="px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
                      {t.comparison.capability}
                    </th>
                    <th className="w-32 px-6 py-4 text-center text-[0.72rem] font-bold text-brand-800">
                      {t.comparison.manager}
                    </th>
                    <th className="w-32 px-6 py-4 text-center text-[0.72rem] font-bold text-ink-soft">
                      {t.comparison.member}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {t.comparison.rows.map((row) => (
                    <tr key={row.label} className="transition hover:bg-brand-50/30">
                      <td className="px-6 py-3.5 text-sm font-medium text-ink-soft">{row.label}</td>
                      <td className="px-6 py-3.5">
                        <span className="flex justify-center">
                          <FeatureMark enabled={row.manager} label={t.comparison.yes} />
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="flex justify-center">
                          <FeatureMark enabled={row.member} label={t.comparison.no} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title={t.cta.title} desc={t.cta.desc} note={t.cta.note} />
    </>
  );
}

function FeatureMark({ enabled, label }) {
  return (
    <span
      className={cn(
        "flex h-7 w-7 items-center justify-center rounded-full",
        enabled ? "bg-brand-50 text-brand-700" : "bg-paper text-ink-muted/50",
      )}
      aria-label={label}
      title={label}
    >
      {enabled ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <X className="h-3.5 w-3.5" />}
    </span>
  );
}
