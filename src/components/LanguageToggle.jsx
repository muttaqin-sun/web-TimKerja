import { useLang } from "../i18n";
import { cn } from "./ui";

const options = [
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "en", label: "EN", name: "English" },
];

export function LanguageToggle({ tone = "light", className }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center rounded-full p-0.5 ring-1",
        tone === "dark" ? "bg-white/10 ring-white/15" : "bg-brand-50 ring-brand-100",
        className,
      )}
    >
      {options.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            aria-label={option.name}
            title={option.name}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.68rem] font-bold transition",
              active
                ? tone === "dark"
                  ? "bg-white text-brand-950 shadow-sm"
                  : "bg-white text-brand-800 shadow-sm"
                : tone === "dark"
                  ? "text-brand-100/60 hover:text-white"
                  : "text-brand-600/70 hover:text-brand-800",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
