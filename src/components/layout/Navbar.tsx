'use client';

import { motion } from 'framer-motion';
import { NAV_ITEMS } from '@/data/thesisContent';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import styles from './Navbar.module.css';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const activeId = useScrollSpy(SECTION_IDS, 180);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo_fes.png"
            alt="Escudo FES Acatlán UNAM"
            className={styles.logo}
          />
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.brandText}>IMAC · Proyecto Integrador</span>
        </a>

        <nav className={styles.navLinks} aria-label="Secciones de la presentación">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`${styles.navButton} ${isActive ? styles.navButtonActive : ''}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTabIndicator"
                    className={styles.activeIndicator}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className={styles.statusPill}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>Etapas 1 y 2 · En curso</span>
        </div>
      </div>
    </header>
  );
}