/**
 * Official web integration guideline for vibe-themes.
 */

export const WEB_GUIDELINE = {
  version: 1,
  title: "Vibe Themes — Web guideline",
  summary:
    "Drive the UI with CSS variables from a chosen theme. Offer a corner theme-switcher icon that lists Persona → Vibe → Country, lights then darks within each group.",
  cssVariables: {
    prefix: "--vibe-",
    tokenPrefix: "--vibe-token-",
    rootAttribute: "data-vibe-theme",
    schemeAttribute: "data-vibe-scheme",
    notes:
      "Map UiTheme roles (windowBg, panelBg, surfaceBg, …) to --vibe-window-bg etc. Syntax tokens use --vibe-token-keyword, …",
  },
  switcher: {
    placement: "screen-corner",
    defaultCorner: "bottom-right",
    interaction: "click-icon-opens-grouped-list; hover-item-previews-theme; click-item-commits",
    groupOrder: ["persona", "vibe", "country"],
    withinGroupOrder: ["light", "dark"],
    persistence: "localStorage",
  },
  steps: [
    "Import getWebThemeGroups / applyWebTheme / createThemeSwitcher from 'vibe-themes/web'.",
    "Link vibe-themes/web/base.css (and switcher.css if using the built-in switcher).",
    "Optionally link the generated web/themes.css and call setWebThemeId(document.documentElement, id).",
    "Or call applyWebTheme(document.documentElement, id) to set inline CSS variables.",
    "Mount createThemeSwitcher({ corner: 'bottom-right' }) once on the page.",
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
- Variables: \`${g.cssVariables.prefix}*\` for UI roles, \`${g.cssVariables.tokenPrefix}*\` for syntax tokens

## Theme switcher

- Appear as an **icon in a screen corner** (default: ${g.switcher.defaultCorner}).
- Click to open a list grouped **${g.switcher.groupOrder.map((x) => x[0].toUpperCase() + x.slice(1)).join(" → ")}**.
- Within each group: **lights first, then darks**.
- **Hover** a theme entry to preview; **click** to keep. Persist selection (e.g. \`${g.switcher.persistence}\`).

## Integration steps

${g.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}
`;
}
