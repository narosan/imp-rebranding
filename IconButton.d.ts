import React from "react";
import { Tag } from "../core/Tag.jsx";
import { IconButton } from "../core/IconButton.jsx";

export function ArtistCard({ name, genres = [], photo, instagramUrl, spotifyUrl, youtubeUrl, icons = {}, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--bg-surface)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        cursor: onClick ? "pointer" : "default",
        border: "var(--border-w) solid " + (hover ? "var(--border-neon)" : "var(--border-default)"),
        transition: "border-color var(--dur-base) var(--ease-standard)",
        width: "260px",
        fontFamily: "var(--font-body)",
      }}
    >
      <div style={{ width: "100%", height: "260px", background: "#000", position: "relative" }}>
        {photo && <img src={photo} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(1) contrast(1.1)" }} />}
      </div>
      <div style={{ padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <div>
          <div style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)", fontWeight: "var(--weight-97-black)", fontSize: "22px", textTransform: "uppercase", lineHeight: 1 }}>{name}</div>
          <div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap" }}>
            {genres.map((g) => <Tag key={g}>{g}</Tag>)}
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {instagramUrl && icons.instagram && <IconButton icon={icons.instagram} label="Instagram" href={instagramUrl} />}
          {spotifyUrl && icons.spotify && <IconButton icon={icons.spotify} label="Spotify" href={spotifyUrl} />}
          {youtubeUrl && icons.youtube && <IconButton icon={icons.youtube} label="YouTube" href={youtubeUrl} />}
        </div>
      </div>
    </div>
  );
}
