'use client';

import { motion } from 'framer-motion';
import styles from './HypothesisCurveSvg.module.css';

interface HypothesisCurveSvgProps {
  mode: 'flat' | 'diminishing';
}

export function HypothesisCurveSvg({ mode }: HypothesisCurveSvgProps) {
  const isFlat = mode === 'flat';

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox="0 0 340 140"
        className={styles.svg}
        role="img"
        aria-label={
          isFlat
            ? 'Gráfico de hipótesis nula H0 mostrando precisión constante en 2, 4 y 8 capas'
            : 'Gráfico de hipótesis alternativa H1 mostrando rendimientos decrecientes entre 2, 4 y 8 capas'
        }
      >
        {/* Líneas guía horizontales */}
        <line x1="42" y1="28" x2="316" y2="28" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="42" y1="68" x2="316" y2="68" stroke="#E2E8F0" strokeDasharray="3 3" />
        <line x1="42" y1="108" x2="316" y2="108" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* Eje Y */}
        <line x1="42" y1="18" x2="42" y2="108" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="10" y="66" className={styles.axisLabel} transform="rotate(-90 14 66)">
          Acc.
        </text>

        {/* Guías verticales de nodos (2, 4, 8 capas) */}
        <line x1="84" y1="22" x2="84" y2="108" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="184" y1="22" x2="184" y2="108" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="288" y1="22" x2="288" y2="108" stroke="#E2E8F0" strokeWidth="1" />

        {/* Etiquetas Eje X */}
        <text x="84" y="126" textAnchor="middle" className={styles.tickLabel}>
          2 capas
        </text>
        <text x="184" y="126" textAnchor="middle" className={styles.tickLabel}>
          4 capas
        </text>
        <text x="288" y="126" textAnchor="middle" className={styles.tickLabel}>
          8 capas
        </text>

        {isFlat ? (
          <>
            {/* Línea plana H0 */}
            <motion.path
              d="M 64 68 L 306 68"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            {[84, 184, 288].map((cx, idx) => (
              <motion.circle
                key={cx}
                cx={cx}
                cy={68}
                r={5}
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="2.5"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: 0.25 + idx * 0.15, duration: 0.3 }}
              />
            ))}
          </>
        ) : (
          <>
            {/* Curva de rendimientos decrecientes H1 */}
            <motion.path
              d="M 64 88 C 110 56, 145 36, 184 35 C 224 34, 255 41, 304 45"
              fill="none"
              stroke="#002B7A"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Punto 2 capas */}
            <motion.circle
              cx={84}
              cy={75}
              r={4.5}
              fill="#FFFFFF"
              stroke="#002B7A"
              strokeWidth="2.5"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.25, duration: 0.25 }}
            />

            {/* Punto óptimo / umbral en 4 capas (Dorado UNAM) */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.55, type: 'spring', stiffness: 320, damping: 20 }}
            >
              <circle
                cx={184}
                cy={35}
                r={6.5}
                fill="#D59F0F"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="146"
                y="11"
                width="76"
                height="16"
                rx="4"
                fill="#FEF9C3"
                stroke="#D59F0F"
                strokeWidth="0.9"
              />
              <text x="184" y="22" textAnchor="middle" className={styles.badgeText}>
                Umbral óptimo
              </text>
            </motion.g>

            {/* Punto 8 capas */}
            <motion.circle
              cx={288}
              cy={43}
              r={4.5}
              fill="#FFFFFF"
              stroke="#002B7A"
              strokeWidth="2.5"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.8, duration: 0.25 }}
            />
          </>
        )}
      </svg>
    </div>
  );
}