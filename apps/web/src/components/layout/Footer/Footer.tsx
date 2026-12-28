"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { press, reveal } from "@/components/motion";
import layout from "@/styles/portfolio.module.css";
import styles from "./Footer.module.css";

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/bahaafilms" },
  { name: "WhatsApp", href: "https://wa.me/qr/R3A6NAXYXD5SG1" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={layout.container}>
        <motion.div {...reveal} className={styles.main}>
          <div className={styles.brand}>
            <Link href="/#home" aria-label="Bahaa Films home">
              <img src="/bh-logo.png" width="500" height="500" alt="Bahaa" />
            </Link>
            <p>Film &amp; photography <span /> Lebanon</p>
          </div>

          <nav className={styles.links} aria-label="Footer">
            <h2>Explore</h2>
            <Link href="/projects">Portfolio</Link>
            <Link href="/#contact">Start a project</Link>
          </nav>

          <div className={styles.links}>
            <h2>Connect</h2>
            {socialLinks.map(({ name, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>

          <motion.a {...press} href="#top" className={styles.top} aria-label="Back to top" title="Back to top">
            <ArrowUp size={22} />
          </motion.a>
        </motion.div>

        <div className={styles.credits}>
          <span>&copy; {new Date().getFullYear()} Bahaa Breich. All rights reserved.</span>
          <a href="https://invixlab.com" target="_blank" rel="noopener noreferrer">
            Developed by <strong>InvixLab</strong> <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
