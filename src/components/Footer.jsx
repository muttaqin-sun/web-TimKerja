import { Link } from "react-router-dom";
import { Download, Mail } from "lucide-react";
import { useLang } from "../i18n";
import { CONTACT_EMAIL, DOWNLOAD_URL } from "../config";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { Button } from "./ui";

export function Footer() {
  const { c } = useLang();

  const groups = [
    { title: c.footer.productTitle, items: c.footer.product },
    { title: c.footer.featuresTitle, items: c.footer.features },
    { title: c.footer.helpTitle, items: c.footer.help },
  ];

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div className="pointer-events-none absolute inset-0 dark-grid opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="container-page relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          <div>
            <Link to="/" aria-label="TimKerja" className="inline-flex">
              <Logo light markClassName="h-10 w-10" textClassName="text-xl" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-100/55">
              {c.footer.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href={DOWNLOAD_URL} variant="light" size="sm">
                <Download className="h-4 w-4" />
                {c.nav.download}
              </Button>
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-[0.68rem] font-semibold text-brand-200/60">
                {c.footer.note}
              </span>
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-100/60 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200/50">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => {
                    const className =
                      "text-sm text-brand-100/60 transition hover:text-white";
                    if (item.download) {
                      return (
                        <li key={item.label}>
                          <a
                            href={DOWNLOAD_URL}
                            target="_blank"
                            rel="noreferrer"
                            className={className}
                          >
                            {item.label}
                          </a>
                        </li>
                      );
                    }
                    if (item.mail) {
                      return (
                        <li key={item.label}>
                          <a href={`mailto:${CONTACT_EMAIL}`} className={className}>
                            {item.label}
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li key={item.label}>
                        <Link to={item.to} className={className}>
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-brand-200/45">{c.footer.copyright}</p>
          <LanguageToggle tone="dark" />
        </div>
      </div>
    </footer>
  );
}
