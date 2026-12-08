'use client';

import { motion } from 'framer-motion';
import { HERO_CONTENT } from '@/data/thesisContent';
import { MnistInteractiveGrid } from '@/components/ui/MnistInteractiveGrid';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.kicker}>{HERO_CONTENT.kicker}</span>
          <h1 className={styles.title}>{HERO_CONTENT.title}</h1>
          <p className={styles.subtitle}>{HERO_CONTENT.subtitle}</p>

          <div className={styles.metaCard}>
            {HERO_CONTENT.metadata.map((item) => (
              <div key={item.label} className={styles.metaItem}>
                <span className={styles.metaLabel}>{item.label}</span>
                <span className={styles.metaValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <MnistInteractiveGrid />
        </motion.div>
      </div>
    </section>
  );
}