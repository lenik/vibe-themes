/** Abstract brand mark — stacked soft discs suggesting a palette, not letterforms. */
export default function BrandMark({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 28"
      width="28"
      height="28"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="28" height="28" rx="7" fill="currentColor" opacity="0.14" />
      <circle cx="11" cy="12" r="6.2" fill="currentColor" opacity="0.55" />
      <circle cx="17.5" cy="11.5" r="5.4" fill="currentColor" opacity="0.78" />
      <circle cx="14.5" cy="17.2" r="5.1" fill="currentColor" opacity="0.42" />
      <circle cx="14" cy="13.5" r="2.2" fill="var(--vibe-surface-bg, #fff)" opacity="0.92" />
    </svg>
  );
}
