'use client';

import { motion } from "framer-motion";
import { reveal } from "@/components/motion";
import layout from '@/styles/portfolio.module.css';
import { useParams, useRouter } from 'next/navigation';
import CoverImage from '@/components/projects/CoverImage';
import { ArrowLeft, Calendar, ExternalLink, Facebook, Instagram } from 'lucide-react';
import ProjectGallery from '@/components/projects/ProjectGallery/ProjectGallery';
import ProjectCard from '@/components/projects/ProjectCard/ProjectCard';
import Loader from '@/components/ui/Loader/Loader';
import { useGetProjectsQuery } from '@/store/projectsApi';
import styles from './page.module.css';

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const { data: allProjects = [], isLoading: loading } = useGetProjectsQuery();

  const project =
    allProjects.find((item) => item.slug === params.slug) ?? null;

  const relatedProjects = project
    ? allProjects
        .filter(
          (item) =>
            item.slug !== project.slug &&
            item.tags.some((tag) => project.tags.includes(tag))
        )
        .slice(0, 3)
    : [];

  if (loading) {
    return (
      <div className={styles.project}>
        <div className={layout.container}>
          <div className={styles.loading}>
            <Loader />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className={styles.project}>
        <div className={layout.container}>
          <div className={styles.header}>
            <motion.h1 {...reveal} className={layout.title}>Project not found</motion.h1>
            <p className={styles.description}>
              The project you are looking for does not exist. Please return to the projects list.
            </p>
            <a
              href="/projects"
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                router.push('/projects');
              }}
            >
              <ArrowLeft />
              <span>Back to Projects</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    });
  };

  return (
    <div className={styles.project}>
      <div className={layout.container}>
        <a
          href="/projects"
          onClick={(e) => {
            e.preventDefault();
            router.push('/projects');
          }}
          className={styles.back}
        >
          <ArrowLeft />
          <span>Back to Projects</span>
        </a>

        <div className={styles.header}>
          <div className={styles.meta}>
            {!!project.tags.length && <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>}
            <div className={styles.date}>
              <Calendar />
              <span>{formatDate(project.date)}</span>
            </div>
          </div>

          <motion.h1 {...reveal} className={layout.title}>{project.title}</motion.h1>
          <p className={styles.description}>{project.shortDescription}</p>

          {project.media.length ? (
            <ProjectGallery key={project.slug} media={project.media} cover={project.coverImage} />
          ) : (
            <div className={styles.cover}>
              <CoverImage priority src={project.coverImage} alt={project.title} sizes="100vw" />
            </div>
          )}

          {project.links && Object.values(project.links).some(Boolean) && (
            <div className={styles.links}>
              {project.links.facebook && (
                <a
                  href={project.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <Facebook />
                  <span>View Facebook</span>
                </a>
              )}
              {project.links.instagram && (
                <a
                  href={project.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <Instagram />
                  <span>View Instagram</span>
                </a>
              )}
              {project.links.behance && (
                <a
                  href={project.links.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <ExternalLink />
                  <span>View on Behance</span>
                </a>
              )}
            </div>
          )}
        </div>

        {project.fullDescription && project.fullDescription !== project.shortDescription && (
          <motion.section {...reveal} className={styles.about}>
            <h2>About the project</h2>
            <p>{project.fullDescription}</p>
          </motion.section>
        )}

        {relatedProjects.length > 0 && (
          <div className={styles.relatedProjects}>
            <motion.h2 {...reveal} className={styles.relatedTitle}>Related Projects</motion.h2>
            <div className={layout.grid}>
              {relatedProjects.map((relatedProject) => (
                <ProjectCard
                  key={relatedProject.slug}
                  project={relatedProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
