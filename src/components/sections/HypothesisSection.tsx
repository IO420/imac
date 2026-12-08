'use client';

import { motion } from 'framer-motion';
import { HYPOTHESIS_CONTENT } from '@/data/thesisContent';
import { HypothesisCurveSvg } from '@/components/ui/HypothesisCurveSvg';
import styles from './HypothesisSection.module.css';

export function HypothesisSection() {
  return (
    <section id="hipotesis" className="section-wrapper">
      <div className="container">
        <span className="section-kicker">{HYPOTHESIS_CONTENT.kicker}</span>
        <h2 className="section-title">{HYPOTHESIS_CONTENT.title}</h2>

        <div className={styles.stack}>
          {/* Nivel 1: Pregunta Central */}
          <motion.div
            className={styles.questionBox}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.questionLabel}>
              {HYPOTHESIS_CONTENT.questionLabel}
            </span>
            <p className={styles.questionText}>
              {HYPOTHESIS_CONTENT.questionText}
            </p>
          </motion.div>

          {/* Nivel 2: Comparativa H0 vs H1 */}
          <div className={styles.hypothesesGrid}>
            <motion.article
              className={styles.hypothesisCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <h3 className={styles.cardTitle}>{HYPOTHESIS_CONTENT.h0.title}</h3>
                <p className={styles.cardDescription}>
                  {HYPOTHESIS_CONTENT.h0.description}
                </p>
              </div>
              <HypothesisCurveSvg mode="flat" />
            </motion.article>

            <motion.article
              className={`${styles.hypothesisCard} ${styles.hypothesisCardActive}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <h3 className={styles.cardTitle}>{HYPOTHESIS_CONTENT.h1.title}</h3>
                <p className={styles.cardDescription}>
                  {HYPOTHESIS_CONTENT.h1.description}
                </p>
              </div>
              <HypothesisCurveSvg mode="diminishing" />
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}