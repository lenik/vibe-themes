import { Link } from "react-router-dom";
import Frame from "../components/Frame.jsx";
import guide from "../lib/guide.js";
import { shots } from "../lib/unsplash.js";
import { useLocale } from "../lib/i18n.jsx";
import { groupCopy } from "../lib/guide-i18n.js";

export default function Home() {
  const { t, locale } = useLocale();

  return (
    <div className="flex-1 bg-[color:var(--vibe-window-bg)]">
      <section className="relative min-h-[calc(100vh-3.5rem)] overflow-hidden">
        <img
          src={shots.studio}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, color-mix(in srgb, var(--vibe-window-bg) 88%, transparent) 0%, color-mix(in srgb, var(--vibe-window-bg) 55%, transparent) 42%, color-mix(in srgb, var(--vibe-window-bg) 18%, transparent) 100%)",
          }}
        />

        <div className="relative mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-[1200px] flex-col justify-end px-6 pb-16 pt-24 sm:justify-center sm:pb-24">
          <p className="fig-rise fig-label mb-3 vibe-action opacity-90">{t("home.eyebrow")}</p>
          <h1 className="fig-rise fig-rise-delay-1 max-w-[14ch] font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {t("home.title")}
          </h1>
          <p className="fig-rise fig-rise-delay-2 mt-5 max-w-[36rem] text-base leading-relaxed vibe-muted sm:text-lg">
            {t("home.lead")}
          </p>
          <div className="fig-rise fig-rise-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              to="/studio"
              className="rounded-lg px-5 py-2.5 text-sm font-medium vibe-interval vibe-shadow transition hover:opacity-95"
            >
              {t("home.cta.studio")}
            </Link>
            <Link
              to="/docs/group-persona"
              className="rounded-lg border border-[color:var(--vibe-border)] bg-[color:color-mix(in_srgb,var(--vibe-surface-bg)_80%,transparent)] px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition hover:vibe-selected"
            >
              {t("home.cta.catalog")}
            </Link>
          </div>
          <p className="fig-rise fig-rise-delay-3 mt-6 text-sm vibe-muted">
            {t("home.meta", {
              themes: guide.totals.themes,
              families: guide.totals.families,
              groups: guide.groupOrder.join(" · "),
            })}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-8 px-6 py-16 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="fig-label mb-2">{t("home.composition")}</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
            {t("home.roomsTitle")}
          </h2>
          <p className="mt-3 max-w-prose leading-relaxed vibe-muted">{t("home.roomsLead")}</p>
          <p className="mt-4 max-w-prose text-sm leading-relaxed vibe-muted">
            {t("home.languageLead")}{" "}
            <Link to="/docs/model" className="vibe-action hover:underline">
              {t("home.languageCta")}
            </Link>
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {guide.groups.map((g) => {
              const gCopy = groupCopy(locale, g);
              return (
              <li key={g.id} className="vibe-card p-4">
                <div className="text-sm font-semibold vibe-action">{gCopy.title}</div>
                <p className="mt-1 text-sm leading-snug vibe-muted">{gCopy.blurb}</p>
                <div className="mt-3 text-xs vibe-muted">
                  {t("home.familyMeta", { families: g.familyCount, themes: g.themeCount })}
                </div>
              </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <Frame title={t("home.artboard")}>
            <div className="relative aspect-[4/5] sm:aspect-[5/6]">
              <img src={shots.facade} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-5 pt-12 vibe-panel/95 border-t border-[color:color-mix(in_srgb,var(--vibe-border)_50%,transparent)] bg-[color:color-mix(in_srgb,var(--vibe-panel-bg)_92%,transparent)]">
                <div className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                  {t("home.quietTitle")}
                </div>
                <p className="mt-1 text-sm vibe-muted">{t("home.quietLead")}</p>
                <div className="mt-3 flex gap-2">
                  <span className="vibe-badge vibe-badge--interval">panel</span>
                  <span className="vibe-badge vibe-badge--action">action</span>
                </div>
              </div>
            </div>
          </Frame>
        </div>
      </section>
    </div>
  );
}
