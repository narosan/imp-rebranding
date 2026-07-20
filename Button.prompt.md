export interface ArtistCardProps {
  name: string;
  genres?: string[];
  photo?: string;
  instagramUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  /** raw SVG strings for IconButton, e.g. {instagram: svgText, spotify: svgText, youtube: svgText} */
  icons?: { instagram?: string; spotify?: string; youtube?: string };
  onClick?: () => void;
}
