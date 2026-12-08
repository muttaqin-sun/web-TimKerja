import { Eyebrow, cn } from "./ui";

export function PageHero({ badge, title, desc, children, note, className }) {
  return (
    <section className={cn("hero-glow relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16", className)}>
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{badge}</Eyebrow>
          <h1 className="mt-6 text-[2.3rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {desc}
          </p>
          {children && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>
          )}
          {note && <p className="mt-4 text-xs font-medium text-ink-muted">{note}</p>}
        </div>
      </div>
    </section>
  );
}
