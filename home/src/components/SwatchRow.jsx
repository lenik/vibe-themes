const ORDER = [
  "windowBg",
  "surfaceBg",
  "panelBg",
  "actionFg",
  "intervalFg",
  "border",
];

export default function SwatchRow({ swatches, compact = false }) {
  const keys = ORDER.filter((k) => swatches?.[k]);
  return (
    <div className={`flex ${compact ? "gap-1" : "gap-1.5"}`}>
      {keys.map((key) => (
        <span
          key={key}
          title={key}
          className={`rounded-full border border-[color:color-mix(in_srgb,var(--vibe-border)_70%,transparent)] ${
            compact ? "h-3.5 w-3.5" : "h-5 w-5"
          }`}
          style={{ background: swatches[key] }}
        />
      ))}
    </div>
  );
}
