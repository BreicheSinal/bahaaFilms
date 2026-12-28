"use client";

import { motion } from "framer-motion";
import { reveal } from "@/components/motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard/ProjectCard";
import { useGetProjectsQuery } from "@/store/projectsApi";
import Loader from "@/components/ui/Loader/Loader";
import layout from "@/styles/portfolio.module.css";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const { data = [], isLoading } = useGetProjectsQuery();
  const featured = data.filter(project => project.featured);
  const projects = featured.length ? featured : data.slice(0, 4);

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={layout.container}>
        <motion.div {...reveal} className={styles.header}>
          <h2 className={layout.title}>Selected work</h2>
          <Link href="/projects">All projects <ArrowUpRight size={19} /></Link>
        </motion.div>
        {isLoading ? <Loader /> : (
          <div className={layout.grid}>
            {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
          </div>
        )}
      </div>
    </section>
  );
}
