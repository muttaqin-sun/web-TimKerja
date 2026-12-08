import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";
import { useLang } from "../i18n";
import { DOWNLOAD_URL } from "../config";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { Button, cn } from "./ui";

export function Navbar() {
  const { c } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: c.nav.home, end: true },
    { to: "/fitur", label: c.nav.features },
    { to: "/panduan", label: c.nav.guide },
    { to: "/tentang", label: c.nav.about },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="TimKerja" className="shrink-0">
          <Logo markClassName="h-9 w-9" textClassName="text-[1.15rem]" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  isActive
                    ? "bg-brand-50 text-brand-800"
                    : "text-ink-soft hover:bg-brand-50/70 hover:text-ink",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <span className="hidden sm:block">
            <Button href={DOWNLOAD_URL} size="sm">
              <Download className="h-4 w-4" />
              {c.nav.download}
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.nav.close : c.nav.menu}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-800 ring-1 ring-brand-100 transition hover:bg-brand-100 lg:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-line/70 bg-white transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "rounded-xl px-4 py-3 text-sm font-semibold transition",
                  isActive ? "bg-brand-50 text-brand-800" : "text-ink-soft hover:bg-paper",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button href={DOWNLOAD_URL} className="mt-3 w-full" size="md">
            <Download className="h-4 w-4" />
            {c.nav.download}
          </Button>
        </nav>
      </div>
    </header>
  );
}
