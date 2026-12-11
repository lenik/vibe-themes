import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { icons } from "vibe-themes/web/icons-data.mjs";
import docs from "../data/docs.json";
import guide from "../lib/guide.js";
import { useLocale } from "../lib/i18n.jsx";
import { familyCopy, groupCopy } from "../lib/guide-i18n.js";
import SwatchRow from "../components/SwatchRow.jsx";
import lookfeelIndex from "../data/lookfeel.json";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ThemeIcon({ themeId, size = 16 }) {
  const data = icons[themeId];
  if (!data?.mark) {
    return (
      <span
        className="inline-block shrink-0 rounded-sm"
        style={{ width: size, height: size, background: "var(--vibe-interval-bg)" }}
        aria-hidden
      />
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 opacity-90"
      aria-hidden
      dangerouslySetInnerHTML={{ __html: data.mark }}
    />
  );
}

const ICON_SUN = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
const ICON_MOON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
const ICON_LIST = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
  </svg>
);
const ICON_GRID = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
);

function themeDisplayName(label, type) {
  const scheme = type === "dark" ? "Dark" : "Light";
  return `${label} (${scheme})`;
}

function stripSchemePrefix(text) {
  return String(text || "")
    .trim()
    .replace(/^(浅色：|深色：|Light:\s*|Dark:\s*)/i, "");
}

/** One literary essay — this theme as a whole (not family + light/dark qualifier). */
function themeHtml(page, locale) {
  const family = guide.groups
    .flatMap((g) => g.families)
    .find((f) => f.variants.some((v) => v.id === page.themeId));
  if (!family) return page.html;
  const copy = familyCopy(locale, family);
  const label = copy.label || family.family;
  const title = themeDisplayName(label, page.type);
  const essay = stripSchemePrefix(
    (page.type === "dark" ? copy.dark : copy.light) || copy.meaning || "",
  );

  const paragraphs = essay
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n");

  return [`<h1>${escapeHtml(title)}</h1>`, paragraphs].join("\n");
}

function LookfeelDiv({ themeId, meta }) {
  const { t } = useLocale();
  const [html, setHtml] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setHtml("");
    setError(false);
    fetch(`/lookfeel-div/${encodeURIComponent(themeId)}.html`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then((text) => {
        if (!cancelled) setHtml(text);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [themeId]);

  useEffect(() => {
    if (!meta?.fonts) return undefined;
    const id = `lookfeel-font-${themeId}`;
    let link = document.getElementById(id);
    if (!link) {
      link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    link.href = `https://fonts.googleapis.com/css2?family=${meta.fonts}&display=swap`;
    return undefined;
  }, [themeId, meta?.fonts]);

  if (error) {
    return (
      <p className="mt-12 text-sm vibe-muted" role="status">
        {t("docs.lookfeelMissing")}
      </p>
    );
  }
  if (!html) {
    return (
      <p className="mt-12 text-sm vibe-muted" aria-live="polite">
        {t("docs.compositeLoading")}
      </p>
    );
  }

  const fontStyle = meta?.fontVars ? `:root{${meta.fontVars}}` : "";

  // Raw insert at page bottom — not a Docs card / framed section.
  return (
    <div className="mt-14 lookfeel-embed" data-lookfeel-div={themeId}>
      {fontStyle ? <style>{fontStyle}</style> : null}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

function GroupCatalog({ groupId, scheme }) {
  const { t, locale } = useLocale();
  const group = guide.groups.find((g) => g.id === groupId);
  if (!group) return null;
  const gCopy = groupCopy(locale, group);

  const families = group.families
    .map((family) => {
      const copy = familyCopy(locale, family);
      const variants = family.variants.filter((v) => v.type === scheme);
      return variants.length ? { ...family, ...copy, variants } : null;
    })
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-[960px] px-4 py-8 sm:px-6">
      <header className="mb-6">
        <p className="fig-label mb-2">{t("docs.nav.themes")}</p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
          {gCopy.title}
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed vibe-muted">{gCopy.blurb}</p>
        <p className="mt-3 text-sm vibe-muted">{t("catalog.independent")}</p>
        {group.id === "country" ? (
          <p className="mt-2 text-sm vibe-muted">{guide.countryPolicy}</p>
        ) : null}
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {families.map((family) => {
          const primary = family.variants[0];
          return (
            <article key={family.family} className="vibe-card flex flex-col p-4">
              <div className="flex items-start gap-2">
                {primary ? <ThemeIcon themeId={primary.id} size={20} /> : null}
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {family.label || family.family}
                </h2>
              </div>
              <p className="mt-1 text-sm leading-snug vibe-muted">
                {(() => {
                  const blurb =
                    (scheme === "light" ? family.light : family.dark) || family.meaning || "";
                  return blurb.length > 220 ? `${blurb.slice(0, 219)}…` : blurb;
                })()}
              </p>
              <div className="mt-3 space-y-1.5">
                {family.variants.map((v) => (
                  <Link
                    key={v.id}
                    to={`/docs/theme-${v.id}`}
                    className="flex items-center gap-2 rounded-lg border border-[color:color-mix(in_srgb,var(--vibe-border)_65%,transparent)] px-2 py-1.5 transition hover:opacity-90"
                  >
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <ThemeIcon themeId={v.id} size={16} />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{family.label || v.label}</div>
                          <div className="truncate text-[0.7rem] vibe-muted">{v.id}</div>
                        </div>
                      </div>
                      <SwatchRow swatches={v.swatches} compact />
                    </div>
                  </Link>
                ))}
              </div>
              {primary ? (
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  <Link to={`/docs/theme-${primary.id}`} className="vibe-action hover:underline">
                    {t("catalog.openDoc")}
                  </Link>
                  <a
                    href={`/lookfeel/${primary.id}.html`}
                    target="_blank"
                    rel="noreferrer"
                    className="vibe-action hover:underline"
                  >
                    {t("docs.openLookfeel")}
                  </a>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      {!families.length ? (
        <p className="py-16 text-center vibe-muted">{t("catalog.empty")}</p>
      ) : null}
    </div>
  );
}

export default function Docs() {
  const { t, locale } = useLocale();
  const { docId } = useParams();
  const [themeQuery, setThemeQuery] = useState("");
  const [scheme, setScheme] = useState("light");
  const [viewMode, setViewMode] = useState(/** @type {"list"|"icon"} */ ("list"));

  const designPages = useMemo(
    () =>
      (docs.pages || [])
        .filter(
          (p) =>
            p.section === "design" &&
            p.id !== "theme-language" &&
            p.id !== "README" &&
            String(p.path || "").startsWith("design/"),
        )
        .sort((a, b) => (a.order || 0) - (b.order || 0)),
    [],
  );

  const page = useMemo(() => {
    if (docId) {
      if (docId === "theme-language") return null;
      return docs.pages.find((p) => p.id === docId) || null;
    }
    return designPages[0] || docs.pages[0] || null;
  }, [docId, designPages]);

  const groupViewId = useMemo(() => {
    if (!docId) return null;
    if (docId.startsWith("group-")) return docId.replace(/^group-/, "");
    const gPage = docs.pages.find((p) => p.id === docId && p.section === "groups");
    if (gPage?.group) return gPage.group;
    const match = guide.groups.find((g) => docId === `group-${g.id}` || docId === g.id);
    return match?.id || null;
  }, [docId]);

  const themePagesByGroup = useMemo(() => {
    const q = themeQuery.trim().toLowerCase();
    return guide.groups.map((g) => {
      const gCopy = groupCopy(locale, g);
      const themes = g.families.flatMap((f) => {
        const copy = familyCopy(locale, f);
        return f.variants
          .filter((v) => v.type === scheme)
          .map((v) => ({
            id: `theme-${v.id}`,
            themeId: v.id,
            type: v.type,
            label: copy.label || f.family,
            family: f.family,
          }))
          .filter((item) => {
            if (!q) return true;
            const hay = `${item.label} ${item.family} ${item.themeId}`.toLowerCase();
            return hay.includes(q);
          });
      });
      return { id: g.id, title: gCopy.title, themes };
    });
  }, [locale, scheme, themeQuery]);

  const html = useMemo(() => {
    if (!page || groupViewId) return "";
    if (page.themeId) return themeHtml(page, locale);
    return page.html;
  }, [page, locale, groupViewId]);

  const activeThemeId = page?.themeId || null;

  if (!page && !groupViewId) {
    return <Navigate to={`/docs/${designPages[0]?.id || "model"}`} replace />;
  }
  if (!docId) {
    return <Navigate to={`/docs/${page?.id || designPages[0]?.id || "model"}`} replace />;
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-1">
      <aside className="vibe-panel hidden w-[17.5rem] shrink-0 overflow-auto border-r border-[color:var(--vibe-border)] p-3 lg:block">
        <div className="mb-5">
          <div className="fig-label mb-1.5 px-1">{t("docs.nav.design")}</div>
          <nav className="space-y-0.5" aria-label={t("docs.nav.design")}>
            {designPages.map((p) => (
              <Link
                key={p.id}
                to={`/docs/${p.id}`}
                className={[
                  "block rounded-md px-2 py-1 text-sm",
                  page?.id === p.id && !groupViewId
                    ? "vibe-selected vibe-action"
                    : "opacity-75 hover:vibe-selected hover:opacity-100",
                ].join(" ")}
              >
                {p.title}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <div className="fig-label mb-1.5 px-1">{t("docs.nav.themes")}</div>
          <div className="mb-2 space-y-1.5">
            <input
              className="vibe-input w-full text-xs"
              placeholder={t("docs.filterThemes")}
              value={themeQuery}
              onChange={(e) => setThemeQuery(e.target.value)}
              aria-label={t("docs.filterThemes")}
            />
            <div className="flex gap-1" role="group" aria-label={t("docs.themeToolbar")}>
              <button
                type="button"
                title={scheme === "light" ? t("catalog.light") : t("catalog.dark")}
                onClick={() => setScheme((s) => (s === "light" ? "dark" : "light"))}
                className="vibe-selected vibe-action grid h-8 flex-1 place-items-center rounded-md"
                aria-label={t("catalog.scheme")}
              >
                {scheme === "light" ? ICON_SUN : ICON_MOON}
              </button>
              <button
                type="button"
                title={viewMode === "list" ? t("docs.viewList") : t("docs.viewIcon")}
                onClick={() => setViewMode((m) => (m === "list" ? "icon" : "list"))}
                className="grid h-8 flex-1 place-items-center rounded-md opacity-80 hover:vibe-selected"
                aria-label={t("docs.viewMode")}
              >
                {viewMode === "list" ? ICON_LIST : ICON_GRID}
              </button>
            </div>
          </div>

          <div className="max-h-[62vh] space-y-3 overflow-auto pr-0.5">
            {themePagesByGroup.map((g) => {
              if (!g.themes.length && themeQuery) return null;
              const groupActive = groupViewId === g.id;
              return (
                <div key={g.id}>
                  <Link
                    to={`/docs/group-${g.id}`}
                    className={[
                      "mb-1 flex items-center justify-between rounded-md px-1 py-1 text-[0.65rem] font-semibold uppercase tracking-wide transition",
                      groupActive
                        ? "vibe-selected vibe-action"
                        : "vibe-muted hover:vibe-selected hover:opacity-100",
                    ].join(" ")}
                  >
                    <span>{g.title}</span>
                    <span className="normal-case tracking-normal opacity-70">{g.themes.length}</span>
                  </Link>

                  {viewMode === "icon" ? (
                    <div className="grid grid-cols-5 gap-1">
                      {g.themes.map((item) => (
                        <Link
                          key={item.id}
                          to={`/docs/${item.id}`}
                          title={item.label}
                          className={[
                            "grid aspect-square place-items-center rounded-md",
                            activeThemeId === item.themeId
                              ? "vibe-selected vibe-action"
                              : "opacity-75 hover:vibe-selected hover:opacity-100",
                          ].join(" ")}
                        >
                          <ThemeIcon themeId={item.themeId} size={18} />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <nav className="space-y-0.5" aria-label={g.title}>
                      {g.themes.map((item) => (
                        <Link
                          key={item.id}
                          to={`/docs/${item.id}`}
                          className={[
                            "flex items-center gap-2 rounded-md px-2 py-1 text-sm",
                            activeThemeId === item.themeId
                              ? "vibe-selected vibe-action"
                              : "opacity-75 hover:vibe-selected hover:opacity-100",
                          ].join(" ")}
                        >
                          <ThemeIcon themeId={item.themeId} size={15} />
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        </Link>
                      ))}
                    </nav>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="fig-canvas flex-1 overflow-auto">
        {groupViewId ? (
          <GroupCatalog groupId={groupViewId} scheme={scheme} />
        ) : (
          <article className="docs-article mx-auto max-w-[44rem] px-4 py-8 sm:px-6">
            <p className="fig-label mb-2">
              {page?.section === "themes" ? t("docs.nav.themes") : t("docs.nav.design")}
            </p>
            <div className="docs-prose" dangerouslySetInnerHTML={{ __html: html }} />
            {page?.themeId ? (
              <p className="mt-8 text-sm vibe-muted">
                {t("docs.orSwitcher")} <code>{page.themeId}</code>
              </p>
            ) : null}
            {page?.themeId ? (
              <LookfeelDiv
                themeId={page.themeId}
                meta={lookfeelIndex.themes?.[page.themeId] || null}
              />
            ) : null}
          </article>
        )}
      </div>
    </div>
  );
}
