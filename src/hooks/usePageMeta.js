import { useEffect } from "react";

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;

    const set = (selector, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    };

    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
  }, [title, description]);
}
