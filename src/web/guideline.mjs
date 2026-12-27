/**
 * Official web integration guideline for vibe-themes.
 */

export const WEB_GUIDELINE = {
  version: 1,
  title: "Vibe Themes — Web guideline",
  summary:
    "Drive the UI with CSS variables from a chosen theme. Offer a corner theme-switcher icon that lists Persona → Vibe → Festival → Country, lights then darks within each group.",
  cssVariables: {
    prefix: "--vibe-",
    tokenPrefix: "--vibe-token-",
    webPrefix: "--vibe-web-",
    bizPrefix: "--vibe-biz-",
    rootAttribute: "data-vibe-theme",
    schemeAttribute: "data-vibe-scheme",
    notes:
      "Map UiTheme roles (windowBg, panelBg, surfaceBg, …) to --vibe-window-bg etc. Syntax tokens use --vibe-token-keyword. Web styleclasses use --vibe-web-background / --vibe-web-primary-foreground / …. Biz semantics use --vibe-biz-page / --vibe-biz-amount-in / ….",
    webStyleclasses: [
      "background",
      "foreground",
      "primary",
      "primary-foreground",
      "card",
      "card-foreground",
      "accent",
      "accent-foreground",
      "muted-foreground",
      "border",
      "ring",
      "destructive",
      "success",
      "warning",
    ],
    bizStyleclasses: [
      "page",
      "page-foreground",
      "panel",
      "panel-foreground",
      "header",
      "toolbar",
      "link",
      "button",
      "button-foreground",
      "danger",
      "danger-foreground",
      "success",
      "success-foreground",
      "warning",
      "warning-foreground",
      "table-header",
      "table-border",
      "row-alt",
      "form-border",
      "form-focus",
      "status-neutral",
      "status-active",
      "status-done",
      "status-error",
      "amount-in",
      "amount-out",
    ],
  },
  switcher: {
    placement: "screen-corner",
    defaultCorner: "bottom-right",
    control: "icon-only FAB (palette or active theme tile); click opens dropdown; variant inline embeds list",
    options: {
      outline: ["rounded", "circle", "none"],
      icon: ["palette", "theme"],
      size: ["small", "medium", "large"],
      variant: ["fab", "inline"],
    },
    interaction:
      "one-row toolbar: search + light/dark toggle (exclusive, default light) + list/icon toggle (default icon); Tab toggles view; hover previews stick across list gaps; Esc closes",
    groupOrder: ["persona", "vibe", "festival", "country"],
    withinGroupOrder: ["light", "dark"],
    persistence: "localStorage",
    frameworks: ["vibe-themes-react", "vibe-themes-vue"],
  },
  steps: [
    "Import getWebThemeGroups / applyWebTheme / createThemeSwitcher / getThemeIconSvg from 'vibe-themes/web'.",
    "Or use ThemeSwitcher / ThemeList from 'vibe-themes-react' / 'vibe-themes-vue'.",
    "Link vibe-themes/web/base.css (and switcher.css if using the built-in switcher).",
    "Optionally link the generated web/themes.css and call setWebThemeId(document.documentElement, id).",
    "Or call applyWebTheme(document.documentElement, id) to set inline CSS variables.",
    "Mount createThemeSwitcher({ corner: 'bottom-right', outline: 'rounded', icon: 'palette', size: 'small' }) once on the page.",
    "Style your app with var(--vibe-surface-bg), var(--vibe-window-fg), var(--vibe-action-fg), …",
  ],
};

/** Human-readable guideline (markdown). */
export function getWebGuidelineMarkdown() {
  const g = WEB_GUIDELINE;
  return `# ${g.title}

${g.summary}

## CSS contract

- Root attribute: \`${g.cssVariables.rootAttribute}="<theme-id>"\`
- Scheme attribute: \`${g.cssVariables.schemeAttribute}="light|dark"\`
- Variables: \`${g.cssVariables.prefix}*\` for UI roles, \`${g.cssVariables.tokenPrefix}*\` for syntax tokens, \`${g.cssVariables.webPrefix}*\` for web styleclasses, \`${g.cssVariables.bizPrefix}*\` for biz semantics

## Theme switcher

- Appear as an **icon-only palette control** in a screen corner (default: ${g.switcher.defaultCorner}); the FAB icon stays fixed.
- Click to open a list grouped **${g.switcher.groupOrder.map((x) => x[0].toUpperCase() + x.slice(1)).join(" → ")}**.
- Toolbar: **search** · **light/dark** (exclusive, default light) · **list/icon** (global, default icon).
- **Tab** (while the panel is focused) toggles list ↔ icon for all groups.
- **Hover** a theme entry to preview (sticky across list gaps); **click** to keep. Persist selection (e.g. \`${g.switcher.persistence}\`).


## Integration steps

${g.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}
`;
}
