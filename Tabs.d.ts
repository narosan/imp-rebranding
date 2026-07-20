import React from "react";

export function Tag({ children, tone = "neutral" }) {
  const toneStyle =
    tone === "neon"
      ? { color: "var(--accent-primary-ink)", background: "var(--accent-primary)" }
      : tone === "purple"
      ? { color: "var(--accent-secondary-ink)", background: "var(--accent-secondary)" }
      : { color: "var(--text-primary)", background: "transparent", border: "var(--border-w) solid var(--border-default)" };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: "var(--font-body)",
        fontWeight: "var(--weight-65-medium)",
        fontSize: "var(--fs-caption)",
        textTransform: "uppercase",
        letterSpacing: "var(--tracking-wide)",
        padding: "5px 14px",
        borderRadius: "var(--radius-full)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}
