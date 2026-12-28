"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { easeOut, press } from "@/components/motion";
import Link from "next/link";
import { coverPreview } from "@/components/projects/coverPreview";
import CoverImage from "@/components/projects/CoverImage";
import { useGetProjectsQuery } from "@/store/projectsApi";
import { selectHeroSlides } from "./heroSlides";
import styles from "./Hero.module.css";

export default function Hero({ introVisible }: { introVisible: boolean }) {
  const { data: projects = [] } = useGetProjectsQuery();
  const slides = useMemo(() => selectHeroSlides(projects), [projects]);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState("");
  const [paused, setPaused] = useState(false);
  const target = slides[index] || slides[0];
  const displayed = shown || slides[0];
  const position = slides.indexOf(displayed);
  const current = projects.find(project => displayed && project.coverImage?.trim() === displayed);

  useEffect(() => {
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (introVisible || paused || slides.length < 2 || target !== shown) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % slides.length), 6000);
    return () => window.clearTimeout(timer);
  }, [index, introVisible, paused, shown, target, slides.length]);

  function selectSlide(next: number) {
    setPaused(true);
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section id="home" className={styles.hero} aria-label="Bahaa Films">
      <div className={styles.media}>
        <AnimatePresence>
          {slides.map((src, i) => (src === target || src === shown) && (
            <motion.div
              className={styles.slide}
              data-football={Boolean(coverPreview(src))}
              key={src}
              initial={{ opacity: 0 }}
              animate={{ opacity: src === shown ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <CoverImage
                src={coverPreview(src) ? "/football-hero.webp" : src}
                alt=""
                sizes="100vw"
                priority={i === 0}
                onLoad={() => { if (target === src) setShown(src); }}
                onError={() => setPaused(true)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className={styles.container}>
        <motion.div
          className={styles.copy}
          initial={{ y: 18 }}
          animate={{ y: introVisible ? 24 : 0 }}
          transition={{ duration: 0.65, ease: easeOut }}
        >
          <div>
            <p className={styles.kicker}>Film &amp; Photography <span /> Lebanon</p>
            <h1>Bahaa <em>Films</em></h1>
          </div>
          <Link href="/projects" className={styles.primary}>
            Explore work <ArrowUpRight size={21} />
          </Link>
        </motion.div>
        <div className={styles.rail}>
          {current && (
            <Link href={`/projects/${current.slug}`} className={styles.caption}>
              <span>{String(position + 1).padStart(2, "0")}</span>
              <motion.strong key={current.slug} initial={{ opacity: 0.6, y: 5 }} animate={{ opacity: 1, y: 0 }}>
                {current.title}
              </motion.strong>
              <ArrowUpRight size={16} />
            </Link>
          )}
          {slides.length > 1 && (
            <>
              <div className={styles.timeline} role="group" aria-label="Select a slide">
                {slides.map((src, i) => (
                  <button key={src} aria-label={`Show slide ${i + 1}`}
                    aria-current={i === position} onClick={() => selectSlide(i)}>
                    {i === position && <motion.span layoutId="hero-marker" transition={{ duration: 0.35, ease: easeOut }} />}
                  </button>
                ))}
              </div>
              <div className={styles.controls}>
                <motion.button {...press} aria-label="Previous slide" onClick={() => selectSlide(index - 1)}><ArrowLeft /></motion.button>
                <motion.button {...press} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </motion.button>
                <motion.button {...press} aria-label="Next slide" onClick={() => selectSlide(index + 1)}><ArrowRight /></motion.button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
