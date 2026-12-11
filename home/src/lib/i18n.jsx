import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "vibe-themes-home-locale";

/** @typedef {"en"|"zh"|"ja"} Locale */

/** @type {{ id: Locale, labelKey: string, htmlLang: string }[]} */
export const LOCALES = [
  { id: "en", labelKey: "locale.en", htmlLang: "en" },
  { id: "zh", labelKey: "locale.zh", htmlLang: "zh-CN" },
  { id: "ja", labelKey: "locale.ja", htmlLang: "ja" },
];

/** @type {Record<Locale, Record<string, string>>} */
const STRINGS = {
  en: {
    "nav.home": "Home",
    "nav.studio": "Studio",
    "nav.docs": "Docs",
    "nav.demo": "Demo",
    "hint.home": "Overview",
    "hint.studio": "Prototype board",
    "hint.docs": "Docs & themes",
    "hint.demo": "Styleclass demo",
    "home.eyebrow": "Vibe Themes",
    "home.title": "Color that feels designed.",
    "home.lead":
      "A shared color library in four groups — Persona, Vibe, Festival, Country — with hand-crafted light and dark palettes. Open the studio board, browse themes in Docs, or exercise styleclasses in the demo — all driven by live --vibe-* tokens.",
    "home.cta.studio": "Open studio",
    "home.cta.catalog": "Browse themes",
    "home.meta": "{themes} themes · {families} families · {groups}",
    "home.composition": "Composition",
    "home.roomsTitle": "Four rooms, one token language",
    "home.roomsLead":
      "Persona moods, cinematic vibes, festival seasons, and cultural country palettes — each light and dark pair hand-crafted, not auto-inverted. Surfaces use the packaged styleclasses so prototypes stay honest to shipping UI.",
    "home.languageLead":
      "Each theme doc is a color understanding — how the hues feel — plus a lookfeel composite unique to that family.",
    "home.languageCta": "Read the design model →",
    "home.familyMeta": "{families} families · {themes} themes",
    "home.artboard": "Artboard / Landing · 1440",
    "home.quietTitle": "Quiet architecture",
    "home.quietLead": "Prototype hero with live theme wash.",
    "studio.pages": "Pages",
    "studio.inspect": "Inspect",
    "studio.fill": "Fill",
    "studio.accent": "Accent",
    "studio.panel": "Panel",
    "studio.openDemo": "Open controls demo →",
    "studio.board": "Studio board",
    "studio.title": "Prototype frames",
    "studio.lead":
      "Figma-like artboards using vibe styleclasses and Unsplash stills. Switch themes from the corner control — every surface follows.",
    "studio.layer.hero": "Hero frame",
    "studio.layer.product": "Product card",
    "studio.layer.editorial": "Editorial strip",
    "studio.layer.form": "Form panel",
    "studio.heroFrame": "Hero / Landing · 1440 × 900",
    "studio.heroTitle": "Design systems that breathe",
    "studio.heroLead": "A calm product shell with real photography — not abstract mesh gradients.",
    "studio.primary": "Primary",
    "studio.secondary": "Secondary",
    "studio.productFrame": "Product card · 420 × 520",
    "studio.materialTitle": "Material study",
    "studio.materialLead":
      "Soft paper surfaces, readable ink, and interval accents from the active palette.",
    "studio.quote": "Tokens over taste-of-the-week.",
    "studio.quoteCite": "Styleclass guideline",
    "studio.tone": "Tone",
    "studio.editorialFrame": "Editorial strip · 960 × 420",
    "studio.feature": "Feature",
    "studio.festivalTitle": "Festival seasons, not skins",
    "studio.festivalLead":
      "Each festival family carries its own light and dark craft — calendars, badges, and git marks stay legible.",
    "studio.viewFestival": "View Festival catalog",
    "studio.formFrame": "Form panel · vibe-panel / vibe-input",
    "studio.project": "Project",
    "studio.owner": "Owner",
    "studio.notes": "Notes",
    "studio.design": "Design",
    "studio.eng": "Engineering",
    "studio.notesDefault": "Prototype with stock photography; keep chrome quiet.",
    "studio.save": "Save frame",
    "studio.unsaved": "unsaved",
    "studio.fieldHint": "borders use git role colors when invalid",
    "studio.card.gallery": "Gallery mood",
    "studio.card.galleryCap": "surfaceBg wash",
    "studio.card.paper": "Paper study",
    "studio.card.paperCap": "quote + rating",
    "studio.card.night": "Night board",
    "studio.card.nightCap": "dark-ready tokens",
    "catalog.groups": "Groups",
    "catalog.familyMeta": "{families} families · {themes} themes",
    "catalog.designModel": "Design model →",
    "catalog.title": "Catalog",
    "catalog.independent":
      "Light and dark are independently authored palettes — not contrast inversions of each other.",
    "catalog.readModel": "Read the design model",
    "catalog.search": "Search families…",
    "catalog.scheme": "Scheme",
    "catalog.light": "Light",
    "catalog.dark": "Dark",
    "catalog.doc": "Doc",
    "catalog.empty": "No families match that filter.",
    "catalog.openDoc": "Color understanding →",
    "docs.filterThemes": "Filter themes…",
    "docs.orSwitcher": "Corner switcher · id",
    "docs.nav.design": "Design",
    "docs.nav.themes": "Themes",
    "docs.themeToolbar": "Theme list tools",
    "docs.viewMode": "List / icon view",
    "docs.viewList": "List (click: icons)",
    "docs.viewIcon": "Icons (click: list)",
    "docs.lookfeel": "Lookfeel",
    "docs.lookfeelLead":
      "A site-shaped composite unique to this theme — restyled by live --vibe-* tokens.",
    "docs.compositeLoading": "Loading lookfeel…",
    "docs.lookfeelMissing": "Lookfeel composite missing for this theme.",
    "docs.openLookfeel": "Full lookfeel →",
    "demo.scenes": "Scenes",
    "demo.loading": "Loading scene…",
    "demo.portal": "Portal",
    "demo.controls": "HTML5 controls",
    "demo.desktop": "Shell App",
    "demo.editor": "Text editor",
    "demo.prefs": "Preferences",
    "demo.erp": "Biz screen",
    "demo.statistics": "Statistics",
    "locale.aria": "Language",
    "locale.en": "English",
    "locale.zh": "简体中文",
    "locale.ja": "日本語",
  },
  zh: {
    "nav.home": "首页",
    "nav.studio": "工作室",
    "nav.docs": "文档",
    "nav.demo": "演示",
    "hint.home": "总览",
    "hint.studio": "原型画板",
    "hint.docs": "文档与主题",
    "hint.demo": "样式类演示",
    "home.eyebrow": "Vibe Themes",
    "home.title": "让颜色像被设计过一样。",
    "home.lead":
      "共享色库，四组——Persona、Vibe、Festival、Country——浅色与深色各自手作。打开工作室画板、在文档里浏览主题，或在演示里检验 styleclasses；一切由实时 --vibe-* 令牌驱动。",
    "home.cta.studio": "打开工作室",
    "home.cta.catalog": "浏览主题",
    "home.meta": "{themes} 个主题 · {families} 个家族 · {groups}",
    "home.composition": "构图",
    "home.roomsTitle": "四个房间，同一套令牌语言",
    "home.roomsLead":
      "Persona 气质、电影感 Vibe、节日季节、国家文化色板——浅深各自独立手作，不是自动反相。界面用打包的 styleclasses，原型贴近可上线 UI。",
    "home.languageLead":
      "每个主题文档只谈色彩理解——颜色如何被感知——并附带该主题专属的 lookfeel 构图。",
    "home.languageCta": "阅读设计模型 →",
    "home.familyMeta": "{families} 个家族 · {themes} 个主题",
    "home.artboard": "画板 / 落地页 · 1440",
    "home.quietTitle": "安静的建筑感",
    "home.quietLead": "带实时主题晕染的原型主视觉。",
    "studio.pages": "页面",
    "studio.inspect": "检查",
    "studio.fill": "填充",
    "studio.accent": "强调色",
    "studio.panel": "面板",
    "studio.openDemo": "打开控件演示 →",
    "studio.board": "工作室画板",
    "studio.title": "原型画框",
    "studio.lead": "类 Figma 画板，使用 vibe styleclasses 与摄影静帧。从角落切换主题——所有表面跟随变色。",
    "studio.layer.hero": "主视觉框",
    "studio.layer.product": "产品卡片",
    "studio.layer.editorial": "编辑条",
    "studio.layer.form": "表单面板",
    "studio.heroFrame": "主视觉 / 落地 · 1440 × 900",
    "studio.heroTitle": "会呼吸的设计系统",
    "studio.heroLead": "安静的产品壳配真实摄影——不是抽象网格渐变。",
    "studio.primary": "主按钮",
    "studio.secondary": "次按钮",
    "studio.productFrame": "产品卡 · 420 × 520",
    "studio.materialTitle": "材质研究",
    "studio.materialLead": "柔软纸面、可读墨色，以及当前色板的间隔强调。",
    "studio.quote": "令牌优先于当周口味。",
    "studio.quoteCite": "Styleclass 指南",
    "studio.tone": "色调",
    "studio.editorialFrame": "编辑条 · 960 × 420",
    "studio.feature": "专题",
    "studio.festivalTitle": "节日季节，不是皮肤",
    "studio.festivalLead": "每个节日家族都有独立的浅/深色工艺——日历、徽章与 git 标记保持可读。",
    "studio.viewFestival": "查看 Festival 目录",
    "studio.formFrame": "表单面板 · vibe-panel / vibe-input",
    "studio.project": "项目",
    "studio.owner": "负责人",
    "studio.notes": "备注",
    "studio.design": "设计",
    "studio.eng": "工程",
    "studio.notesDefault": "用库存摄影做原型；界面铬保持安静。",
    "studio.save": "保存画框",
    "studio.unsaved": "未保存",
    "studio.fieldHint": "校验失败时边框使用 git 角色色",
    "studio.card.gallery": "画廊氛围",
    "studio.card.galleryCap": "surfaceBg 晕染",
    "studio.card.paper": "纸面研究",
    "studio.card.paperCap": "引用 + 评分",
    "studio.card.night": "夜间画板",
    "studio.card.nightCap": "深色就绪令牌",
    "catalog.groups": "分组",
    "catalog.familyMeta": "{families} 个家族 · {themes} 个主题",
    "catalog.designModel": "设计模型 →",
    "catalog.title": "目录",
    "catalog.independent": "浅色与深色是独立手作的色板——不是彼此的对比度反相。",
    "catalog.readModel": "阅读设计模型",
    "catalog.search": "搜索家族…",
    "catalog.scheme": "色系",
    "catalog.light": "浅色",
    "catalog.dark": "深色",
    "catalog.doc": "文档",
    "catalog.empty": "没有匹配该筛选的家族。",
    "catalog.openDoc": "色彩理解 →",
    "docs.filterThemes": "筛选主题…",
    "docs.orSwitcher": "角落切换器 · id",
    "docs.nav.design": "设计",
    "docs.nav.themes": "主题",
    "docs.themeToolbar": "主题列表工具",
    "docs.viewMode": "列表 / 图标视图",
    "docs.viewList": "列表（点按切换图标）",
    "docs.viewIcon": "图标（点按切换列表）",
    "docs.lookfeel": "Lookfeel",
    "docs.lookfeelLead": "该主题独有的站点形构图——由实时 --vibe-* 令牌上色。",
    "docs.compositeLoading": "加载 lookfeel…",
    "docs.lookfeelMissing": "该主题缺少 lookfeel 构图。",
    "docs.openLookfeel": "完整 lookfeel →",
    "demo.scenes": "场景",
    "demo.loading": "加载场景…",
    "demo.portal": "门户",
    "demo.controls": "HTML5 控件",
    "demo.desktop": "壳应用",
    "demo.editor": "文本编辑器",
    "demo.prefs": "偏好设置",
    "demo.erp": "业务屏",
    "demo.statistics": "统计",
    "locale.aria": "语言",
    "locale.en": "English",
    "locale.zh": "简体中文",
    "locale.ja": "日本語",
  },
  ja: {
    "nav.home": "ホーム",
    "nav.studio": "スタジオ",
    "nav.docs": "ドキュメント",
    "nav.demo": "デモ",
    "hint.home": "概要",
    "hint.studio": "プロトタイプ板",
    "hint.docs": "ドキュメントとテーマ",
    "hint.demo": "スタイルクラスデモ",
    "home.eyebrow": "Vibe Themes",
    "home.title": "設計された色の感触を。",
    "home.lead":
      "共有カラーライブラリは Persona / Vibe / Festival / Country の4群。ライトとダークはそれぞれ手作り。スタジオ、Docs、デモで styleclasses を試し、ライブの --vibe-* トークンで駆動します。",
    "home.cta.studio": "スタジオを開く",
    "home.cta.catalog": "テーマを見る",
    "home.meta": "{themes} テーマ · {families} ファミリー · {groups}",
    "home.composition": "構成",
    "home.roomsTitle": "4つの部屋、ひとつのトークン言語",
    "home.roomsLead":
      "Persona の気分、映画的 Vibe、祭りの季節、国の文化パレット——ライト／ダークは自動反転ではなく独立した設計。パッケージされた styleclasses で出荷 UI に正直なまま試作できます。",
    "home.languageLead":
      "各テーマ文書は色の理解——色がどう感じられるか——と、そのテーマ専用の lookfeel 構図です。",
    "home.languageCta": "デザインモデルを読む →",
    "home.familyMeta": "{families} ファミリー · {themes} テーマ",
    "home.artboard": "アートボード / LP · 1440",
    "home.quietTitle": "静かな建築感",
    "home.quietLead": "ライブテーマウォッシュのあるヒーロー。",
    "studio.pages": "ページ",
    "studio.inspect": "検査",
    "studio.fill": "塗り",
    "studio.accent": "アクセント",
    "studio.panel": "パネル",
    "studio.openDemo": "コントロールデモへ →",
    "studio.board": "スタジオボード",
    "studio.title": "プロトタイプフレーム",
    "studio.lead":
      "Figma 風アートボード。vibe styleclasses と Unsplash 静止画を使用。角の切替で全サーフェスが追従します。",
    "studio.layer.hero": "ヒーロー枠",
    "studio.layer.product": "プロダクトカード",
    "studio.layer.editorial": "エディトリアル",
    "studio.layer.form": "フォームパネル",
    "studio.heroFrame": "ヒーロー / LP · 1440 × 900",
    "studio.heroTitle": "呼吸するデザインシステム",
    "studio.heroLead": "落ち着いたプロダクトシェルと実写——抽象メッシュではない。",
    "studio.primary": "プライマリ",
    "studio.secondary": "セカンダリ",
    "studio.productFrame": "プロダクトカード · 420 × 520",
    "studio.materialTitle": "マテリアル研究",
    "studio.materialLead": "柔らかい紙面、読めるインク、アクティブパレットの interval アクセント。",
    "studio.quote": "週替わりの好みよりトークンを。",
    "studio.quoteCite": "Styleclass ガイド",
    "studio.tone": "トーン",
    "studio.editorialFrame": "エディトリアル · 960 × 420",
    "studio.feature": "特集",
    "studio.festivalTitle": "祭りの季節、スキンではない",
    "studio.festivalLead":
      "各 Festival ファミリーは独自のライト／ダーク——カレンダー、バッジ、git マークが読めるまま。",
    "studio.viewFestival": "Festival カタログへ",
    "studio.formFrame": "フォーム · vibe-panel / vibe-input",
    "studio.project": "プロジェクト",
    "studio.owner": "担当",
    "studio.notes": "メモ",
    "studio.design": "デザイン",
    "studio.eng": "エンジニアリング",
    "studio.notesDefault": "ストック写真で試作。クロームは静かに。",
    "studio.save": "フレームを保存",
    "studio.unsaved": "未保存",
    "studio.fieldHint": "無効時の枠は git ロール色",
    "studio.card.gallery": "ギャラリーの気分",
    "studio.card.galleryCap": "surfaceBg ウォッシュ",
    "studio.card.paper": "紙の研究",
    "studio.card.paperCap": "引用 + 評価",
    "studio.card.night": "ナイトボード",
    "studio.card.nightCap": "ダーク向けトークン",
    "catalog.groups": "グループ",
    "catalog.familyMeta": "{families} ファミリー · {themes} テーマ",
    "catalog.designModel": "デザインモデル →",
    "catalog.title": "カタログ",
    "catalog.independent": "ライトとダークは独立した手作りパレット——コントラスト反転ではありません。",
    "catalog.readModel": "デザインモデルを読む",
    "catalog.search": "ファミリーを検索…",
    "catalog.scheme": "スキーム",
    "catalog.light": "ライト",
    "catalog.dark": "ダーク",
    "catalog.doc": "文書",
    "catalog.empty": "条件に合うファミリーがありません。",
    "catalog.openDoc": "色の理解 →",
    "docs.filterThemes": "テーマを絞り込み…",
    "docs.orSwitcher": "角のスイッチャー · id",
    "docs.nav.design": "デザイン",
    "docs.nav.themes": "テーマ",
    "docs.themeToolbar": "テーマ一覧ツール",
    "docs.viewMode": "リスト / アイコン表示",
    "docs.viewList": "リスト（クリックでアイコン）",
    "docs.viewIcon": "アイコン（クリックでリスト）",
    "docs.lookfeel": "Lookfeel",
    "docs.lookfeelLead": "このテーマ固有のサイト形構図——ライブの --vibe-* で彩色。",
    "docs.compositeLoading": "lookfeel を読み込み中…",
    "docs.lookfeelMissing": "このテーマの lookfeel 構図がありません。",
    "docs.openLookfeel": "フル lookfeel →",
    "demo.scenes": "シーン",
    "demo.loading": "シーン読込中…",
    "demo.portal": "ポータル",
    "demo.controls": "HTML5 コントロール",
    "demo.desktop": "シェルアプリ",
    "demo.editor": "テキストエディタ",
    "demo.prefs": "設定",
    "demo.erp": "業務画面",
    "demo.statistics": "統計",
    "locale.aria": "言語",
    "locale.en": "English",
    "locale.zh": "简体中文",
    "locale.ja": "日本語",
  },
};

const LocaleCtx = createContext({
  locale: /** @type {Locale} */ ("en"),
  setLocale: /** @type {(l: Locale) => void} */ (() => {}),
  t: /** @type {(key: string, vars?: Record<string, string|number>) => string} */ ((k) => k),
  locales: LOCALES,
});

/** @param {string} raw @param {Record<string, string|number>} [vars] */
function format(raw, vars) {
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : `{${k}}`));
}

function readStored() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "en" || v === "zh" || v === "ja") return v;
  } catch {
    /* ignore */
  }
  return "en";
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(/** @type {Locale} */ ("en"));

  useEffect(() => {
    setLocaleState(readStored());
  }, []);

  useEffect(() => {
    const meta = LOCALES.find((l) => l.id === locale);
    document.documentElement.lang = meta?.htmlLang || "en";
  }, [locale]);

  const setLocale = (next) => {
    const loc = LOCALES.some((l) => l.id === next) ? next : "en";
    setLocaleState(loc);
    try {
      localStorage.setItem(STORAGE_KEY, loc);
    } catch {
      /* ignore */
    }
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      locales: LOCALES,
      t: (key, vars) =>
        format(STRINGS[locale][key] || STRINGS.en[key] || key, vars),
    }),
    [locale],
  );

  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

export function useLocale() {
  return useContext(LocaleCtx);
}
