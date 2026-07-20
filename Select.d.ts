export interface IconButtonProps {
  /** raw SVG markup string, e.g. from assets/icons/*.svg */
  icon: string;
  label: string;
  href?: string;
  onClick?: () => void;
  tone?: "default" | "filled";
}
