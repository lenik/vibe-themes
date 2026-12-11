import { Link } from "react-router-dom";
import Frame from "../components/Frame.jsx";
import { shots } from "../lib/unsplash.js";
import { useLocale } from "../lib/i18n.jsx";

export default function Studio() {
  const { t } = useLocale();

  const layers = [
    { id: "hero", label: t("studio.layer.hero"), hint: "1440 × 900" },
    { id: "product", label: t("studio.layer.product"), hint: "420 × 520" },
    { id: "editorial", label: t("studio.layer.editorial"), hint: "960 × 420" },
    { id: "form", label: t("studio.layer.form"), hint: "styleclasses" },
  ];

  const moodCards = [
    { src: shots.gallery, title: t("studio.card.gallery"), caption: t("studio.card.galleryCap") },
    { src: shots.paper, title: t("studio.card.paper"), caption: t("studio.card.paperCap") },
    { src: shots.night, title: t("studio.card.night"), caption: t("studio.card.nightCap") },
  ];

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-1">
      <aside className="vibe-panel hidden w-56 shrink-0 border-r border-[color:var(--vibe-border)] p-3 md:block">
        <div className="fig-label mb-2 px-1">{t("studio.pages")}</div>
        <ul className="space-y-0.5">
          {layers.map((layer, i) => (
            <li key={layer.id}>
              <a
                href={`#${layer.id}`}
                className={[
                  "flex items-center justify-between rounded-md px-2 py-1.5 text-sm",
                  i === 0 ? "vibe-selected" : "opacity-75 hover:vibe-selected hover:opacity-100",
                ].join(" ")}
              >
                <span>{layer.label}</span>
                <span className="text-[0.65rem] vibe-muted">{layer.hint}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-[color:var(--vibe-border)] pt-4">
          <div className="fig-label mb-2 px-1">{t("studio.inspect")}</div>
          <div className="space-y-2 px-1 text-xs vibe-muted">
            <div className="flex justify-between gap-2">
              <span>{t("studio.fill")}</span>
              <code className="vibe-action">--vibe-window-bg</code>
            </div>
            <div className="flex justify-between gap-2">
              <span>{t("studio.accent")}</span>
              <code className="vibe-action">--vibe-action-fg</code>
            </div>
            <div className="flex justify-between gap-2">
              <span>{t("studio.panel")}</span>
              <code className="vibe-action">--vibe-panel-bg</code>
            </div>
          </div>
          <Link to="/demo/controls" className="mt-4 inline-flex text-xs vibe-action hover:underline">
            {t("studio.openDemo")}
          </Link>
        </div>
      </aside>

      <div className="fig-canvas flex-1 overflow-auto">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 py-10 sm:px-8">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="fig-label mb-1">{t("studio.board")}</p>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
                {t("studio.title")}
              </h1>
              <p className="mt-1 max-w-xl text-sm vibe-muted">{t("studio.lead")}</p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="vibe-badge vibe-badge--today">100%</span>
              <span className="vibe-badge vibe-badge--interval">Desktop</span>
            </div>
          </header>

          <div id="hero" className="fig-rise">
            <Frame title={t("studio.heroFrame")} size="xl">
              <div className="relative aspect-[16/10]">
                <img src={shots.desk} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, color-mix(in srgb, var(--vibe-window-bg) 90%, transparent) 0%, color-mix(in srgb, var(--vibe-window-bg) 35%, transparent) 55%, transparent 100%)",
                  }}
                />
                <div className="relative flex h-full max-w-lg flex-col justify-end p-8 sm:p-10">
                  <p className="fig-label vibe-action">Vibe Themes</p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight">
                    {t("studio.heroTitle")}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed vibe-muted">{t("studio.heroLead")}</p>
                  <div className="mt-5 flex gap-2">
                    <button type="button" className="rounded-md px-4 py-2 text-sm vibe-interval">
                      {t("studio.primary")}
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-[color:var(--vibe-border)] px-4 py-2 text-sm vibe-panel"
                    >
                      {t("studio.secondary")}
                    </button>
                  </div>
                </div>
              </div>
            </Frame>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div id="product" className="fig-rise fig-rise-delay-1">
              <Frame title={t("studio.productFrame")} size="sm">
                <div className="vibe-card overflow-hidden rounded-none border-0 shadow-none">
                  <div className="relative aspect-[4/3]">
                    <img
                      src={shots.materials}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                        {t("studio.materialTitle")}
                      </h3>
                      <span className="vibe-badge vibe-badge--modified">WIP</span>
                    </div>
                    <p className="text-sm vibe-muted">{t("studio.materialLead")}</p>
                    <blockquote className="vibe-quote text-sm">
                      {t("studio.quote")}
                      <cite>{t("studio.quoteCite")}</cite>
                    </blockquote>
                    <div className="vibe-rating" aria-label="Rating 4 of 5">
                      <span className="vibe-rating__label">{t("studio.tone")}</span>
                      <span className="vibe-rating__track">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span
                            key={n}
                            className={`vibe-rating__mark ${n <= 4 ? "is-on" : ""}`}
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              </Frame>
            </div>

            <div className="flex flex-col gap-8">
              <div id="editorial" className="fig-rise fig-rise-delay-2">
                <Frame title={t("studio.editorialFrame")} size="lg">
                  <div className="grid sm:grid-cols-2">
                    <div className="relative min-h-[220px]">
                      <img
                        src={shots.editorial}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                    <div className="vibe-panel flex flex-col justify-center gap-3 p-6">
                      <p className="vibe-weekday">{t("studio.feature")}</p>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                        {t("studio.festivalTitle")}
                      </h3>
                      <p className="text-sm leading-relaxed vibe-muted">{t("studio.festivalLead")}</p>
                      <Link to="/docs/group-festival" className="text-sm vibe-action hover:underline">
                        {t("studio.viewFestival")}
                      </Link>
                    </div>
                  </div>
                </Frame>
              </div>

              <div id="form" className="fig-rise fig-rise-delay-3">
                <Frame title={t("studio.formFrame")} size="lg">
                  <form
                    className="vibe-panel grid gap-4 p-6 sm:grid-cols-2"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <label className="block text-sm">
                      <span className="vibe-muted">{t("studio.project")}</span>
                      <input className="vibe-input mt-1 w-full" defaultValue="Persona Study" />
                    </label>
                    <label className="block text-sm">
                      <span className="vibe-muted">{t("studio.owner")}</span>
                      <select className="vibe-select mt-1 w-full" defaultValue="design">
                        <option value="design">{t("studio.design")}</option>
                        <option value="eng">{t("studio.eng")}</option>
                      </select>
                    </label>
                    <label className="block text-sm sm:col-span-2">
                      <span className="vibe-muted">{t("studio.notes")}</span>
                      <textarea
                        className="vibe-textarea mt-1 w-full"
                        rows={3}
                        defaultValue={t("studio.notesDefault")}
                      />
                    </label>
                    <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
                      <button type="submit" className="rounded-md px-4 py-2 text-sm vibe-interval">
                        {t("studio.save")}
                      </button>
                      <span className="vibe-badge vibe-badge--untracked">{t("studio.unsaved")}</span>
                      <span className="vibe-field-hint">{t("studio.fieldHint")}</span>
                    </div>
                  </form>
                </Frame>
              </div>
            </div>
          </div>

          <div className="fig-rise grid gap-6 pb-8 md:grid-cols-3">
            {moodCards.map((card) => (
              <Frame key={card.title} title={card.title} size="sm">
                <div className="relative aspect-[5/4]">
                  <img src={card.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <div
                    className="absolute inset-x-0 bottom-0 p-4"
                    style={{
                      background:
                        "linear-gradient(to top, color-mix(in srgb, var(--vibe-window-bg) 88%, transparent), transparent)",
                    }}
                  >
                    <div className="text-sm font-medium">{card.title}</div>
                    <div className="text-xs vibe-muted">{card.caption}</div>
                  </div>
                </div>
              </Frame>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
