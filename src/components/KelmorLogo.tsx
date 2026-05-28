// Kelmor brand logo — "kelmor" wordmark + bolt icon
// Use variant="light" on dark backgrounds, variant="dark" on light backgrounds

type LogoVariant = "light" | "dark";

interface KelmorLogoProps {
  variant?: LogoVariant;
  size?: number; // font size in px, icon scales proportionally
}

const BoltIcon = ({ size, color }: { size: number; color: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: "inline-block", flexShrink: 0 }}
  >
    {/* square base */}
    <rect x="1" y="6" width="13" height="13" rx="3" fill={color} />
    {/* bolt arrow */}
    <path d="M12 12 L23 7 L18 12 L23 17 Z" fill={color} />
  </svg>
);

const KelmorLogo = ({ variant = "light", size = 22 }: KelmorLogoProps) => {
  const textColor = variant === "light" ? "#f5f3ee" : "#1452B0";
  const iconColor = "#2d3142";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, lineHeight: 1 }}>
      <span
        style={{
          fontSize: size,
          fontWeight: 900,
          color: textColor,
          letterSpacing: "-0.025em",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        kelmor
      </span>
      <BoltIcon size={Math.round(size * 0.82)} color={iconColor} />
    </div>
  );
};

export default KelmorLogo;
