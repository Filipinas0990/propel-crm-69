import { Zap } from "lucide-react";

interface KelmorLogoProps {
  variant?: "light" | "dark";
  size?: number;
}

const KelmorLogo = ({ variant = "dark", size = 22 }: KelmorLogoProps) => {
  const textColor = variant === "light" ? "#fff" : "#05091a";
  const boxSize = Math.round(size * 1.27);
  const iconSize = Math.round(size * 0.82);

  return (
    <a
      href="/"
      style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}
      aria-label="kelmor"
    >
      <span
        style={{
          display: "grid", placeItems: "center",
          width: boxSize, height: boxSize,
          borderRadius: Math.round(boxSize * 0.28),
          background: "linear-gradient(135deg, #1452B0, #3b82f6)",
          boxShadow: "0 4px 14px rgba(20,82,176,0.45)",
          flexShrink: 0,
        }}
      >
        <Zap size={iconSize} color="#fff" strokeWidth={2.5} fill="#fff" />
      </span>
      <span style={{ fontWeight: 700, fontSize: size, color: textColor, letterSpacing: "-0.02em", lineHeight: 1 }}>
        kelmor
      </span>
    </a>
  );
};

export default KelmorLogo;
