/**
 * Corner theme switcher — web guideline UI.
 * Works in browsers; pass a prebuilt payload when not bundling Node modules.
 */

import { getWebThemeGroups } from "./catalog.mjs";
import { applyWebTheme, setWebThemeId } from "./apply.mjs";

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
 * @typedef {{
 *   corner?: "bottom-right"|"bottom-left"|"top-right"|"top-left",
 *   storageKey?: string,
 *   defaultThemeId?: string,
 *   root?: Element,
 *   groups?: SwitcherGroup[],
 *   stylesheetMode?: boolean,
 *   onChange?: (themeId: string, meta: { scheme: string, preview?: boolean }) => void,
 *   apply?: (root: Element, themeId: string) => void,
 * }} SwitcherOptions
 */

const CORNER_STYLE = {
  "bottom-right": { bottom: "1.25rem", right: "1.25rem", top: "auto", left: "auto" },
  "bottom-left": { bottom: "1.25rem", left: "1.25rem", top: "auto", right: "auto" },
  "top-right": { top: "1.25rem", right: "1.25rem", bottom: "auto", left: "auto" },
  "top-left": { top: "1.25rem", left: "1.25rem", bottom: "auto", right: "auto" },
};

/**
 * @param {SwitcherOptions} [options]
 */
export function createThemeSwitcher(options = {}) {
  if (typeof document === "undefined") {
    throw new Error("createThemeSwitcher requires a DOM document");
  }

  const corner = options.corner || "bottom-right";
  const storageKey = options.storageKey || "vibe-theme-id";
  const root = options.root || document.documentElement;
  const groups = options.groups || getWebThemeGroups();
  const flat = groups.flatMap((g) => g.themes);

  const host = document.createElement("div");
  host.className = "vibe-switcher";
  host.dataset.corner = corner;
  Object.assign(host.style, {
    position: "fixed",
    zIndex: "9999",
    ...CORNER_STYLE[corner],
  });

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "vibe-switcher__toggle";
  toggle.setAttribute("aria-label", "Choose theme");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.5 5.5 0 0 1-7.54-7.54c-.44-.06-.9-.1-1.36-.1z"/></svg>';

  const panel = document.createElement("div");
  panel.className = "vibe-switcher__panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Vibe Themes");

  const title = document.createElement("div");
  title.className = "vibe-switcher__title";
  title.textContent = "Themes";
  panel.appendChild(title);

  const hint = document.createElement("div");
  hint.className = "vibe-switcher__hint";
  hint.textContent = "Hover to preview · click to keep";
  panel.appendChild(hint);

  /** @type {HTMLButtonElement[]} */
  const buttons = [];

  for (const group of groups) {
    const section = document.createElement("section");
    section.className = "vibe-switcher__group";
    const heading = document.createElement("h3");
    heading.className = "vibe-switcher__group-label";
    heading.textContent = group.label;
    section.appendChild(heading);

    const list = document.createElement("div");
    list.className = "vibe-switcher__list";

    for (const theme of group.themes) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vibe-switcher__item";
      btn.dataset.themeId = theme.id;
      btn.dataset.type = theme.type;
      btn.innerHTML = `<span class="vibe-switcher__item-label">${escapeHtml(theme.label)}</span><span class="vibe-switcher__badge">${theme.type}</span>`;
      btn.addEventListener("click", () => {
        select(theme.id);
        close();
      });
      btn.addEventListener("pointerenter", (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        preview(theme.id);
      });
      btn.addEventListener("pointerleave", (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        endPreview();
      });
      list.appendChild(btn);
      buttons.push(btn);
    }
    section.appendChild(list);
    panel.appendChild(section);
  }

  host.appendChild(panel);
  host.appendChild(toggle);
  document.body.appendChild(host);

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** @type {string | null} */
  let committedId = null;
  /** @type {string | null} */
  let previewId = null;

  function markActive(themeId) {
    for (const btn of buttons) {
      const id = btn.dataset.themeId;
      btn.classList.toggle("is-active", id === themeId);
      btn.classList.toggle("is-preview", previewId != null && id === previewId && id !== committedId);
    }
  }

  function paint(themeId) {
    if (!flat.some((t) => t.id === themeId)) return false;
    if (typeof options.apply === "function") {
      options.apply(root, themeId);
    } else if (options.stylesheetMode) {
      setWebThemeId(root, themeId);
    } else {
      applyWebTheme(root, themeId);
    }
    return true;
  }

  function select(themeId) {
    if (!paint(themeId)) return;
    previewId = null;
    committedId = themeId;
    try {
      localStorage.setItem(storageKey, themeId);
    } catch {
      /* ignore */
    }
    markActive(themeId);
    const theme = flat.find((t) => t.id === themeId);
    options.onChange?.(themeId, { scheme: theme?.type || "light", preview: false });
  }

  function preview(themeId) {
    if (!themeId || themeId === previewId) return;
    if (!paint(themeId)) return;
    previewId = themeId;
    markActive(committedId || themeId);
    const theme = flat.find((t) => t.id === themeId);
    options.onChange?.(themeId, { scheme: theme?.type || "light", preview: true });
  }

  function endPreview() {
    if (previewId == null) return;
    previewId = null;
    if (committedId) {
      paint(committedId);
      markActive(committedId);
      const theme = flat.find((t) => t.id === committedId);
      options.onChange?.(committedId, { scheme: theme?.type || "light", preview: false });
    }
  }

  function open() {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    host.classList.add("is-open");
  }

  function close() {
    endPreview();
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    host.classList.remove("is-open");
  }

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (panel.hidden) open();
    else close();
  });

  document.addEventListener("click", (e) => {
    if (!host.contains(/** @type {Node} */ (e.target))) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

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
    destroy() {
      host.remove();
    },
  };
}
