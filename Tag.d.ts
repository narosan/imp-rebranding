import React from "react";

export function TrackCard({ title, artist, cover, spotifyUrl, icons = {} }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-3) var(--space-4)",
        borderRadius: "var(--radius-sm)",
        background: hover ? "var(--bg-surface-raised)" : "transparent",
        transition: "background var(--dur-fast) var(--ease-standard)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div style={{ width: "52px", height: "52px", borderRadius: "var(--radius-sm)", background: "#000", flexShrink: 0, overflow: "hidden" }}>
        {cover && <img src={cover} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1)" }} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: "var(--text-primary)", fontWeight: "var(--weight-65-medium)", fontSize: "var(--fs-body)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        <div style={{ color: "var(--text-secondary)", fontSize: "var(--fs-caption)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>{artist}</div>
      </div>
      {spotifyUrl && icons.spotify && (
        <a href={spotifyUrl} target="_blank" rel="noopener noreferrer" aria-label="Ouvir no Spotify"
          style={{ width: "20px", height: "20px", flexShrink: 0, color: "var(--accent-primary)" }}
          dangerouslySetInnerHTML={{ __html: icons.spotify }} />
      )}
    </div>
  );
}
