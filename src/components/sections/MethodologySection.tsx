'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';
import { METHODOLOGY_CONTENT } from '@/data/thesisContent';
import { MlpTopologyVisualizer } from '@/components/ui/MlpTopologyVisualizer';
import styles from './MethodologySection.module.css';

export function MethodologySection() {
  return (
    <section id="metodologia" className="section-wrapper">
      <div className="container">
        <span className="section-kicker">{METHODOLOGY_CONTENT.kicker}</span>
        <h2 className="section-title">{METHODOLOGY_CONTENT.title}</h2>

        <div className={styles.stack}>
          {/* Sub-bloque A: Selector Interactivo de Arquitectura */}
          <div>
            <div className={styles.subBlockHeader}>
              <h3 className={styles.subBlockTitle}>
                <span>Topología del Perceptrón Multicapa (MLP)</span>
                <span className={styles.subBlockTag}>Interactivo</span>
              </h3>
            </div>
            <MlpTopologyVisualizer />
          </div>

          {/* Sub-bloque B: Matriz de Variables Controladas (Ceteris Paribus) */}
          <div>
            <div className={styles.subBlockHeader}>
              <h3 className={styles.subBlockTitle}>
                <span>Condiciones Experimentales Fijas</span>
                <span className={styles.subBlockTagNeutral}>Ceteris Paribus</span>
              </h3>
            </div>
            <div className={styles.variablesGrid}>
              {METHODOLOGY_CONTENT.controlledVariables.map((item, idx) => (
                <motion.div
                  key={item.label}
                  className={styles.variableCard}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className={styles.variableHeader}>
                    <span className={styles.variableLabel}>{item.label}</span>
                    <Lock
                      size={14}
                      strokeWidth={1.75}
                      className={styles.lockIcon}
                      aria-hidden="true"
                    />
                  </div>
                  <span className={styles.variableValue}>{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sub-bloque C: Pipeline de Análisis Estadístico */}
          <div>
            <div className={styles.subBlockHeader}>
              <h3 className={styles.subBlockTitle}>
                <span>Protocolo de Inferencia Estadística</span>
                <span className={styles.subBlockTagNeutral}>Etapa 3 Preparada</span>
              </h3>
            </div>
            <div className={styles.pipelineWrapper}>
              {METHODOLOGY_CONTENT.statPipeline.map((step, index) => (
                <Fragment key={step.step}>
                  <motion.div
                    className={styles.stepCard}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className={styles.stepNumber}>PASO {step.step}</span>
                    <h4 className={styles.stepTitle}>{step.title}</h4>
                    <p className={styles.stepDetail}>{step.detail}</p>
                  </motion.div>

                  {index < METHODOLOGY_CONTENT.statPipeline.length - 1 && (
                    <div className={styles.arrowConnector} aria-hidden="true">
                      <ArrowRight size={20} strokeWidth={1.75} />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}