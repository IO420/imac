'use client';

import { motion } from 'framer-motion';
import { STATE_OF_ART_CONTENT } from '@/data/thesisContent';
import styles from './StateOfArtSection.module.css';

export function StateOfArtSection() {
  return (
    <section id="estado-arte" className="section-wrapper">
      <div className="container">
        <span className="section-kicker">{STATE_OF_ART_CONTENT.kicker}</span>
        <h2 className="section-title">{STATE_OF_ART_CONTENT.title}</h2>

        <div className={styles.grid}>
          {/* Columna Izquierda: Línea de antecedentes */}
          <div className={styles.timeline}>
            {STATE_OF_ART_CONTENT.timeline.map((item, idx) => (
              <motion.article
                key={item.id}
                className={styles.timelineItem}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className={styles.timelineDot} aria-hidden="true" />
                <div className={styles.itemHeader}>
                  <h3 className={styles.authors}>{item.authors}</h3>
                  <span className={styles.yearTag}>{item.year}</span>
                </div>
                <p className={styles.contribution}>{item.contribution}</p>
              </motion.article>
            ))}
          </div>

          {/* Columna Derecha: Tarjeta de Brecha */}
          <motion.aside
            className={styles.gapCard}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.gapBadge}>
              {STATE_OF_ART_CONTENT.gapCard.badge}
            </span>
            <h3 className={styles.gapTitle}>
              {STATE_OF_ART_CONTENT.gapCard.title}
            </h3>
            <p className={styles.gapDescription}>
              {STATE_OF_ART_CONTENT.gapCard.description}
            </p>
            <p className={styles.gapFooter}>
              {STATE_OF_ART_CONTENT.gapCard.footer}
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}