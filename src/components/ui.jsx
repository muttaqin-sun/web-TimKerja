import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { isExternal } from "../config";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const buttonVariants = {
  primary:
    "bg-brand-600 text-white shadow-[0_18px_32px_-16px_rgba(13,148,136,0.7)] hover:bg-brand-700",
  secondary: "bg-white text-ink ring-1 ring-line hover:bg-brand-50",
  dark: "bg-brand-950 text-white hover:bg-brand-900",
  light: "bg-white text-brand-900 hover:bg-brand-50",
  ghost: "text-ink hover:bg-brand-50",
  "outline-light": "text-white ring-1 ring-white/25 hover:bg-white/10",
};

const buttonSizes = {
  sm: "px-4 py-2 text-[0.8rem]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[0.95rem]",
};

export function Button({
  to,
  href,
  download,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98]",
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const external = isExternal(href);

  return (
    <a
      href={href}
      className={classes}
      download={download}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

export function ArrowLink({ to, href, children, className, light = false }) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 text-sm font-semibold transition",
    light ? "text-brand-200 hover:text-white" : "text-brand-700 hover:text-brand-900",
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...(isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {})}>
      {content}
    </a>
  );
}

export function Eyebrow({ children, tone = "light", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em]",
        tone === "dark"
          ? "bg-white/10 text-brand-100 ring-1 ring-white/15"
          : "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "left",
  tone = "light",
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-5 text-[1.85rem] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.7rem]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[1.05rem]",
            tone === "dark" ? "text-brand-100/75" : "text-ink-muted",
          )}
        >
          {desc}
        </p>
      )}
    </div>
  );
}

export function Reveal({ as: Tag = "div", delay = 0, className, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Accordion({ items, defaultOpen = 0, className }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("divide-y divide-line overflow-hidden rounded-[1.5rem] border border-line bg-white", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={`${baseId}-panel-${index}`}
              className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition hover:bg-brand-50/40 sm:px-7"
            >
              <span className="text-[0.95rem] font-semibold leading-snug sm:text-base">
                {item.q}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Plus
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                />
              </span>
            </button>
            <div
              id={`${baseId}-panel-${index}`}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-7 sm:text-[0.95rem]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Marquee({ children }) {
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track gap-3">{children}</div>
    </div>
  );
}

const avatarTones = [
  "bg-brand-600",
  "bg-logo",
  "bg-amber-500",
  "bg-rose-400",
  "bg-brand-800",
];

export function AvatarStack({ initials = [], extra, size = "h-8 w-8", className }) {
  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex -space-x-2.5">
        {initials.map((text, index) => (
          <span
            key={`${text}-${index}`}
            className={cn(
              "flex items-center justify-center rounded-full border-2 border-white text-[0.58rem] font-bold text-white",
              avatarTones[index % avatarTones.length],
              size,
            )}
          >
            {text}
          </span>
        ))}
      </div>
      {extra && <span className="ml-3 text-xs font-medium text-ink-muted">{extra}</span>}
    </div>
  );
}

export function CheckItem({ children, light = false }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          light ? "bg-brand-400/20 text-brand-200" : "bg-brand-100 text-brand-700",
        )}
      >
        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
          <path
            d="M3 8.5 6.2 11.7 13 4.9"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={cn("text-sm leading-relaxed", light ? "text-brand-100/80" : "text-ink-soft")}>
        {children}
      </span>
    </li>
  );
}
