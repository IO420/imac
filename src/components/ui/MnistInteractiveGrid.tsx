'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MNIST_SAMPLES } from '@/data/thesisContent';
import styles from './MnistInteractiveGrid.module.css';

interface HoveredPixel {
  row: number;
  col: number;
  value: number;
  flatIndex: number;
}

export function MnistInteractiveGrid() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [hovered, setHovered] = useState<HoveredPixel | null>(null);

  const currentSample = MNIST_SAMPLES[selectedIdx];

  // Submuestreo representativo de 48 celdas para visualizar el vector columna R^784
  const flattenedPreview = useMemo(() => {
    const flat = currentSample.matrix.flat();
    const step = Math.floor(flat.length / 48);
    return Array.from({ length: 48 }, (_, i) => {
      const start = i * step;
      const slice = flat.slice(start, start + step);
      const maxVal = Math.max(...slice);
      return {
        bucketIndex: i,
        startIdx: start,
        endIdx: start + step - 1,
        intensity: maxVal,
      };
    });
  }, [currentSample]);

  const activeBucket = hovered ? Math.floor(hovered.flatIndex / Math.floor(784 / 48)) : -1;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.cardTitle}>Tensor de Entrada · MNIST</span>
        <span className={styles.dimensionBadge}>28×28 → ℝ⁷⁸⁴</span>
      </div>

      <div className={styles.visualizerStage}>
        {/* Matriz 28x28 interactiva */}
        <div
          className={styles.gridWrapper}
          onMouseLeave={() => setHovered(null)}
          role="img"
          aria-label={`Matriz interactiva de 28 por 28 píxeles representando el ${currentSample.label}`}
        >
          {hovered && (
            <div className={styles.tooltip}>
              ({hovered.row}, {hovered.col}) · idx[{hovered.flatIndex}] ={' '}
              <strong>{hovered.value.toFixed(2)}</strong>
            </div>
          )}

          {currentSample.matrix.map((row, rIdx) =>
            row.map((val, cIdx) => {
              const flatIndex = rIdx * 28 + cIdx;
              const bg =
                val === 0
                  ? '#F8FAFC'
                  : `rgba(0, 43, 122, ${Math.max(0.12, val)})`;
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={styles.pixel}
                  style={{ backgroundColor: bg }}
                  onMouseEnter={() =>
                    setHovered({ row: rIdx, col: cIdx, value: val, flatIndex })
                  }
                />
              );
            })
          )}
        </div>

        {/* Flujo animado de aplanado (Flatten) */}
        <div className={styles.projectionBridge} aria-hidden="true">
          <span className={styles.projectionLabel}>Flatten</span>
          <svg width="46" height="28" viewBox="0 0 46 28" fill="none">
            <motion.path
              d="M2 14 H40 M34 8 L41 14 L34 20"
              stroke="#0284C7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.4, opacity: 0.5 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                repeat: Infinity,
                repeatType: 'reverse',
                duration: 1.4,
                ease: 'easeInOut',
              }}
            />
          </svg>
        </div>

        {/* Vector columna x in R^784 */}
        <div>
          <div className={styles.vectorColumn} title="Vector aplanado x ∈ ℝ⁷⁸⁴">
            {flattenedPreview.map((cell) => {
              const isHighlighted = cell.bucketIndex === activeBucket;
              return (
                <div
                  key={cell.bucketIndex}
                  className={`${styles.vectorCell} ${
                    isHighlighted ? styles.vectorCellActive : ''
                  }`}
                  style={{
                    backgroundColor:
                      cell.intensity > 0
                        ? `rgba(0, 43, 122, ${Math.max(0.2, cell.intensity)})`
                        : '#CBD5E1',
                  }}
                />
              );
            })}
          </div>
          <div className={styles.vectorTag}>x ∈ ℝ⁷⁸⁴</div>
        </div>
      </div>

      <div className={styles.controls}>
        <span className={styles.controlsHint}>
          {hovered
            ? `Píxel activo: x[${hovered.flatIndex}]`
            : 'Pasa el cursor sobre la matriz'}
        </span>
        <div className={styles.sampleButtons}>
          {MNIST_SAMPLES.map((sample, idx) => (
            <button
              key={sample.digit}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`${styles.sampleBtn} ${
                selectedIdx === idx ? styles.sampleBtnActive : ''
              }`}
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}