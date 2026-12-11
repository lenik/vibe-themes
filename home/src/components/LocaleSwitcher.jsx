import { useEffect, useRef, useState } from "react";
import { useLocale } from "../lib/i18n.jsx";

/**
 * Fixed FAB left of the theme switcher — opens a multi-locale menu.
 */
export default function LocaleSwitcher() {
  const { locale, setLocale, t, locales } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(/** @type {Node} */ (e.target))) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = locales.find((l) => l.id === locale) || locales[0];
  const short =
    locale === "zh" ? "中" : locale === "ja" ? "日" : "EN";

  return (
    <div className="vibe-locale-switcher" ref={rootRef}>
      <button
        type="button"
        className="vibe-locale-switcher__fab"
        aria-label={t("locale.aria")}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={t(current.labelKey)}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="vibe-locale-switcher__code">{short}</span>
      </button>
      {open ? (
        <ul className="vibe-locale-switcher__menu" role="listbox" aria-label={t("locale.aria")}>
          {locales.map((l) => (
            <li key={l.id} role="option" aria-selected={l.id === locale}>
              <button
                type="button"
                className={[
                  "vibe-locale-switcher__option",
                  l.id === locale ? "is-active" : "",
                ].join(" ")}
                onClick={() => {
                  setLocale(l.id);
                  setOpen(false);
                }}
              >
                {t(l.labelKey)}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
