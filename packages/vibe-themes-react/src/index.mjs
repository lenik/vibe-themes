/**
 * React bindings for vibe-themes web switcher / list.
 */

import { createElement, useEffect, useRef } from "react";
import {
  createThemeSwitcher,
  applyWebTheme,
  setWebThemeId,
  getWebThemeGroups,
  listWebThemes,
  getThemeIconSvg,
} from "vibe-themes/web";

export {
  applyWebTheme,
  setWebThemeId,
  getWebThemeGroups,
  listWebThemes,
  getThemeIconSvg,
  createThemeSwitcher,
};

/**
 * Floating corner switcher (FAB) or inline panel.
 *
 * @param {{
 *   corner?: "bottom-right"|"bottom-left"|"top-right"|"top-left",
 *   variant?: "fab"|"inline",
 *   outline?: "rounded"|"circle"|"none",
 *   icon?: "palette"|"theme",
 *   size?: "small"|"medium"|"large",
 *   storageKey?: string,
 *   defaultThemeId?: string,
 *   stylesheetMode?: boolean,
 *   className?: string,
 *   style?: import("react").CSSProperties,
 *   onChange?: (themeId: string, meta: { scheme: string, preview?: boolean }) => void,
 *   options?: Record<string, unknown>,
 * }} props
 */
export function ThemeSwitcher({
  corner = "bottom-right",
  variant = "fab",
  outline = "rounded",
  icon = "palette",
  size = "small",
  storageKey,
  defaultThemeId,
  stylesheetMode,
  className,
  style,
  onChange,
  options,
}) {
  const ref = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const api = createThemeSwitcher({
      corner,
      variant,
      outline,
      icon,
      size,
      storageKey,
      defaultThemeId,
      stylesheetMode,
      onChange,
      mount: el,
      ...(options || {}),
    });
    apiRef.current = api;
    return () => {
      api.destroy();
      apiRef.current = null;
    };
    // Recreate when structural options change.
  }, [
    corner,
    variant,
    outline,
    icon,
    size,
    storageKey,
    defaultThemeId,
    stylesheetMode,
    onChange,
    options,
  ]);

  return createElement("div", {
    ref,
    className: className || undefined,
    style:
      variant === "inline"
        ? { position: "relative", ...(style || {}) }
        : { display: "contents", ...(style || {}) },
    "data-vibe-themes-react": "switcher",
  });
}

/**
 * Always-visible theme list (inline variant of ThemeSwitcher).
 */
export function ThemeList(props) {
  return createElement(ThemeSwitcher, { ...props, variant: "inline" });
}
