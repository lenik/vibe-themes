import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { mountDemo, SCENE_IDS } from "../demo/runtime.js";
import { useLocale } from "../lib/i18n.jsx";
import "../styles/lab.css";

export default function Demo() {
  const { t, locale } = useLocale();
  const { scene: sceneParam } = useParams();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const apiRef = useRef(null);
  const [error, setError] = useState(null);
  const [ready, setReady] = useState(false);
  const sceneId = SCENE_IDS.includes(sceneParam) ? sceneParam : "portal";

  const labels = {
    portal: t("demo.portal"),
    controls: t("demo.controls"),
    desktop: t("demo.desktop"),
    editor: t("demo.editor"),
    prefs: t("demo.prefs"),
    erp: t("demo.erp"),
    statistics: t("demo.statistics"),
  };

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return undefined;

    let cancelled = false;
    const api = mountDemo(main, {
      locale,
      onNavigate: (scene) => {
        navigate(`/demo/${scene}`, { replace: false });
      },
    });
    apiRef.current = api;

    (async () => {
      try {
        await api.showScene(sceneId);
        if (!cancelled) {
          setReady(true);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err?.message || String(err));
      }
    })();

    return () => {
      cancelled = true;
      api.destroy();
      apiRef.current = null;
    };
    // locale applied via setLocale — avoid remounting the whole demo
  }, [navigate, sceneId]);

  useEffect(() => {
    apiRef.current?.setLocale?.(locale);
  }, [locale]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-1 flex-col">
      <div className="vibe-panel border-b border-[color:var(--vibe-border)] px-3 py-2">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2">
          <span className="fig-label mr-2">{t("demo.scenes")}</span>
          <nav className="flex flex-wrap gap-0.5" aria-label="Demo scenarios">
            {SCENE_IDS.map((id) => (
              <NavLink
                key={id}
                to={`/demo/${id}`}
                className={({ isActive }) =>
                  ["demo-tab", (isActive || (!sceneParam && id === "portal")) && "is-active"]
                    .filter(Boolean)
                    .join(" ")
                }
              >
                {labels[id] || id}
              </NavLink>
            ))}
          </nav>
          {!ready && !error ? <span className="text-xs vibe-muted">{t("demo.loading")}</span> : null}
          {error ? <span className="text-xs vibe-git-deleted">{error}</span> : null}
        </div>
      </div>
      <main ref={mainRef} className="demo-main flex-1" id="demo-main" />
    </div>
  );
}
