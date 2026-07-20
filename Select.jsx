import React from "react";

export function IconButton({ icon, label, href, onClick, tone = "default" }) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      onClick={onClick}
      aria-label={label}
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "44px",
        height: "44px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius-full)",
        border: "var(--border-w) solid var(--border-default)",
        background: tone === "filled" ? "var(--bg-surface)" : "transparent",
        cursor: "pointer",
        textDecoration: "none",
        transition: "border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)",
        borderColor: hover ? "var(--border-neon)" : "var(--border-default)",
        boxShadow: hover ? "var(--shadow-glow-neon)" : "none",
      }}
    >
      <span
        style={{ width: 20, height: 20, display: "inline-block" }}
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    </Tag>
  );
}
