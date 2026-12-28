"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { easeOut } from "@/components/motion";
import { getIntroExitTransition } from "./introTransition";
import { formatTimecode, INTRO_FPS, INTRO_HOLD_MS } from "./introTiming";
import styles from "./CinematicIntro.module.css";

const exit = getIntroExitTransition(false);

export default function CinematicIntro({ onExit }: { onExit: () => void }) {
  const timecode = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const start = performance.now();
    dialog.current?.focus({ preventScroll: true });

    const clock = window.setInterval(() => {
      if (timecode.current) timecode.current.textContent = formatTimecode(performance.now() - start);
    }, 1000 / INTRO_FPS);

    const timer = window.setTimeout(onExit, INTRO_HOLD_MS);
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onExit();
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearInterval(clock);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onExit]);

  return (
    <motion.div
      ref={dialog}
      tabIndex={-1}
      className={styles.intro}
      role="dialog"
      aria-modal="true"
      aria-label="Bahaa Films intro"
      onKeyDown={event => {
        if (event.key === "Tab") {
          event.preventDefault();
          skip.current?.focus();
        }
      }}
    >
      <motion.div className={styles.upper} exit={{ y: "-100%" }} transition={exit} />
      <motion.div className={styles.lower} exit={{ y: "100%" }} transition={exit} />

      <motion.div className={styles.stage} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
        <div className={styles.lens} aria-hidden="true">
          <svg viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="287" />
            <circle cx="300" cy="300" r="258" />
            <circle cx="300" cy="300" r="235" />
            {Array.from({ length: 120 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 3} 300 300)`}
                d={i % 10 === 0 ? "M300 19v14" : "M300 19v5"} />
            ))}
          </svg>
        </div>

        <motion.div className={styles.focus} aria-hidden="true"
          initial={{ scale: 1.4, opacity: 0 }}
          animate={{ scale: [1.4, 0.94, 1], opacity: [0, 1, 0.68] }}
          transition={{ duration: 0.85, ease: easeOut }}>
          <i /><i /><i /><i />
        </motion.div>
        <motion.img
          className={styles.logo}
          src="/bh-logo.png"
          alt="Bahaa Films"
          initial={{ opacity: 0, scale: 1.14, filter: "invert(1) blur(14px)" }}
          animate={{ opacity: 1, scale: 1, filter: "invert(1) blur(0px)" }}
          transition={{ delay: 0.12, duration: 0.9, ease: easeOut }}
        />

        <div className={styles.monitor} aria-hidden="true">
          <span className={styles.recording}><i /> REC</span>
          <span ref={timecode}>{formatTimecode(0)}</span>
        </div>
        <div className={styles.transport}>
          <div className={styles.track} aria-hidden="true">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: INTRO_HOLD_MS / 1000, ease: "linear" }} />
          </div>
          <button ref={skip} type="button" className={styles.skip} onClick={onExit}>
            Skip intro <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
