export default function Frame({ title, size = "md", className = "", children }) {
  const widths = {
    sm: "max-w-[320px]",
    md: "max-w-[560px]",
    lg: "max-w-[820px]",
    xl: "max-w-[1080px]",
  };

  return (
    <div className={`w-full ${widths[size] || widths.md} ${className}`}>
      {title ? <div className="fig-label mb-1.5 pl-0.5">{title}</div> : null}
      <div className="fig-frame overflow-hidden rounded-lg vibe-surface">{children}</div>
    </div>
  );
}
