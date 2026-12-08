import { ArrowLeft } from "lucide-react";
import { useLang } from "../i18n";
import { usePageMeta } from "../hooks/usePageMeta";
import { Button } from "../components/ui";
import { LogoMark } from "../components/Logo";

export function NotFound() {
  const { c } = useLang();
  usePageMeta(c.notFound.title, c.notFound.desc);

  return (
    <section className="hero-glow relative flex min-h-[78vh] items-center overflow-hidden py-20">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative text-center">
        <LogoMark className="mx-auto h-16 w-16" />
        <p className="mt-8 text-7xl font-extrabold tracking-tighter text-gradient sm:text-8xl">404</p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{c.notFound.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          {c.notFound.desc}
        </p>
        <Button to="/" size="lg" className="mt-7">
          <ArrowLeft className="h-4 w-4" />
          {c.notFound.cta}
        </Button>
      </div>
    </section>
  );
}
