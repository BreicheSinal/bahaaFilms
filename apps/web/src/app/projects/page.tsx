"use client";

import { AnimatePresence, motion } from "framer-motion";
import { dropdown, reveal } from "@/components/motion";
import { useState, useMemo, useEffect, useRef } from "react";
import layout from "@/styles/portfolio.module.css";
import { Search, ChevronDown, Check } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard/ProjectCard";
import Loader from "@/components/ui/Loader/Loader";
import {
  resetFilters,
  setSearchQuery,
  setSelectedTag,
} from "@/store/projectsSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetProjectsQuery } from "@/store/projectsApi";
import { matchesSelectedTag } from "@/lib/projectFilters";
import styles from "./page.module.css";

export default function ProjectsPage() {
  const dispatch = useAppDispatch();
  const { searchQuery, selectedTag } = useAppSelector(
    (state) => state.projects
  );
  const { data: allProjects = [], isLoading: loading } = useGetProjectsQuery();
  const [isTagOpen, setIsTagOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const tagRef = useRef<HTMLDivElement | null>(null);
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    allProjects.forEach((project) => {
      project.tags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const matchesSearch =
        searchQuery === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesTag = matchesSelectedTag(project.tags, selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [allProjects, searchQuery, selectedTag]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tagRef.current && !tagRef.current.contains(event.target as Node)) {
        setIsTagOpen(false);
        setTagSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredTags = useMemo(
    () =>
      allTags.filter((tag) =>
        tag.toLowerCase().includes(tagSearch.toLowerCase())
      ),
    [allTags, tagSearch]
  );

  return (
    <div className={styles.projects}>
      <div className={layout.container}>
        <motion.header {...reveal} className={styles.header}>
          <h1 className={layout.title}>All projects</h1>
          <span aria-live="polite">
            {!loading && `${filteredProjects.length} project${filteredProjects.length === 1 ? "" : "s"}`}
          </span>
        </motion.header>
        <div className={styles.filters}>
          <label className={styles.search}>
            <Search size={20} />
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects"
              value={searchQuery}
              onChange={e => dispatch(setSearchQuery(e.target.value))}
            />
          </label>
          <div className={styles.select} ref={tagRef}
            onKeyDown={e => {
              if (e.key === "Escape") {
                setIsTagOpen(false);
                setTagSearch("");
                tagRef.current?.querySelector("button")?.focus();
              }
            }}
          >
            <button className={styles.trigger} onClick={() => setIsTagOpen(!isTagOpen)}
              aria-expanded={isTagOpen}>
              <span>{selectedTag === "All" ? "All tags" : selectedTag}</span>
              <ChevronDown size={18} />
            </button>
            <AnimatePresence>
              {isTagOpen && (
                <motion.div {...dropdown} className={styles.menu}>
                  <label className={styles.tagSearch}>
                    <Search size={17} aria-hidden="true" />
                    <input type="search" autoFocus aria-label="Search tags" placeholder="Search tags"
                      value={tagSearch} onChange={e => setTagSearch(e.target.value)} />
                  </label>
                  <div className={styles.options}>
                    {["All", ...filteredTags].map(tag => (
                      <button key={tag} aria-pressed={selectedTag === tag} onClick={() => {
                        dispatch(setSelectedTag(tag));
                        setTagSearch("");
                        setIsTagOpen(false);
                        tagRef.current?.querySelector("button")?.focus();
                      }}>
                        {tag === "All" ? "All tags" : tag}
                        {selectedTag === tag && <Check size={16} aria-hidden="true" />}
                      </button>
                    ))}
                    {!filteredTags.length && <p>No tags found</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {loading ? <Loader /> : filteredProjects.length ? (
          <div className={layout.grid}>
            {filteredProjects.map(project => <ProjectCard key={project.slug} project={project} />)}
          </div>
        ) : (
          <motion.div {...reveal} className={styles.empty}>
            <p>{allProjects.length ? "No projects match your search." : "No projects yet."}</p>
            {!!allProjects.length && (
              <button className={layout.button} onClick={() => dispatch(resetFilters())}>Clear filters</button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
