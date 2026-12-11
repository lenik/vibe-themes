import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { applySwitcherLocale, startThemeSwitcher } from "../lib/theme.js";
import { useLocale } from "../lib/i18n.jsx";
import BrandMark from "./BrandMark.jsx";
import LocaleSwitcher from "./LocaleSwitcher.jsx";

const NAV = [
  { to: "/", key: "nav.home", end: true },
  { to: "/studio", key: "nav.studio" },
  { to: "/docs", key: "nav.docs" },
  { to: "/demo", key: "nav.demo" },
];

export default function Shell() {
  const location = useLocation();
  const { t, locale } = useLocale();

  useEffect(() => {
    startThemeSwitcher(undefined, locale);
  }, []);

  useEffect(() => {
    applySwitcherLocale(locale);
  }, [locale]);

  const pageHint = location.pathname.startsWith("/demo")
    ? t("hint.demo")
    : location.pathname.startsWith("/docs")
      ? t("hint.docs")
      : location.pathname.startsWith("/studio")
        ? t("hint.studio")
        : t("hint.home");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="vibe-panel sticky top-0 z-40 border-b border-[color:var(--vibe-border)] px-3 py-2 shadow-[0_8px_24px_color-mix(in_srgb,var(--vibe-window-shadow)_16%,transparent)]">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3">
          <div className="flex min-w-[9rem] items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center text-[color:var(--vibe-action-fg)]" aria-hidden>
              <BrandMark className="h-7 w-7" />
            </span>
            <div className="leading-tight">
              <div className="font-[family-name:var(--font-display)] text-[0.95rem] font-semibold tracking-tight">
                Vibe Themes
              </div>
              <div className="fig-label">{pageHint}</div>
            </div>
          </div>

          <nav className="flex flex-1 flex-wrap gap-0.5" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    "rounded-md px-3 py-1.5 text-sm transition",
                    isActive
                      ? "vibe-selected vibe-action shadow-[inset_0_-2px_0_var(--vibe-action-fg)]"
                      : "opacity-70 hover:vibe-selected hover:opacity-100",
                  ].join(" ")
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <Outlet />
      <LocaleSwitcher />
    </div>
  );
}
