import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content } from "./data/content";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "id";
    const saved = window.localStorage.getItem("timkerja-lang");
    return saved === "en" || saved === "id" ? saved : "id";
  });

  useEffect(() => {
    window.localStorage.setItem("timkerja-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      c: content[lang],
      toggle: () => setLang((current) => (current === "id" ? "en" : "id")),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
