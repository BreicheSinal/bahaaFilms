import { getIntroExitTransition } from "./introTransition";

export const INTRO_DURATION_MS = 4000;
export const INTRO_HOLD_MS = INTRO_DURATION_MS - getIntroExitTransition(false).duration * 1000;
export const INTRO_FPS = 24;

export function formatTimecode(elapsedMs: number) {
  const frames = Math.floor(elapsedMs * INTRO_FPS / 1000);
  const seconds = Math.floor(frames / INTRO_FPS);
  return `00:00:${String(seconds).padStart(2, "0")}:${String(frames % INTRO_FPS).padStart(2, "0")}`;
}
