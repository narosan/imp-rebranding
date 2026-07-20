import React from "react";

const sizes = {
  md: { padding: "12px 24px", fontSize: "15px" },
  sm: { padding: "8px 18px", fontSize: "13px" },
};

function variantStyle(variant) {
  switch (variant) {
    case "secondary":
      return {
        background: "transparent",
        color: "var(--text-primary)",
        border: "var(--border-w-thick) solid var(--border-strong)",
      };
    case "ghost":
      return {
        background: "transparent",
        color: "var(--accent-primary)",
        border: "var(--border-w) solid transparent",
      };
    case "on-light":
      return {
        background: "var(--color-black)",
        color: "var(--color-offwhite)",
        border: "var(--border-w-thick) solid var(--color-black)",
      };
    default:
      return {
        background: "var(--accent-primary)",
        color: "var(--accent-primary-ink)",
        border: "var(--border-w-thick) solid var(--accent-primary)",
      };
  }
}

export function Button({ children, variant = "primary", size = "md", disabled, icon, onClick, type = "button" }) {
  const [hover, setHover] = React.useState(false);
  const base = variantStyle(variant);
  const hoverStyle =
    !disabled && hover
      ? variant === "primary"
        ? { boxShadow: "var(--shadow-glow-neon)" }
        : variant === "secondary"
        ? { borderColor: "var(--accent-primary)", color: "var(--accent-primary)" }
        : variant === "ghost"
        ? { textDecoration: "underline" }
        : { boxShadow: "var(--shadow-card)" }
      : {};
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: "var(--weight-77-bold)",
        letterSpacing: "var(--tracking-wide)",
        textTransform: "uppercase",
        borderRadius: "var(--radius-full)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        transition: "box-shadow var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
        transform: hover && !disabled ? "scale(0.98)" : "scale(1)",
        ...sizes[size],
        ...base,
        ...hoverStyle,
      }}
    >
      {icon}
      {children}
    </button>
  );
}
