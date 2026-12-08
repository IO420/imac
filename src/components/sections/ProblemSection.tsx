'use client';

import { motion } from 'framer-motion';
import { Layers, Cpu, Target } from 'lucide-react';
import { PROBLEM_CONTENT, ProblemCardData } from '@/data/thesisContent';
import styles from './ProblemSection.module.css';

const ICON_MAP = {
  Layers,
  Cpu,
  Target,
};

export function ProblemSection() {
  const getAccentClasses = (accent: ProblemCardData['accent']) => {
    switch (accent) {
      case 'blue':
        return { card: styles.cardBlue, icon: styles.iconBlue };
      case 'gold':
        return { card: styles.cardGold, icon: styles.iconGold };
      case 'cyan':
        return { card: styles.cardCyan, icon: styles.iconCyan };
    }
  };

  return (
    <section id="problema" className="section-wrapper">
      <div className="container">
        <span className="section-kicker">{PROBLEM_CONTENT.kicker}</span>
        <h2 className="section-title">{PROBLEM_CONTENT.title}</h2>

        <div className={styles.grid}>
          {PROBLEM_CONTENT.cards.map((card, index) => {
            const IconComponent = ICON_MAP[card.iconName];
            const accent = getAccentClasses(card.accent);

            return (
              <motion.article
                key={card.id}
                className={`${styles.card} ${accent.card}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={`${styles.iconCircle} ${accent.icon}`}>
                  <IconComponent size={22} strokeWidth={1.75} />
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}