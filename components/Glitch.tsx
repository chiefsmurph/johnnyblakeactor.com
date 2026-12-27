import { ReactNode } from "react";

// Content is always rendered on first paint. `delay` is kept so call sites stay unchanged but is
// ignored on purpose: staggered reveals read as generated-site tells and hid content for seconds.
export function Glitch({
  className,
  children,
  style,
  breathe,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: React.CSSProperties;
  breathe?: boolean;
}) {
  return (
    <div
      className={`${className ?? ""} ${breathe ? "animate-breath" : ""}`}
      style={style}
    >
      {children}
    </div>
  );
}
