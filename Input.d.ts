import { ReactNode } from "react";

export interface ButtonProps {
  children: ReactNode;
  /** primary = neon fill; secondary = outlined; ghost = text-only; on-light = for use on mint content cards */
  variant?: "primary" | "secondary" | "ghost" | "on-light";
  size?: "md" | "sm";
  disabled?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}
