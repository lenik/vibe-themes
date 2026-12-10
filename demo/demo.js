import "vibe-themes/web/base.css";
import "vibe-themes/web/switcher.css";
import "./demo.css";
import "./fonts.css";

import { createThemeSwitcher, themes } from "vibe-themes/web/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const meta = document.getElementById("theme-meta");
const main = document.getElementById("demo-main");
const tabs = [...document.querySelectorAll(".demo-tab")];
const SCENE_IDS = tabs.map((t) => t.dataset.scene);
const DEFAULT_SCENE = SCENE_IDS[0] || "portal";
const LEGACY = { persona: "portal" };

const loaded = new Map();
let currentScene = null;
let syncingHash = false;
let routeGen = 0;

createThemeSwitcher({
  corner: "bottom-right",
  storageKey: "vibe-themes-demo",
  defaultThemeId: "innocent",
  onChange(themeId, { scheme, preview }) {
    const label = themes[themeId]?.label || themeId;
    meta.textContent = preview ? `preview · ${label} · ${scheme}` : `${label} · ${scheme}`;
    meta.classList.toggle("is-preview", Boolean(preview));
  },
});

const shell = document.querySelector(".demo-shell");
const topbar = document.querySelector(".demo-top");
function syncChromeHeight() {
  if (!shell || !topbar) return;
  shell.style.setProperty("--demo-chrome-h", `${Math.ceil(topbar.getBoundingClientRect().height)}px`);
}
syncChromeHeight();
window.addEventListener("resize", syncChromeHeight);
if (typeof ResizeObserver !== "undefined" && topbar) {
  new ResizeObserver(syncChromeHeight).observe(topbar);
}

function parseLocation() {
  const raw = (location.hash || "").replace(/^#/, "");
  if (!raw) return { scene: DEFAULT_SCENE, section: null };
  const [head, ...rest] = raw.split("/");
  const scene = LEGACY[head] || head;
  const section = rest.join("/") || null;
  if (!SCENE_IDS.includes(scene)) return { scene: DEFAULT_SCENE, section: null };
  return { scene, section };
}

function locationFor(scene, section) {
  return section ? `#${scene}/${section}` : `#${scene}`;
}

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

/** Where to scroll for a department hash (woven floor vs handbook). */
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

function chromeFloorPx() {
  const chrome = shell ? parseFloat(getComputedStyle(shell).getPropertyValue("--demo-chrome-h")) || 54 : 54;
  const landscape = typeof matchMedia === "function" && matchMedia("(orientation: landscape) and (min-width: 900px)").matches;
  if (landscape) return chrome + 8;
  const nav = document.querySelector("#scene-portal.is-active .ps-nav") || document.querySelector("#scene-portal .ps-nav");
  const navH = nav ? nav.getBoundingClientRect().height : 52;
  return chrome + navH + 6;
}

/**
 * Lab-proven GSAP pattern:
 * - trigger timing off the ~50vh gallery (center center)
 * - pin the WRAPPER [data-atmos-pin] that holds real context above + gallery + below
 * - scrub only the inner shift
 * Pinning the short gallery alone lets surrounding page scroll through the gaps.
 */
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
  let raf1 = 0;
  let raf2 = 0;
  let resizeTimer = 0;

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

    // Must pin the context wrapper — never the 50vh gallery alone.
    const pinTarget = model.pin;
    if (!pinTarget) {
      console.warn("[atmos] missing [data-atmos-pin] wrapper; refusing short-gallery pin");
      return;
    }

    const myGen = gen;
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
          // Large context wrappers jump if anticipatePin rewrites layout early.
          anticipatePin: 0,
          invalidateOnRefresh: true,
          start: "center center",
          end: `+=${overflow}`,
          onToggle(self) {
            if (myGen !== gen) return;
            atmos.classList.toggle("is-locked", self.isActive);
          },
          onUpdate(self) {
            if (myGen !== gen) return;
            atmos.classList.toggle("is-scrubbing", self.progress > 0.02 && self.progress < 0.98);
            atmos.style.setProperty("--ps-atmos-progress", self.progress.toFixed(4));
          },
        },
      },
    );
  };

  const scheduleRebuild = () => {
    window.cancelAnimationFrame(raf1);
    window.cancelAnimationFrame(raf2);
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(rebuild);
    });
  };

  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      gen += 1;
      rebuild();
    }, 100);
  };

  window.addEventListener("resize", onResize);
  for (const img of atmos.querySelectorAll("img")) {
    if (!img.complete) img.addEventListener("load", onResize, { once: true });
  }

  scheduleRebuild();

  atmosCleanups.set(atmos, () => {
    gen += 1;
    window.removeEventListener("resize", onResize);
    window.clearTimeout(resizeTimer);
    window.cancelAnimationFrame(raf1);
    window.cancelAnimationFrame(raf2);
    killTween();
    clearSurface();
  });
}

function wireAtmosphereScroll(root) {
  const nodes = root.matches?.("[data-atmos]") ? [root] : [...root.querySelectorAll("[data-atmos]")];
  for (const atmos of nodes) wireOneAtmosphere(atmos);
  // Pin-spacer wrapping can change grid placement; refresh once all pins exist.
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function refreshAtmosphereScroll() {
  ScrollTrigger.refresh();
}

function wireViewSwitchers(root) {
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
        const next = locationFor(currentScene || "portal", tab === "today" ? "ps-today" : `ps-${tab}`);
        syncingHash = true;
        history.replaceState(null, "", next);
        syncingHash = false;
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
        const next = locationFor(currentScene || "portal", `dept-pane-${tab}`);
        syncingHash = true;
        history.replaceState(null, "", next);
        syncingHash = false;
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

async function loadSceneHtml(id) {
  // Modular scenes: scenes/<id>/manifest.json lists ordered HTML parts.
  const manifestRes = await fetch(`./scenes/${id}/manifest.json`, { cache: "no-cache" });
  if (manifestRes.ok) {
    const manifest = await manifestRes.json();
    const parts = Array.isArray(manifest?.parts) ? manifest.parts : [];
    if (!parts.length) throw new Error(`Scene ${id} manifest has no parts`);
    const chunks = await Promise.all(
      parts.map(async (name) => {
        const res = await fetch(`./scenes/${id}/${name}`, { cache: "no-cache" });
        if (!res.ok) throw new Error(`Failed to load scene part ${id}/${name}: ${res.status}`);
        return res.text();
      }),
    );
    return chunks.join("");
  }

  const res = await fetch(`./scenes/${id}.html`, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Failed to load scene ${id}: ${res.status}`);
  return res.text();
}

async function ensureScene(id) {
  if (loaded.has(id)) return loaded.get(id);
  const html = await loadSceneHtml(id);
  const section = document.createElement("section");
  section.className = "demo-scene";
  section.id = `scene-${id}`;
  section.setAttribute("role", "tabpanel");
  section.hidden = true;
  section.innerHTML = html;
  main.appendChild(section);
  wireViewSwitchers(section);
  // Atmosphere ScrollTriggers need a visible layout — wired in showScene("portal")
  loaded.set(id, section);
  return section;
}

function markTabs(id) {
  for (const tab of tabs) {
    const on = tab.dataset.scene === id;
    tab.classList.toggle("is-active", on);
    tab.setAttribute("aria-selected", on ? "true" : "false");
  }
}

async function showScene(id, { section = null, replace = true } = {}) {
  if (!SCENE_IDS.includes(id)) id = DEFAULT_SCENE;
  const gen = ++routeGen;
  markTabs(id);

  const panel = await ensureScene(id);
  if (gen !== routeGen) return;

  for (const [sid, el] of loaded) {
    const on = sid === id;
    el.classList.toggle("is-active", on);
    el.hidden = !on;
  }

  currentScene = id;

  // GSAP pin/scrub only while Portal is visible (sizes need a visible layout)
  if (id === "portal") {
    const portal = loaded.get("portal");
    if (portal) {
      // ensureScene may have wired while [hidden] — rebuild now that it's shown
      wireAtmosphereScroll(portal);
      requestAnimationFrame(() => {
        refreshAtmosphereScroll();
      });
    }
  } else {
    const portal = loaded.get("portal");
    if (portal) {
      for (const atmos of portal.querySelectorAll("[data-atmos]")) atmosCleanups.get(atmos)?.();
    }
  }

  const next = locationFor(id, section);
  syncingHash = true;
  if (replace) history.replaceState(null, "", next);
  else if (location.hash !== next) history.pushState(null, "", next);
  else history.replaceState(null, "", next);
  syncingHash = false;

  if (section && STUDY_SECTIONS[section]) {
    activateStudyTab(panel, STUDY_SECTIONS[section]);
  }
  if (section && DEPT_SECTIONS[section]) {
    activateDeptTab(panel, DEPT_SECTIONS[section]);
  }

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

function onHashRoute({ push = false } = {}) {
  if (syncingHash) return;
  const { scene, section } = parseLocation();
  showScene(scene, { section, replace: !push });
}

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    showScene(tab.dataset.scene, { replace: false });
  });
}

window.addEventListener("hashchange", () => onHashRoute({ push: false }));
window.addEventListener("popstate", () => onHashRoute({ push: false }));

// Intercept in-scene hash links so tab stays in the URL (#portal/ps-library)
main.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='#']");
  if (!a || !main.contains(a)) return;
  const href = a.getAttribute("href") || "";
  const raw = href.slice(1);
  if (!raw) return;
  const [head, ...rest] = raw.split("/");
  const scene = LEGACY[head] || head;
  if (SCENE_IDS.includes(scene)) {
    e.preventDefault();
    showScene(scene, { section: rest.join("/") || null, replace: false });
  }
});

onHashRoute({ push: false });
