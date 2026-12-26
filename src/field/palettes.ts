import type { CSSProperties } from "react";
import type { SceneName } from "./shaders";

export interface Palette {
  bg: string;
  ink: string; // resting pixels
  accent: string; // pixels that mean something
  text: string;
  dark: boolean;
}

// The page runs from a stormy night to a clear morning.
export const PALETTES: Record<SceneName, Palette> = {
  night: { bg: "#0b0c10", ink: "#a9adb8", accent: "#ff5a26", text: "#f3f1ea", dark: true },
  answer: { bg: "#1739e0", ink: "#f3f1ea", accent: "#ffd02e", text: "#ffffff", dark: true },
  bridge: { bg: "#d5dde0", ink: "#17202b", accent: "#e8420f", text: "#10161e", dark: false },
  earth: { bg: "#0b0c10", ink: "#8d93a3", accent: "#ff5a26", text: "#f3f1ea", dark: true },
  australia: { bg: "#0b0c10", ink: "#5b606e", accent: "#ff5a26", text: "#f3f1ea", dark: true },
  card: { bg: "#ff5326", ink: "#160703", accent: "#fff3df", text: "#160703", dark: false },
  flask: { bg: "#ffc629", ink: "#1b1405", accent: "#1739e0", text: "#1b1405", dark: false },
  glyph: { bg: "#f4f2ec", ink: "#15161a", accent: "#e8420f", text: "#15161a", dark: false },
  letter: { bg: "#1739e0", ink: "#f3f1ea", accent: "#ffd02e", text: "#ffffff", dark: true },
  dust: { bg: "#f4f2ec", ink: "#15161a", accent: "#e8420f", text: "#15161a", dark: false },
  morning: { bg: "#b9d9f5", ink: "#12325c", accent: "#ff5a26", text: "#0a1c36", dark: false },
};

/** Colours for a section, used by its text and as a plain background if WebGL is missing. */
export const sceneVars = (scene: SceneName) =>
  ({
    "--scene-bg": PALETTES[scene].bg,
    "--scene-text": PALETTES[scene].text,
    "--scene-accent": PALETTES[scene].accent,
  }) as CSSProperties;
