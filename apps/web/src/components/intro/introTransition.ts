export function getIntroExitTransition(reduceMotion: boolean) {
  return {
    duration: reduceMotion ? 0.12 : 0.5,
    ease: [0.76, 0, 0.24, 1] as const,
  };
}
