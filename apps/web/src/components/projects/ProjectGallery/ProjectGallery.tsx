"use client";

import { motion } from "framer-motion";
import { press, reveal } from "@/components/motion";
import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { coverPreview } from '../coverPreview';
import type { Project } from "@/data/projects";
import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  media: Project["media"];
  cover: string;
}

export default function ProjectGallery({ media, cover }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isIOS =
    typeof navigator !== "undefined" &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);

  const getVideoType = (url?: string) => {
    if (!url) return undefined;
    const cleanUrl = url.split("?")[0];
    const extension = cleanUrl.split(".").pop()?.toLowerCase();

    switch (extension) {
      case "mp4":
      case "m4v":
        return "video/mp4";
      case "mov":
        return "video/quicktime";
      case "webm":
        return "video/webm";
      default:
        return undefined;
    }
  };

  const getSourceType = (url?: string, providedType?: string) => {
    if (providedType) return providedType;
    if (!url) return undefined;
    const cleanUrl = url.split("?")[0];

    if (isIOS) {
      return "video/mp4";
    }

    return getVideoType(cleanUrl);
  };

  const renderVideoSources = (
    url?: string,
    sources?: Array<{ url: string; type?: string }>
  ) => {
    if (sources && sources.length) {
      return sources.map((source) => (
        <source
          key={`${source.url}-${source.type ?? "auto"}`}
          src={source.url}
          type={getSourceType(source.url, source.type)}
        />
      ));
    }

    if (!url) return null;
    return <source src={url} type={getSourceType(url)} />;
  };

  function openLightbox(index: number) {
    gallery.current?.querySelectorAll("video").forEach(video => video.pause());
    setLightboxIndex(index);
    dialog.current?.showModal();
  }

  function move(direction: number) {
    setLightboxIndex(index => index === null ? null : (index + direction + media.length) % media.length);
  }

  const active = lightboxIndex === null ? null : media[lightboxIndex];

  return (
    <>
      <div className={styles.gallery} ref={gallery}>
        {media.map((item, index) => (
          <motion.div {...reveal} className={styles.item} key={index}>
            {item.type === "image" ? (
              <motion.button {...press} className={styles.image} onClick={() => openLightbox(index)}
                aria-label={`Enlarge image ${index + 1}`}>
                <img src={item.url} loading={index ? "lazy" : "eager"} decoding="async"
                  alt={`Gallery item ${index + 1}`} />
                <Maximize2 />
              </motion.button>
            ) : (
              <>
                <video controls playsInline poster={item.thumbnail || (index === 0 ? coverPreview(cover) || cover : undefined)}
                  preload={item.thumbnail || index === 0 ? "none" : "metadata"}>
                  {renderVideoSources(item.url, item.sources)}
                </video>
                <motion.button {...press} className={styles.expand} aria-label={`Enlarge video ${index + 1}`}
                  onClick={() => openLightbox(index)}>
                  <Maximize2 size={18} />
                </motion.button>
              </>
            )}
          </motion.div>
        ))}
      </div>

      <dialog ref={dialog} className={styles.lightbox} aria-label="Project gallery"
        onClose={() => setLightboxIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.target instanceof HTMLVideoElement) return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}>
        <motion.button {...press} className={styles.close} aria-label="Close gallery" onClick={() => dialog.current?.close()}>
          <X />
        </motion.button>
        {active && lightboxIndex !== null && (
          <>
            {active.type === "video" ? (
              <motion.video initial={{ opacity: 0.7 }} animate={{ opacity: 1 }} key={lightboxIndex} poster={active.thumbnail} autoPlay={!isIOS} muted={!isIOS} controls playsInline>
                {renderVideoSources(active.url, active.sources)}
              </motion.video>
            ) : (
              <motion.img key={lightboxIndex} initial={{ scale: 0.97 }} animate={{ scale: 1 }} src={active.url} alt={`Gallery item ${lightboxIndex + 1}`} />
            )}
            {media.length > 1 && (
              <div className={styles.controls}>
                <motion.button {...press} aria-label="Previous item" onClick={() => move(-1)}><ChevronLeft /></motion.button>
                <span aria-live="polite">{lightboxIndex + 1} / {media.length}</span>
                <motion.button {...press} aria-label="Next item" onClick={() => move(1)}><ChevronRight /></motion.button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
