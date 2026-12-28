"use client";

import { motion } from "framer-motion";
import { reveal } from "@/components/motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { selectUniqueClients } from "./clientProjects";
import { useGetProjectsQuery } from "@/store/projectsApi";
import layout from "@/styles/portfolio.module.css";
import styles from "./Clients.module.css";

export default function Clients() {
  const { data = [], isLoading } = useGetProjectsQuery();
  const clients = selectUniqueClients(data);
  if (!isLoading && !clients.length) return null;

  return (
    <section id="clients" className={styles.clients} aria-labelledby="clients-title">
      <div className={layout.container}>
        <div className={styles.row}>
          <h2 id="clients-title" className={layout.label}>Clients</h2>
          <div className={styles.track} aria-busy={isLoading}>
            {clients.map((project, index) => (
              <Link key={project.id} href={`/projects/${project.slug}`} className={styles.client}
                aria-label={`View ${project.title}`}>
                <motion.img {...reveal}
                  transition={{ ...reveal.transition, delay: Math.min(index, 4) * 0.045 }}
                  whileHover={{ scale: 1.06 }}
                  src={project.logo} alt={project.title} loading="lazy" decoding="async" />
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
