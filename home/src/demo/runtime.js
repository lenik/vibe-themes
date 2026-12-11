import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { applyPortalLocale } from "./portal-i18n.js";

gsap.registerPlugin(ScrollTrigger);

const SCENE_IDS = [
  "portal",
  "controls",
  "desktop",
  "editor",
  "prefs",
  "erp",
  "statistics",
];

const STUDY_SECTIONS = {
  "ps-study": "today",
  "ps-today": "today",
  "ps-exams": "exams",
  "ps-log": "log",
};

const DEPT_SECTIONS = {
  "ps-departments": "seminars",
  "dept-residence": "residence",
  "dept-pane-residence": "residence",
  "dept-archives": "archives",
  "dept-seminars": "seminars",
  "dept-field": "field",
  "dept-pane-field": "field",
  "dept-exams": "exams",
  "dept-tutoring": "tutoring",
  "dept-media": "media",
  "dept-night": "night",
  "dept-pane-night": "night",
  "ps-night": "night",
};

const DEPT_SCROLL = {
  "dept-residence": "ps-personas",
  "dept-pane-residence": "ps-departments",
  "dept-archives": "ps-departments",
  "dept-seminars": "ps-departments",
  "ps-departments": "ps-departments",
  "dept-field": "dept-field",
  "dept-pane-field": "ps-departments",
  "dept-exams": "ps-departments",
  "dept-tutoring": "ps-departments",
  "dept-media": "ps-departments",
  "dept-night": "ps-night",
  "dept-pane-night": "ps-departments",
  "ps-night": "ps-night",
};

function activateStudyTab(root, tabId) {
  const study = root.querySelector("#ps-study");
  if (!study || !tabId) return;
  study.dataset.studyTab = tabId;
  for (const btn of study.querySelectorAll(".ps-study-tabs [data-study-tab]")) {
    const on = btn.dataset.studyTab === tabId;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  }
  for (const panel of study.querySelectorAll("[data-study-panel]")) {
    const on = panel.dataset.studyPanel === tabId;
    panel.classList.toggle("is-active", on);
    panel.hidden = !on;
  }
}

function activateDeptTab(root, tabId) {
  const depts = root.querySelector("#ps-departments");
  if (!depts || !tabId) return;
  depts.dataset.deptTab = tabId;
  for (const btn of depts.querySelectorAll(".ps-dept-tabs [data-dept-tab]")) {
    const on = btn.dataset.deptTab === tabId;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  }
  for (const panel of depts.querySelectorAll("[data-dept-panel]")) {
    const on = panel.dataset.deptPanel === tabId;
    panel.classList.toggle("is-active", on);
    panel.hidden = !on;
  }
}

const atmosCleanups = new WeakMap();
const reducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function sizeAtmosphere(atmos) {
  const pin = atmos.closest("[data-atmos-pin]");
  const track = atmos.closest("[data-atmos-track]");
  const viewport = atmos.querySelector(".ps-atmos-viewport");
  const shift = atmos.querySelector("[data-atmos-shift]");
  if (!viewport || !shift) return null;

  const vh = Math.max(30, Number(atmos.dataset.atmosVh) || 50);
  atmos.style.setProperty("--ps-atmos-vh", `${vh}vh`);
  viewport.style.height = "";
  viewport.style.overflow = "hidden";
  if (track) track.style.removeProperty("height");
  void atmos.offsetHeight;
  return { pin, track, viewport, shift, viewH: viewport.clientHeight, vh };
}

function atmosOverflow(viewport, shift) {
  return Math.max(0, shift.scrollHeight - viewport.clientHeight);
}

function wireOneAtmosphere(atmos) {
  atmosCleanups.get(atmos)?.();
  let tween = null;
  let gen = 0;

  const killTween = () => {
    tween?.scrollTrigger?.kill();
    tween?.kill();
    tween = null;
  };

  const clearSurface = () => {
    atmos.classList.remove("is-locked", "is-scrubbing");
  };

  const rebuild = () => {
    killTween();
    clearSurface();
    if (atmos.closest("[hidden]") || atmos.offsetParent === null) return;

    const model = sizeAtmosphere(atmos);
    if (!model) return;
    gsap.set(model.shift, { y: 0 });
    const overflow = atmosOverflow(model.viewport, model.shift);

    if (reducedMotion() || overflow <= 1) {
      if (reducedMotion()) {
        atmos.style.setProperty("--ps-atmos-vh", "auto");
        model.viewport.style.overflow = "auto";
        model.viewport.style.maxHeight = "50vh";
      }
      return;
    }

    const pinTarget = model.pin;
    if (!pinTarget) return;

    const myGen = ++gen;
    tween = gsap.fromTo(
      model.shift,
      { y: 0 },
      {
        y: -overflow,
        ease: "none",
        scrollTrigger: {
          trigger: atmos,
          pin: pinTarget,
          pinSpacing: true,
          scrub: true,
          start: "center center",
          end: () => `+=${overflow}`,
          onEnter: () => atmos.classList.add("is-locked"),
          onEnterBack: () => atmos.classList.add("is-locked"),
          onLeave: () => atmos.classList.remove("is-locked"),
          onLeaveBack: () => atmos.classList.remove("is-locked"),
          onUpdate: (self) => {
            if (myGen !== gen) return;
            atmos.classList.toggle("is-scrubbing", self.progress > 0 && self.progress < 1);
          },
        },
      },
    );
  };

  rebuild();
  const onResize = () => {
    clearTimeout(atmos._resizeTimer);
    atmos._resizeTimer = setTimeout(rebuild, 120);
  };
  window.addEventListener("resize", onResize);
  atmosCleanups.set(atmos, () => {
    gen += 1;
    killTween();
    clearSurface();
    window.removeEventListener("resize", onResize);
  });
}

function wireAtmosphereScroll(root) {
  const nodes = root.matches?.("[data-atmos]") ? [root] : [...root.querySelectorAll("[data-atmos]")];
  for (const atmos of nodes) wireOneAtmosphere(atmos);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function refreshAtmosphereScroll() {
  ScrollTrigger.refresh();
}

function wireViewSwitchers(root, { onSection } = {}) {
  for (const group of root.querySelectorAll(".view-switch")) {
    if (group.dataset.wired) continue;
    group.dataset.wired = "1";
    if (group.classList.contains("ps-study-tabs")) {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-study-tab]");
        if (!btn || !group.contains(btn)) return;
        const tab = btn.dataset.studyTab;
        if (!tab) return;
        activateStudyTab(root, tab);
        onSection?.(tab === "today" ? "ps-today" : `ps-${tab}`);
      });
      continue;
    }
    if (group.classList.contains("ps-dept-tabs")) {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-dept-tab]");
        if (!btn || !group.contains(btn)) return;
        const tab = btn.dataset.deptTab;
        if (!tab) return;
        activateDeptTab(root, tab);
        onSection?.(`dept-pane-${tab}`);
      });
      continue;
    }
    const targetSel = group.getAttribute("data-view-target");
    const target = targetSel ? root.querySelector(targetSel) : null;
    if (!target) continue;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest(".view-switch__btn");
      if (!btn || !group.contains(btn)) return;
      const view = btn.dataset.view;
      if (!view) return;
      for (const b of group.querySelectorAll(".view-switch__btn")) {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      }
      target.dataset.view = view;
      const atmos = target.closest("[data-atmos]");
      if (atmos) {
        requestAnimationFrame(() => {
          wireOneAtmosphere(atmos);
          refreshAtmosphereScroll();
        });
      }
    });
  }
}

function isJsonResponse(res) {
  const ctype = res.headers.get("content-type") || "";
  return ctype.includes("application/json") || ctype.includes("+json");
}

async function loadSceneHtml(id) {
  const base = import.meta.env.BASE_URL || "/";
  const manifestRes = await fetch(`${base}scenes/${id}/manifest.json`, { cache: "no-cache" });
  // SPA hosts often 200 HTML for missing paths — require a real JSON content-type.
  if (manifestRes.ok && isJsonResponse(manifestRes)) {
    const manifest = await manifestRes.json();
    const parts = Array.isArray(manifest?.parts) ? manifest.parts : [];
    if (!parts.length) throw new Error(`Scene ${id} manifest has no parts`);
    const chunks = await Promise.all(
      parts.map(async (name) => {
        const res = await fetch(`${base}scenes/${id}/${name}`, { cache: "no-cache" });
        if (!res.ok) throw new Error(`Failed to load scene part ${id}/${name}: ${res.status}`);
        return res.text();
      }),
    );
    return chunks.join("");
  }

  const res = await fetch(`${base}scenes/${id}.html`, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Failed to load scene ${id}: ${res.status}`);
  const html = await res.text();
  if (html.trimStart().toLowerCase().startsWith("<!doctype html>")) {
    throw new Error(`Scene ${id}.html missing (got SPA fallback)`);
  }
  return html;
}

/**
 * Mount the styleclass demo into a main element.
 * @returns {{ showScene: Function, destroy: Function, SCENE_IDS: string[] }}
 */
export function mountDemo(main, { onNavigate, locale = "en" } = {}) {
  const loaded = new Map();
  let currentScene = null;
  let routeGen = 0;
  let destroyed = false;
  let currentLocale = locale;

  async function ensureScene(id) {
    if (loaded.has(id)) return loaded.get(id);
    const html = await loadSceneHtml(id);
    if (destroyed) return null;
    const section = document.createElement("section");
    section.className = "demo-scene";
    section.id = `scene-${id}`;
    section.setAttribute("role", "tabpanel");
    section.hidden = true;
    section.innerHTML = html;
    main.appendChild(section);
    wireViewSwitchers(section, {
      onSection: (sectionId) => onNavigate?.(id, sectionId),
    });
    if (id === "portal") applyPortalLocale(section, currentLocale);
    loaded.set(id, section);
    return section;
  }

  async function showScene(id, { section = null } = {}) {
    if (!SCENE_IDS.includes(id)) id = SCENE_IDS[0];
    const gen = ++routeGen;
    const panel = await ensureScene(id);
    if (destroyed) throw new Error("Demo unmounted during scene load");
    if (gen !== routeGen) return;
    if (!panel) throw new Error(`Scene panel missing for ${id}`);

    for (const [sid, el] of loaded) {
      const on = sid === id;
      el.classList.toggle("is-active", on);
      el.hidden = !on;
    }

    currentScene = id;

    if (id === "portal") {
      wireAtmosphereScroll(panel);
      requestAnimationFrame(() => refreshAtmosphereScroll());
    } else {
      const portal = loaded.get("portal");
      if (portal) {
        for (const atmos of portal.querySelectorAll("[data-atmos]")) atmosCleanups.get(atmos)?.();
      }
    }

    if (section && STUDY_SECTIONS[section]) activateStudyTab(panel, STUDY_SECTIONS[section]);
    if (section && DEPT_SECTIONS[section]) activateDeptTab(panel, DEPT_SECTIONS[section]);

    if (section) {
      requestAnimationFrame(() => {
        if (gen !== routeGen) return;
        let scrollId = section;
        if (STUDY_SECTIONS[section]) scrollId = "ps-study";
        else if (DEPT_SCROLL[section]) scrollId = DEPT_SCROLL[section];
        else if (DEPT_SECTIONS[section]) scrollId = "ps-departments";
        const el = panel.querySelector(`#${CSS.escape(scrollId)}`) || document.getElementById(scrollId);
        el?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    }
  }

  const onClick = (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a || !main.contains(a)) return;
    const href = a.getAttribute("href") || "";
    const raw = href.slice(1);
    if (!raw) return;
    const [head, ...rest] = raw.split("/");
    const legacy = { persona: "portal" };
    const scene = legacy[head] || head;
    if (SCENE_IDS.includes(scene)) {
      e.preventDefault();
      const section = rest.join("/") || null;
      onNavigate?.(scene, section);
      showScene(scene, { section });
    }
  };
  main.addEventListener("click", onClick);

  return {
    SCENE_IDS,
    showScene,
    setLocale(next) {
      currentLocale = next || "en";
      const portal = loaded.get("portal");
      if (portal) applyPortalLocale(portal, currentLocale);
    },
    get currentScene() {
      return currentScene;
    },
    destroy() {
      destroyed = true;
      main.removeEventListener("click", onClick);
      for (const el of loaded.values()) {
        for (const atmos of el.querySelectorAll("[data-atmos]")) atmosCleanups.get(atmos)?.();
        el.remove();
      }
      loaded.clear();
    },
  };
}

export { SCENE_IDS };
