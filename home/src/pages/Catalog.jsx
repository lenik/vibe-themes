import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import guide from "../lib/guide.js";
import SwatchRow from "../components/SwatchRow.jsx";
import { applyWebTheme } from "vibe-themes/web/browser";
import { useLocale } from "../lib/i18n.jsx";
import { familyCopy, groupCopy } from "../lib/guide-i18n.js";

export default function Catalog() {
  const { t, locale } = useLocale();
  const [query, setQuery] = useState("");
  const [scheme, setScheme] = useState("light");
  const [activeGroup, setActiveGroup] = useState(guide.groups[0]?.id || "persona");

  const active = useMemo(
    () => guide.groups.find((g) => g.id === activeGroup) || guide.groups[0],
    [activeGroup],
  );

  const families = useMemo(() => {
    if (!active) return [];
    const q = query.trim().toLowerCase();
    return active.families
      .map((family) => {
        const copy = familyCopy(locale, family);
        const variants = family.variants.filter((v) => {
          if (v.type !== scheme) return false;
          if (!q) return true;
          const hay =
            `${family.family} ${copy.label} ${copy.meaning || ""} ${v.label} ${v.id}`.toLowerCase();
          return hay.includes(q);
        });
        return variants.length ? { ...family, ...copy, variants } : null;
      })
      .filter(Boolean);
  }, [active, query, scheme, locale]);

  function preview(themeId) {
    applyWebTheme(document.documentElement, themeId);
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-1">
      <aside className="vibe-panel hidden w-52 shrink-0 border-r border-[color:var(--vibe-border)] p-3 md:block lg:w-56">
        <div className="fig-label mb-2 px-1">{t("catalog.groups")}</div>
        <nav className="space-y-0.5" aria-label="Theme groups">
          {guide.groups.map((g) => {
            const gCopy = groupCopy(locale, g);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={[
                  "flex w-full flex-col rounded-md px-2 py-2 text-left text-sm transition",
                  activeGroup === g.id
                    ? "vibe-selected vibe-action"
                    : "opacity-75 hover:vibe-selected hover:opacity-100",
                ].join(" ")}
              >
                <span className="font-medium">{gCopy.title}</span>
                <span className="text-[0.65rem] vibe-muted">
                  {t("catalog.familyMeta", { families: g.familyCount, themes: g.themeCount })}
                </span>
              </button>
            );
          })}
        </nav>
        <div className="mt-6 border-t border-[color:var(--vibe-border)] pt-4 px-1">
          <Link to="/docs/model" className="text-xs vibe-action hover:underline">
            {t("catalog.designModel")}
          </Link>
        </div>
      </aside>

      <div className="fig-canvas flex-1 overflow-auto">
        <div className="mx-auto max-w-[960px] px-4 py-8 sm:px-6">
          <header className="mb-6">
            <p className="fig-label mb-2">{t("catalog.title")}</p>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
              {(active && groupCopy(locale, active).title) || guide.title}
            </h1>
            <p className="mt-2 max-w-2xl leading-relaxed vibe-muted">
              {active ? groupCopy(locale, active).blurb : null}
            </p>
            <p className="mt-3 text-sm vibe-muted">
              {t("catalog.independent")}{" "}
              <Link to="/docs/model" className="vibe-action hover:underline">
                {t("catalog.readModel")}
              </Link>
              .
            </p>
            {active?.id === "country" ? (
              <p className="mt-2 text-sm vibe-muted">{guide.countryPolicy}</p>
            ) : null}
          </header>

          <div className="mb-3 flex gap-1 md:hidden" role="tablist" aria-label="Groups">
            {guide.groups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={[
                  "rounded-md px-2.5 py-1 text-xs",
                  activeGroup === g.id ? "vibe-selected vibe-action" : "opacity-70",
                ].join(" ")}
              >
                {groupCopy(locale, g).title}
              </button>
            ))}
          </div>

          <div className="vibe-panel mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-[color:var(--vibe-border)] p-2.5">
            <input
              className="vibe-input min-w-[10rem] flex-1"
              placeholder={t("catalog.search")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t("catalog.search")}
            />
            <div className="flex gap-1" role="group" aria-label={t("catalog.scheme")}>
              {[
                ["light", t("catalog.light")],
                ["dark", t("catalog.dark")],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScheme(id)}
                  className={[
                    "rounded-md px-3 py-1.5 text-sm",
                    scheme === id ? "vibe-selected vibe-action" : "opacity-70 hover:vibe-selected",
                  ].join(" ")}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {families.map((family) => {
              const primary = family.variants[0];
              return (
              <article key={family.family} className="vibe-card flex flex-col p-4">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {family.label || family.family}
                </h2>
                <p className="mt-1 text-sm leading-snug vibe-muted">{family.meaning}</p>
                <p className="mt-2 text-xs leading-snug vibe-muted">
                  {scheme === "light" ? family.light : family.dark}
                </p>
                <div className="mt-3 space-y-1.5">
                  {family.variants.map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center gap-2 rounded-lg border border-[color:color-mix(in_srgb,var(--vibe-border)_65%,transparent)] px-2 py-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => preview(v.id)}
                        className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left transition hover:opacity-90"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {family.label || v.label}
                          </div>
                          <div className="truncate text-[0.7rem] vibe-muted">{v.id}</div>
                        </div>
                        <SwatchRow swatches={v.swatches} compact />
                      </button>
                      <Link
                        to={`/docs/theme-${v.id}`}
                        className="shrink-0 text-[0.7rem] vibe-action hover:underline"
                      >
                        {t("catalog.doc")}
                      </Link>
                    </div>
                  ))}
                </div>
                {primary ? (
                  <Link
                    to={`/docs/theme-${primary.id}`}
                    className="mt-3 text-xs vibe-action hover:underline"
                  >
                    {t("catalog.openDoc")}
                  </Link>
                ) : null}
              </article>
              );
            })}
          </div>

          {!families.length ? (
            <p className="py-16 text-center vibe-muted">{t("catalog.empty")}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
