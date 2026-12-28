"use client";

import { motion } from "framer-motion";
import { reveal } from "@/components/motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coverPreview } from "../coverPreview";
import CoverImage from "@/components/projects/CoverImage";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  const preview = coverPreview(project.coverImage);
  return (
    <motion.article {...reveal} layout="position" whileTap={{ scale: 0.99 }}>
      <Link className={styles.card} href={`/projects/${project.slug}`}>
        <div className={styles.frame} style={preview ? { backgroundImage: `url(${preview})` } : undefined}>
          <CoverImage
            sizes="(max-width: 700px) 100vw, (min-width: 1280px) 610px, 50vw"
            src={project.coverImage}
            alt=""
            className={styles.image}
          />
        </div>
        <div className={styles.caption}>
          <h3>{project.title}</h3>
          <ArrowUpRight aria-hidden="true" />
        </div>
        <div className={styles.meta}>
          {project.tags.slice(0, 3).join(" / ")}
          <time dateTime={project.date}>{new Date(project.date).toLocaleDateString("en-US", {
            year: "numeric", month: "short", timeZone: "UTC",
          })}</time>
        </div>
        {project.shortDescription && <p>{project.shortDescription}</p>}
      </Link>
    </motion.article>
  );
}
