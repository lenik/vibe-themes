/**
 * Theme switcher components for web integration.
 *
 * - Fixed palette FAB; one-row toolbar: search + scheme toggle + view toggle
 * - Preview sticky across gaps inside a list; clears on group gaps / leave body
 */

import { getWebThemeGroups } from "./catalog.mjs";
import { applyWebTheme, setWebThemeId } from "./apply.mjs";
import { getThemeIconSvg, iconDataToSvg, resolveIconTileBg } from "./icons.mjs";
import {
  ICON_PALETTE,
  ICON_SUN,
  ICON_MOON,
  ICON_LIST,
  ICON_GRID,
  ICON_DOT,
} from "../../web/chrome-icons.mjs";

/**
 * @typedef {{
 *   id: string,
 *   label: string,
 *   type: "light"|"dark",
 *   group: string,
 *   family?: string
 * }} SwitcherTheme
 *
 * @typedef {{
 *   id: string,
 *   label: string,
 *   themes: SwitcherTheme[]
 * }} SwitcherGroup
 *
 * @typedef {"rounded"|"circle"|"none"} SwitcherOutline
 * @typedef {"palette"|"theme"} SwitcherIconMode
 * @typedef {"small"|"medium"|"large"} SwitcherSize
 * @typedef {"fab"|"inline"} SwitcherVariant
 *
 * @typedef {{
 *   corner?: "bottom-right"|"bottom-left"|"top-right"|"top-left",
 *   storageKey?: string,
 *   defaultThemeId?: string,
 *   root?: Element,
 *   mount?: Element,
 *   variant?: SwitcherVariant,
 *   outline?: SwitcherOutline,
 *   icon?: SwitcherIconMode,
 *   size?: SwitcherSize,
 *   groups?: SwitcherGroup[],
 *   stylesheetMode?: boolean,
 *   iconData?: Record<string, { bg: string, fg: string, accent: string, glyph: string, family?: string }>,
 *   viewModeKey?: string,
 *   schemeFilterKey?: string,
 *   onChange?: (themeId: string, meta: { scheme: string, preview?: boolean }) => void,
 *   apply?: (root: Element, themeId: string) => void,
 * }} SwitcherOptions
 */

const SIZE_VARS = {
  small: { cell: "2rem", icon: "1.7rem", cols: "8", toggle: "2.5rem" },
  medium: { cell: "2.5rem", icon: "2.15rem", cols: "7", toggle: "3rem" },
  large: { cell: "3.1rem", icon: "2.65rem", cols: "6", toggle: "3.5rem" },
};

const CORNER_STYLE = {
  "bottom-right": { bottom: "1.25rem", right: "1.25rem", top: "auto", left: "auto" },
  "bottom-left": { bottom: "1.25rem", left: "1.25rem", top: "auto", right: "auto" },
  "top-right": { top: "1.25rem", right: "1.25rem", bottom: "auto", left: "auto" },
  "top-left": { top: "1.25rem", left: "1.25rem", bottom: "auto", right: "auto" },
};

/** @param {string} s */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * @param {string} themeId
 * @param {SwitcherOptions} options
 * @param {{ type?: string } | undefined} theme
 * @param {string} uiScheme
 */
/**
 * @param {string} themeId
 * @param {SwitcherOptions} options
 * @param {{ type?: string } | undefined} theme
 * @param {string} uiScheme
 * @param {SwitcherOutline} outline
 */
function renderIcon(themeId, options, theme, uiScheme, outline) {
  const iconOpts = { size: 24, outline };
  if (options.iconData?.[themeId]) {
    const data = options.iconData[themeId];
    return iconDataToSvg(
      {
        ...data,
        bg: resolveIconTileBg(theme?.type, uiScheme, data.bg),
        outline,
      },
      24,
    );
  }
  try {
    if (theme?.type && uiScheme && theme.type !== uiScheme) {
      return getThemeIconSvg(themeId, {
        ...iconOpts,
        bg: resolveIconTileBg(theme.type, uiScheme, undefined),
      });
    }
    return getThemeIconSvg(themeId, iconOpts);
  } catch {
    return ICON_DOT;
  }
}

/**
 * @param {SwitcherOptions} [options]
 */
export function createThemeSwitcher(options = {}) {
  if (typeof document === "undefined") {
    throw new Error("createThemeSwitcher requires a DOM document");
  }

  const corner = options.corner || "bottom-right";
  const storageKey = options.storageKey || "vibe-theme-id";
  const viewModeKey = options.viewModeKey || "vibe-theme-view-mode";
  const schemeFilterKey = options.schemeFilterKey || "vibe-theme-scheme-filter";
  const root = options.root || document.documentElement;
  const mount = options.mount || document.body;
  const variant = options.variant === "inline" ? "inline" : "fab";
  const outline =
    options.outline === "circle" || options.outline === "none"
      ? options.outline
      : "rounded";
  const iconMode = options.icon === "theme" ? "theme" : "palette";
  const size =
    options.size === "medium" || options.size === "large" ? options.size : "small";
  const sizeVars = SIZE_VARS[size];
  let groups = options.groups || getWebThemeGroups();
  let flat = groups.flatMap((g) => g.themes);
  const apply =
    options.apply ||
    ((el, themeId) => {
      if (options.stylesheetMode) setWebThemeId(el, themeId);
      else applyWebTheme(el, themeId);
    });

  /** @type {"icon"|"list"} */
  let viewMode = "list";
  try {
    const raw = localStorage.getItem(viewModeKey);
    if (raw === "icon" || raw === "list") viewMode = raw;
    else if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const first = Object.values(parsed).find((v) => v === "icon" || v === "list");
        if (first) viewMode = /** @type {"icon"|"list"} */ (first);
      }
    }
  } catch {
    /* ignore */
  }

  /** @type {"light"|"dark"} — always one; default light */
  let schemeFilter = "light";
  try {
    const raw = localStorage.getItem(schemeFilterKey);
    if (raw === "light" || raw === "dark") schemeFilter = raw;
    else if (raw === "all") schemeFilter = "light";
  } catch {
    /* ignore */
  }

  const host = document.createElement("div");
  host.className = "vibe-switcher";
  host.dataset.corner = corner;
  host.dataset.variant = variant;
  host.dataset.outline = outline;
  host.dataset.icon = iconMode;
  host.dataset.size = size;
  host.style.setProperty("--sw-cell", sizeVars.cell);
  host.style.setProperty("--sw-icon", sizeVars.icon);
  host.style.setProperty("--sw-cols", sizeVars.cols);
  host.style.setProperty("--sw-toggle", sizeVars.toggle);
  if (variant === "fab") {
    Object.assign(host.style, {
      position: "fixed",
      zIndex: "9999",
      ...CORNER_STYLE[corner],
    });
  } else {
    Object.assign(host.style, {
      position: "relative",
      zIndex: "auto",
    });
    host.classList.add("is-open", "vibe-switcher--inline");
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "vibe-switcher__toggle";
  toggle.setAttribute("aria-label", "Choose theme");
  toggle.setAttribute("aria-haspopup", "dialog");
  toggle.setAttribute("aria-expanded", "false");
  toggle.title = "Themes";
  toggle.innerHTML = ICON_PALETTE;
  if (variant === "inline") toggle.hidden = true;

  const panel = document.createElement("div");
  panel.className = "vibe-switcher__panel";
  panel.hidden = variant !== "inline";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Vibe Themes");

  const toolbar = document.createElement("div");
  toolbar.className = "vibe-switcher__toolbar";

  const search = document.createElement("input");
  search.type = "search";
  search.className = "vibe-switcher__search";
  search.placeholder = "Filter…";
  search.setAttribute("aria-label", "Filter themes by name");
  search.autocomplete = "off";

  const schemeBtn = document.createElement("button");
  schemeBtn.type = "button";
  schemeBtn.className = "vibe-switcher__tool";
  schemeBtn.setAttribute("aria-label", "Toggle light / dark filter");

  const viewBtn = document.createElement("button");
  viewBtn.type = "button";
  viewBtn.className = "vibe-switcher__tool";
  viewBtn.setAttribute("aria-label", "Toggle list / icon view");

  toolbar.append(search, schemeBtn, viewBtn);
  panel.appendChild(toolbar);

  const body = document.createElement("div");
  body.className = "vibe-switcher__body";
  panel.appendChild(body);

  /** @type {HTMLButtonElement[]} */
  let buttons = [];
  /** @type {string | null} */
  let committedId = null;
  /** @type {string | null} */
  let previewId = null;
  /** @type {string} */
  let filter = "";

  function persistViewMode() {
    try {
      localStorage.setItem(viewModeKey, viewMode);
    } catch {
      /* ignore */
    }
  }

  function persistSchemeFilter() {
    try {
      localStorage.setItem(schemeFilterKey, schemeFilter);
    } catch {
      /* ignore */
    }
  }

  /** @param {"icon"|"list"} mode */
  function setViewMode(mode) {
    viewMode = mode === "icon" ? "icon" : "list";
    persistViewMode();
    syncToolState();
    render();
  }

  function cycleSchemeFilter() {
    schemeFilter = schemeFilter === "light" ? "dark" : "light";
    persistSchemeFilter();
    syncToolState();
    render();
  }

  function syncFabIcon() {
    if (variant !== "fab") return;
    if (iconMode === "palette") {
      toggle.innerHTML = ICON_PALETTE;
      return;
    }
    const themeId = committedId || flat.find((t) => t.type === "light")?.id || flat[0]?.id;
    if (!themeId) {
      toggle.innerHTML = ICON_PALETTE;
      return;
    }
    const theme = flat.find((t) => t.id === themeId);
    const uiScheme =
      root.getAttribute("data-vibe-scheme") || theme?.type || "light";
    toggle.innerHTML = renderIcon(themeId, options, theme, uiScheme, outline);
  }

  function syncToolState() {
    if (schemeFilter === "dark") {
      schemeBtn.innerHTML = ICON_MOON;
      schemeBtn.title = "Dark (click: light)";
      schemeBtn.dataset.scheme = "dark";
    } else {
      schemeBtn.innerHTML = ICON_SUN;
      schemeBtn.title = "Light (click: dark)";
      schemeBtn.dataset.scheme = "light";
    }
    schemeBtn.classList.add("is-active");

    if (viewMode === "icon") {
      viewBtn.innerHTML = ICON_GRID;
      viewBtn.title = "Icons (click: list)";
    } else {
      viewBtn.innerHTML = ICON_LIST;
      viewBtn.title = "List (click: icons)";
    }
    viewBtn.dataset.view = viewMode;
    syncFabIcon();
  }

  function themeMatches(theme) {
    // Exact scheme only — dark-only themes appear only under dark, etc.
    if (theme.type !== schemeFilter) return false;
    if (!filter) return true;
    const q = filter.toLowerCase();
    return (
      theme.label.toLowerCase().includes(q) ||
      theme.id.toLowerCase().includes(q) ||
      (theme.family || "").toLowerCase().includes(q)
    );
  }

  function syncGroupPreviews() {
    const entry = previewId ? flat.find((t) => t.id === previewId) : null;
    for (const section of body.querySelectorAll(".vibe-switcher__group")) {
      const prev = section.querySelector(".vibe-switcher__group-preview");
      if (!(prev instanceof HTMLElement)) continue;
      if (entry && section.dataset.groupId === entry.group) {
        prev.hidden = false;
        prev.textContent = entry.label;
      } else {
        prev.hidden = true;
        prev.textContent = "";
      }
    }
  }

  function markActive(themeId) {
    for (const btn of buttons) {
      const id = btn.dataset.themeId;
      btn.classList.toggle("is-active", id === themeId);
      btn.classList.toggle(
        "is-preview",
        previewId != null && id === previewId && id !== committedId,
      );
    }
    syncGroupPreviews();
  }

  /** @param {string} themeId */
  function paint(themeId) {
    const entry = flat.find((t) => t.id === themeId);
    if (!entry) return false;
    apply(root, themeId);
    return true;
  }

  /** @param {string} themeId */
  function select(themeId) {
    if (!paint(themeId)) return;
    previewId = null;
    committedId = themeId;
    try {
      localStorage.setItem(storageKey, themeId);
    } catch {
      /* ignore */
    }
    const entry = flat.find((t) => t.id === themeId);
    // Keep the list on the committed theme’s scheme so the active row stays visible.
    if (entry?.type && entry.type !== schemeFilter) {
      schemeFilter = /** @type {"light"|"dark"} */ (entry.type);
      persistSchemeFilter();
      syncToolState();
    }
    // Rebuild so active highlight + icon plates match the new UI scheme.
    render();
    options.onChange?.(themeId, { scheme: entry?.type || "light", preview: false });
  }

  /** @param {string} themeId */
  function preview(themeId) {
    if (!themeId || themeId === previewId) return;
    if (!paint(themeId)) return;
    previewId = themeId;
    markActive(committedId || themeId);
    const entry = flat.find((t) => t.id === themeId);
    options.onChange?.(themeId, { scheme: entry?.type || "light", preview: true });
  }

  function endPreview() {
    if (previewId == null) return;
    previewId = null;
    if (committedId) {
      paint(committedId);
      markActive(committedId);
      const entry = flat.find((t) => t.id === committedId);
      options.onChange?.(committedId, { scheme: entry?.type || "light", preview: false });
    }
  }

  function render() {
    body.replaceChildren();
    buttons = [];
    body.dataset.view = viewMode;

    for (const group of groups) {
      const matched = group.themes.filter(themeMatches);
      if (!matched.length) continue;

      const section = document.createElement("section");
      section.className = "vibe-switcher__group";
      section.dataset.groupId = group.id;
      section.dataset.view = viewMode;

      const heading = document.createElement("div");
      heading.className = "vibe-switcher__group-head";
      const label = document.createElement("h3");
      label.className = "vibe-switcher__group-label";
      label.textContent = group.label;
      const previewLabel = document.createElement("span");
      previewLabel.className = "vibe-switcher__group-preview";
      previewLabel.hidden = true;
      heading.append(label, previewLabel);
      section.appendChild(heading);

      const list = document.createElement("div");
      list.className =
        viewMode === "icon"
          ? "vibe-switcher__list vibe-switcher__list--icons"
          : "vibe-switcher__list vibe-switcher__list--rows";

      for (const theme of matched) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "vibe-switcher__item";
        btn.dataset.themeId = theme.id;
        btn.dataset.type = theme.type;
        btn.title = theme.label;
        btn.setAttribute("aria-label", theme.label);

        const icon = document.createElement("span");
        icon.className = "vibe-switcher__icon";
        const uiScheme =
          root.getAttribute("data-vibe-scheme") ||
          flat.find((t) => t.id === committedId)?.type ||
          "light";
        icon.innerHTML = renderIcon(theme.id, options, theme, uiScheme, outline);

        if (viewMode === "icon") {
          btn.classList.add("vibe-switcher__item--icon");
          btn.appendChild(icon);
        } else {
          btn.classList.add("vibe-switcher__item--row");
          const text = document.createElement("span");
          text.className = "vibe-switcher__item-text";
          text.innerHTML = `<span class="vibe-switcher__item-label">${escapeHtml(theme.label)}</span><span class="vibe-switcher__badge">${theme.type}</span>`;
          btn.append(icon, text);
        }

        btn.addEventListener("click", () => {
          select(theme.id);
          if (variant === "fab") close();
        });
        list.appendChild(btn);
        buttons.push(btn);
      }
      section.appendChild(list);
      body.appendChild(section);
    }

    if (!body.childElementCount) {
      const empty = document.createElement("p");
      empty.className = "vibe-switcher__empty";
      empty.textContent = "No themes match.";
      body.appendChild(empty);
    }
    markActive(committedId || "");
    syncToolState();
  }

  body.addEventListener("pointerover", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const item = /** @type {Element} */ (e.target).closest?.(".vibe-switcher__item");
    if (item && body.contains(item)) preview(/** @type {HTMLElement} */ (item).dataset.themeId);
  });
  body.addEventListener("pointerout", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const related = e.relatedTarget;
    if (related instanceof Node && body.contains(related)) {
      const toItem = /** @type {Element} */ (related).closest?.(".vibe-switcher__item");
      if (toItem) return;
      const fromList = /** @type {Element} */ (e.target).closest?.(".vibe-switcher__list");
      const toList = /** @type {Element} */ (related).closest?.(".vibe-switcher__list");
      if (fromList && toList === fromList) return;
    }
    endPreview();
  });

  function open() {
    // Refresh list/icons against the live UI scheme and committed selection.
    render();
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    host.classList.add("is-open");
    queueMicrotask(() => search.focus());
  }

  function close() {
    if (variant === "inline") {
      endPreview();
      return;
    }
    endPreview();
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    host.classList.remove("is-open");
  }

  search.addEventListener("input", () => {
    filter = search.value.trim();
    render();
  });
  schemeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    cycleSchemeFilter();
  });
  viewBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setViewMode(viewMode === "list" ? "icon" : "list");
  });
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (panel.hidden) open();
    else close();
  });
  /** @param {MouseEvent} e */
  function onDocClick(e) {
    if (variant === "inline") return;
    if (!host.contains(/** @type {Node} */ (e.target))) close();
  }
  /** @param {KeyboardEvent} e */
  function onDocKey(e) {
    if (panel.hidden) return;
    if (e.key === "Escape") {
      if (variant === "inline") {
        endPreview();
        return;
      }
      e.preventDefault();
      close();
      toggle.focus();
      return;
    }
    if (e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (!panel.contains(document.activeElement)) return;
      e.preventDefault();
      setViewMode(viewMode === "list" ? "icon" : "list");
    }
  }
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onDocKey);

  host.append(panel, toggle);
  mount.appendChild(host);
  render();
  if (variant === "inline") {
    toggle.setAttribute("aria-expanded", "true");
  }

  let initial = options.defaultThemeId;
  try {
    initial = localStorage.getItem(storageKey) || initial;
  } catch {
    /* ignore */
  }
  if (!initial || !flat.some((t) => t.id === initial)) {
    initial = flat.find((t) => t.type === "light")?.id || flat[0]?.id;
  }
  if (initial) select(initial);

  return {
    host,
    select,
    open,
    close,
    preview,
    endPreview,
    setFilter(value) {
      filter = String(value || "").trim();
      search.value = filter;
      render();
    },
    setSchemeFilter(mode) {
      schemeFilter = mode === "dark" ? "dark" : "light";
      persistSchemeFilter();
      syncToolState();
      render();
    },
    setViewMode,
    /**
     * @param {{
     *   groups?: typeof groups,
     *   groupLabels?: Record<string, string>,
     *   themeLabels?: Record<string, string>,
     * }} next
     */
    setLabels(next = {}) {
      if (Array.isArray(next.groups) && next.groups.length) {
        groups = next.groups;
      } else {
        const gLabels = next.groupLabels || {};
        const tLabels = next.themeLabels || {};
        groups = groups.map((g) => ({
          ...g,
          label: gLabels[g.id] || g.label,
          themes: g.themes.map((t) => ({
            ...t,
            label: tLabels[t.id] || t.label,
          })),
        }));
      }
      flat = groups.flatMap((g) => g.themes);
      render();
    },
    /** @deprecated use setViewMode — applies globally */
    setGroupViewMode(_groupId, mode) {
      setViewMode(mode === "icon" ? "icon" : "list");
    },
    destroy: () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onDocKey);
      host.remove();
    },
  };
}
