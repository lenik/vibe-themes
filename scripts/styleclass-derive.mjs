/**
 * Derive WorldMan web / biz styleclasses + syntax tokens from UiTheme roles.
 */

/**
 * @param {Record<string, string>} ui
 * @returns {Record<string, string>}
 */
export function mapWeb(ui) {
  const fg = ui.windowFg;
  const bg = ui.windowBg;
  const surface = ui.surfaceBg || bg;
  const panel = ui.panelBg || bg;
  const primary = ui.actionFg;
  return {
    background: bg,
    foreground: fg,
    primary,
    "primary-foreground": "hsl(0, 0%, 100%)",
    card: ui.cardBg || surface,
    "card-foreground": fg,
    accent: ui.selectedBg || ui.intervalBg || panel,
    "accent-foreground": ui.intervalFg || fg,
    "muted-foreground": ui.mutedFg,
    border: ui.border,
    ring: primary,
    destructive: ui.gitDeleted,
    success: ui.gitUntracked,
    warning: ui.gitModified,
  };
}

/**
 * @param {Record<string, string>} ui
 * @returns {Record<string, string>}
 */
export function mapBiz(ui) {
  const fg = ui.windowFg;
  const bg = ui.windowBg;
  const panel = ui.panelBg || bg;
  const surface = ui.surfaceBg || bg;
  return {
    page: bg,
    "page-foreground": fg,
    panel,
    "panel-foreground": fg,
    header: panel,
    toolbar: ui.promptBg || surface,
    link: ui.actionFg,
    button: ui.actionFg,
    "button-foreground": "hsl(0, 0%, 100%)",
    danger: ui.gitDeleted,
    "danger-foreground": "hsl(0, 0%, 100%)",
    success: ui.gitUntracked,
    "success-foreground": "hsl(0, 0%, 100%)",
    warning: ui.gitModified,
    "warning-foreground": fg,
    "table-header": panel,
    "table-border": ui.border || ui.grid,
    "row-alt": ui.intervalBg || ui.selectedBg || panel,
    "form-border": ui.border,
    "form-focus": ui.actionFg,
    "status-neutral": ui.mutedFg,
    "status-active": ui.actionFg,
    "status-done": ui.gitUntracked,
    "status-error": ui.gitDeleted,
    "amount-in": ui.gitUntracked,
    "amount-out": ui.gitDeleted,
  };
}

/**
 * @param {Record<string, string>} ui
 * @returns {Record<string, string>}
 */
export function deriveTokens(ui) {
  return {
    comment: ui.mutedFg,
    string: ui.intervalFg || ui.weekdayHeader,
    number: ui.actionFg,
    boolean: ui.actionFg,
    keyword: ui.actionFg,
    control: ui.chartHighlight || ui.actionFg,
    operator: ui.mutedFg,
    punctuation: ui.mutedFg,
    type: ui.weekdayHeader || ui.intervalFg,
    typeBuiltin: ui.intervalFg,
    functionDef: ui.listFg || ui.windowFg,
    functionCall: ui.actionFg,
    variable: ui.windowFg,
    parameter: ui.promptFg || ui.windowFg,
    property: ui.weekdayHeader,
    constant: ui.chartHighlight,
    tag: ui.actionFg,
    tagBracket: ui.mutedFg,
    attribute: ui.intervalFg,
    jsxComponent: ui.actionFg,
    cssProperty: ui.gitUntracked,
    cssClass: ui.actionFg,
    cssId: ui.actionFg,
    cssValue: ui.intervalFg,
    escape: ui.quoteGlow || ui.intervalFg,
    heading: ui.actionFg,
    quoteText: ui.quoteText || ui.windowFg,
  };
}

export const WEB_STYLECLASSES = [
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
];

export const BIZ_STYLECLASSES = [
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
];
