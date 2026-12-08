'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  METHODOLOGY_CONTENT,
  MlpArchitectureConfig,
} from '@/data/thesisContent';
import styles from './MlpTopologyVisualizer.module.css';

function AnimatedCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    const startValue = displayValue;
    const diff = value - startValue;
    if (diff === 0) return;

    const duration = 380;
    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + diff * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span>{displayValue.toLocaleString('es-MX')}</span>;
}

export function MlpTopologyVisualizer() {
  const architectures = METHODOLOGY_CONTENT.architectures;
  const [selectedId, setSelectedId] =
    useState<MlpArchitectureConfig['id']>('4-layers');

  const activeConfig =
    architectures.find((a) => a.id === selectedId) ?? architectures[0];

  // Cálculo de coordenadas horizontales en un viewBox de 920 x 250
  const svgWidth = 920;
  const svgHeight = 250;
  const inputX = 76;
  const outputX = 844;
  const hiddenCount = activeConfig.hiddenLayers;
  const usableSpan = outputX - inputX;
  const stepX = usableSpan / (hiddenCount + 1);

  const columns = [
    {
      key: 'input',
      x: inputX,
      type: 'input' as const,
      title: 'Entrada',
      sub: '784 · x ∈ ℝ⁷⁸⁴',
      nodeOffsets: [-64, -32, 0, 32, 64],
    },
    ...Array.from({ length: hiddenCount }, (_, idx) => ({
      key: `hidden-${idx + 1}`,
      x: inputX + stepX * (idx + 1),
      type: 'hidden' as const,
      title: `Capa ${idx + 1}`,
      sub: hiddenCount === 8 ? '128 · ReLU' : '128 neuronas · ReLU',
      nodeOffsets: [-52, -26, 0, 26, 52],
    })),
    {
      key: 'output',
      x: outputX,
      type: 'output' as const,
      title: 'Salida',
      sub: '10 · Softmax',
      nodeOffsets: [-44, -15, 15, 44],
    },
  ];

  const centerY = 132;

  const toneClass =
    activeConfig.complexityTone === 'low'
      ? styles.toneLow
      : activeConfig.complexityTone === 'medium'
      ? styles.toneMedium
      : styles.toneHigh;

  return (
    <div className={styles.wrapper}>
      {/* Controles superiores */}
      <div className={styles.topBar}>
        <div
          className={styles.segmentedControl}
          role="tablist"
          aria-label="Seleccionar profundidad de la red neuronal"
        >
          {architectures.map((arch) => {
            const isSelected = arch.id === selectedId;
            return (
              <button
                key={arch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(arch.id)}
                className={`${styles.segmentBtn} ${
                  isSelected ? styles.segmentBtnActive : ''
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="mlpSelectorPill"
                    className={styles.segmentPill}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span>{arch.label}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.formulaPill}>{activeConfig.formulaBreakdown}</div>
      </div>

      {/* Lienzo SVG de topología */}
      <div className={styles.canvasStage}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className={styles.topologySvg}
          role="img"
          aria-label={`Diagrama de arquitectura Perceptrón Multicapa con ${activeConfig.hiddenLayers} capas ocultas`}
        >
          {/* Conexiones densas entre columnas adyacentes */}
          {columns.slice(0, -1).map((col, colIdx) => {
            const nextCol = columns[colIdx + 1];
            return (
              <g key={`edges-${col.key}-${nextCol.key}`}>
                {col.nodeOffsets.map((y1Offset, i) =>
                  nextCol.nodeOffsets.map((y2Offset, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={col.x}
                      y1={centerY + y1Offset}
                      x2={nextCol.x}
                      y2={centerY + y2Offset}
                      stroke="#CBD5E1"
                      strokeWidth="0.95"
                      strokeOpacity="0.65"
                    />
                  ))
                )}

                {/* Pulso luminoso animado de Forward Pass */}
                <motion.line
                  key={`pulse-${activeConfig.id}-${colIdx}`}
                  x1={col.x}
                  y1={centerY}
                  x2={nextCol.x}
                  y2={centerY}
                  stroke="#0284C7"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.25, pathOffset: 0, opacity: 0 }}
                  animate={{
                    pathOffset: [0, 0.75],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: colIdx * (1.2 / columns.length),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </g>
            );
          })}

          {/* Columnas y Nodos */}
          {columns.map((col) => {
            const boxWidth =
              col.type === 'hidden' && hiddenCount === 8 ? 54 : 68;
            const nodeFill =
              col.type === 'input'
                ? '#E0F2FE'
                : col.type === 'output'
                ? '#FEF9C3'
                : '#EFF6FF';
            const nodeStroke =
              col.type === 'input'
                ? '#0284C7'
                : col.type === 'output'
                ? '#D59F0F'
                : '#002B7A';

            return (
              <g key={col.key}>
                {/* Etiqueta superior de capa */}
                <text
                  x={col.x}
                  y={24}
                  textAnchor="middle"
                  className={styles.nodeHeader}
                >
                  {col.title}
                </text>
                <text
                  x={col.x}
                  y={39}
                  textAnchor="middle"
                  className={styles.nodeSub}
                >
                  {col.sub}
                </text>

                {/* Contenedor vertical translúcido de la capa */}
                <rect
                  x={col.x - boxWidth / 2}
                  y={52}
                  width={boxWidth}
                  height={160}
                  rx={10}
                  fill="#FFFFFF"
                  fillOpacity="0.85"
                  stroke="#E2E8F0"
                  strokeWidth="1.2"
                />

                {/* Nodos representativos */}
                {col.nodeOffsets.map((offset, nIdx) => (
                  <circle
                    key={nIdx}
                    cx={col.x}
                    cy={centerY + offset}
                    r={col.type === 'hidden' && hiddenCount === 8 ? 6.5 : 8}
                    fill={nodeFill}
                    stroke={nodeStroke}
                    strokeWidth="2"
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Barra reactiva de métricas de complejidad */}
      <div className={styles.metricsBar}>
        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>Profundidad (L)</span>
          <div className={styles.metricValue}>
            <AnimatedCounter value={activeConfig.hiddenLayers} />{' '}
            <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>
              capas ocultas
            </span>
          </div>
        </div>

        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>Parámetros Entrenables</span>
          <div className={styles.metricValue}>
            <AnimatedCounter value={activeConfig.totalParameters} />
          </div>
        </div>

        <div className={styles.metricBox}>
          <div className={styles.progressHeader}>
            <span className={styles.metricLabel}>Complejidad Computacional</span>
            <span className={styles.complexityText}>
              {activeConfig.complexityLabel}
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={`${styles.progressFill} ${toneClass}`}
              style={{ width: `${activeConfig.complexityPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}