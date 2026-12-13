import { Download } from "lucide-react";
import { useLang } from "../i18n";
import { DOWNLOAD_URL } from "../config";
import { Button, Reveal } from "./ui";
import { DeviceFrame } from "./DeviceFrame";
import { HomeScreen } from "./PhoneScreens";

export function CtaBand({ title, desc, note, showPhone = false, image, imageAlt }) {
  const { c } = useLang();

  return (
    <section className="pb-20 pt-16 sm:pb-28 sm:pt-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-brand-950 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute inset-0 dark-grid" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-logo/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-brand-100/70">{desc}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={DOWNLOAD_URL} variant="light" size="lg">
                  <Download className="h-4.5 w-4.5" />
                  {c.common.download}
                </Button>
                <Button to="/panduan" variant="outline-light" size="lg">
                  {c.common.readGuide}
                </Button>
              </div>
              {note && <p className="mt-4 text-xs font-medium text-brand-200/50">{note}</p>}
            </div>

            {showPhone && (
              <div className="relative mx-auto hidden w-[190px] rotate-[6deg] lg:block">
                <DeviceFrame image={image} imageAlt={imageAlt}>
                  <HomeScreen />
                </DeviceFrame>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
