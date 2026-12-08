export interface NavItem {
  id: string;
  label: string;
}

export interface ProblemCardData {
  id: string;
  iconName: 'Layers' | 'Cpu' | 'Target';
  accent: 'blue' | 'gold' | 'cyan';
  title: string;
  description: string;
}

export interface StateOfArtItem {
  id: string;
  authors: string;
  year: string;
  contribution: string;
}

export interface MlpArchitectureConfig {
  id: '2-layers' | '4-layers' | '8-layers';
  label: string;
  shortLabel: string;
  hiddenLayers: number;
  neuronsPerLayer: number;
  totalParameters: number;
  complexityLabel: string;
  complexityPercent: number;
  complexityTone: 'low' | 'medium' | 'high';
  formulaBreakdown: string;
}

export interface ControlledVariable {
  label: string;
  value: string;
}

export interface StatPipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface MnistSample {
  digit: number;
  label: string;
  matrix: number[][]; // 28x28 normalizado [0.0 - 1.0]
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'problema', label: '1. Problema' },
  { id: 'estado-arte', label: '2. Estado del Arte' },
  { id: 'hipotesis', label: '3. Hipótesis' },
  { id: 'metodologia', label: '4. Metodología' },
];

export const HERO_CONTENT = {
  kicker: 'LICENCIATURA EN MATEMÁTICAS APLICADAS Y COMPUTACIÓN · GRUPO 1701',
  title:
    'Efecto del Número de Capas Ocultas en la Precisión de Redes Neuronales Densas para Clasificación de Dígitos (MNIST)',
  subtitle:
    'Evaluación experimental controlada sobre el equilibrio entre profundidad arquitectónica, capacidad de generalización y eficiencia computacional.',
  metadata: [
    { label: 'Autor', value: 'Aviles Hernandez Lino Eduardo' },
    { label: 'Docente', value: 'Mtra. Jeanett López García' },
    { label: 'Institución', value: 'FES Acatlán, UNAM' },
    { label: 'Enfoque', value: 'Estudio Experimental In Silico' },
  ],
};

export const PROBLEM_CONTENT = {
  kicker: '01 · CONTEXTO Y DELIMITACIÓN',
  title: '¿Por qué estudiar la profundidad en redes densas puras?',
  cards: [
    {
      id: 'dilema',
      iconName: 'Layers',
      accent: 'blue',
      title: 'Rendimiento No Monotónico',
      description:
        'Añadir capas ocultas incrementa la capacidad expresiva del modelo, pero no garantiza mayor precisión; puede inducir sobreajuste y degradar la generalización.',
    },
    {
      id: 'edge',
      iconName: 'Cpu',
      accent: 'gold',
      title: 'Eficiencia en Entornos Limitados',
      description:
        'En dispositivos con memoria y energía restringidas, cada capa adicional multiplica parámetros y latencia. Determinar el umbral óptimo es una decisión crítica de ingeniería.',
    },
    {
      id: 'control',
      iconName: 'Target',
      accent: 'cyan',
      title: 'Aislamiento de la Variable',
      description:
        'Se evalúa exclusivamente un Perceptrón Multicapa (MLP) puro sobre 70,000 imágenes MNIST, excluyendo redes convolucionales (CNN) o regularización externa para no sesgar el efecto.',
    },
  ] as ProblemCardData[],
};

export const STATE_OF_ART_CONTENT = {
  kicker: '02 · ANTECEDENTES CIENTÍFICOS',
  title: 'Evidencia previa y vacío de conocimiento',
  timeline: [
    {
      id: 'lecun',
      authors: 'LeCun et al.',
      year: '1998',
      contribution:
        'Establecen el benchmark estándar MNIST (60,000 entrenamiento / 10,000 prueba de 28×28 píxeles).',
    },
    {
      id: 'simard-zhang',
      authors: 'Simard et al. (2003) & Zhang et al.',
      year: '2021',
      contribution:
        'Demuestran que la profundidad por sí sola no explica la generalización; la inicialización y optimización son determinantes.',
    },
    {
      id: 'arif',
      authors: 'Arif et al.',
      year: '2018',
      contribution:
        'Evalúan 1, 2 y 3 capas ocultas en MNIST; observan que superar tres capas estanca la precisión por sobreajuste.',
    },
    {
      id: 'koc',
      authors: 'Koç et al.',
      year: '2025',
      contribution:
        'Comprueban que el MLP logra el menor tiempo de inferencia frente a CNN y GNN, pero no aíslan el impacto de variar su profundidad.',
    },
  ] as StateOfArtItem[],
  gapCard: {
    badge: 'VACÍO IDENTIFICADO',
    title: 'Ausencia de contraste controlado entre redes someras y profundas',
    description:
      'Ningún antecedente evalúa sistemáticamente un rango amplio de capas ocultas (2, 4 y 8) dentro de una red densa pura manteniendo constantes todos los demás hiperparámetros.',
    footer:
      'Contribución esperada: Evidencia empírica para el diseño óptimo en proyectos con recursos limitados.',
  },
};

export const HYPOTHESIS_CONTENT = {
  kicker: '03 · PREGUNTA E HIPÓTESIS',
  title: 'Planteamiento inferencial del experimento',
  questionLabel: 'PREGUNTA DE INVESTIGACIÓN',
  questionText:
    '“¿En qué medida el número de capas ocultas (2, 4 y 8 capas) influye en la precisión de una red neuronal densa para la clasificación de dígitos escritos a mano (MNIST), medida mediante accuracy?”',
  h0: {
    title: 'H₀ · Efecto Nulo',
    description:
      'El número de capas ocultas no produce diferencias estadísticamente significativas en la precisión de clasificación.',
  },
  h1: {
    title: 'H₁ · Rendimientos Decrecientes',
    description:
      'Existe un efecto significativo, pero no monotónico: se alcanza un punto de saturación a partir del cual añadir profundidad no mejora la precisión.',
  },
};

export const METHODOLOGY_CONTENT = {
  kicker: '04 · DISEÑO EXPERIMENTAL IN SILICO',
  title: 'Simulador de arquitecturas y rigor estadístico',
  architectures: [
    {
      id: '2-layers',
      label: 'Configuración A: 2 Capas',
      shortLabel: '2 Capas',
      hiddenLayers: 2,
      neuronsPerLayer: 128,
      totalParameters: 118282, // (784*128+128) + (128*128+128) + (128*10+10)
      complexityLabel: 'Baja (Somera)',
      complexityPercent: 32,
      complexityTone: 'low',
      formulaBreakdown: '784 → 128 → 128 → 10',
    },
    {
      id: '4-layers',
      label: 'Configuración B: 4 Capas',
      shortLabel: '4 Capas',
      hiddenLayers: 4,
      neuronsPerLayer: 128,
      totalParameters: 151306, // 118282 + 2*(128*128+128)
      complexityLabel: 'Media (Intermedia)',
      complexityPercent: 64,
      complexityTone: 'medium',
      formulaBreakdown: '784 → [128 × 4] → 10',
    },
    {
      id: '8-layers',
      label: 'Configuración C: 8 Capas',
      shortLabel: '8 Capas',
      hiddenLayers: 8,
      neuronsPerLayer: 128,
      totalParameters: 217354, // 118282 + 6*(128*128+128)
      complexityLabel: 'Alta (Profunda)',
      complexityPercent: 95,
      complexityTone: 'high',
      formulaBreakdown: '784 → [128 × 8] → 10',
    },
  ] as MlpArchitectureConfig[],
  controlledVariables: [
    { label: 'Neuronas / Capa', value: '128 fijas' },
    { label: 'Activación', value: 'ReLU' },
    { label: 'Optimizador', value: 'Adam (η = 10⁻³)' },
    { label: 'Entrenamiento', value: '10 Épocas fijas' },
    { label: 'Tamaño de Lote', value: '128 (Batch)' },
    { label: 'Replicabilidad', value: '30 Semillas (0–29)' },
  ] as ControlledVariable[],
  statPipeline: [
    {
      step: '01',
      title: '90 Experimentos',
      detail: '30 réplicas independientes por cada arquitectura.',
    },
    {
      step: '02',
      title: 'Supuestos',
      detail: 'Normalidad (Shapiro-Wilk) y Varianza (Levene).',
    },
    {
      step: '03',
      title: 'Contraste Global',
      detail: 'ANOVA de 1 factor o Kruskal-Wallis (α = 0.05).',
    },
    {
      step: '04',
      title: 'Post-Hoc y Efecto',
      detail: 'Tukey / Dunn + Tamaño del efecto (η² o ε²).',
    },
  ] as StatPipelineStep[],
};

// Generador determinista de matrices 28x28 suaves estilo MNIST para dígitos 5, 0 y 7
function createDigitMatrix(strokes: Array<{ x0: number; y0: number; x1: number; y1: number; r: number }>): number[][] {
  const grid: number[][] = Array.from({ length: 28 }, () => Array(28).fill(0));
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < 28; x++) {
      let maxVal = 0;
      for (const s of strokes) {
        const dx = s.x1 - s.x0;
        const dy = s.y1 - s.y0;
        const lenSq = dx * dx + dy * dy;
        const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((x - s.x0) * dx + (y - s.y0) * dy) / lenSq));
        const projX = s.x0 + t * dx;
        const projY = s.y0 + t * dy;
        const dist = Math.hypot(x - projX, y - projY);
        if (dist < s.r) {
          const intensity = Math.exp(-(dist * dist) / (2 * (s.r * 0.52) ** 2));
          if (intensity > maxVal) maxVal = intensity;
        }
      }
      grid[y][x] = Number(Math.min(1, maxVal).toFixed(2));
    }
  }
  return grid;
}

function createCircleDigitMatrix(cx: number, cy: number, rx: number, ry: number, thickness: number): number[][] {
  const grid: number[][] = Array.from({ length: 28 }, () => Array(28).fill(0));
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < 28; x++) {
      const normDist = Math.hypot((x - cx) / rx, (y - cy) / ry);
      const ringDist = Math.abs(normDist - 1) * ((rx + ry) / 2);
      if (ringDist < thickness) {
        const intensity = Math.exp(-(ringDist * ringDist) / (2 * (thickness * 0.5) ** 2));
        grid[y][x] = Number(Math.min(1, intensity).toFixed(2));
      }
    }
  }
  return grid;
}

export const MNIST_SAMPLES: MnistSample[] = [
  {
    digit: 5,
    label: 'Dígito 5',
    matrix: createDigitMatrix([
      { x0: 8, y0: 5, x1: 20, y1: 5, r: 2.1 },
      { x0: 8, y0: 5, x1: 7, y1: 12, r: 2.1 },
      { x0: 7, y0: 12, x1: 16, y1: 12, r: 2.2 },
      { x0: 16, y0: 12, x1: 20, y1: 16, r: 2.2 },
      { x0: 20, y0: 16, x1: 18, y1: 21, r: 2.2 },
      { x0: 18, y0: 21, x1: 10, y1: 23, r: 2.2 },
      { x0: 10, y0: 23, x1: 7, y1: 20, r: 2.0 },
    ]),
  },
  {
    digit: 0,
    label: 'Dígito 0',
    matrix: createCircleDigitMatrix(13.5, 13.5, 6.8, 8.8, 2.3),
  },
  {
    digit: 7,
    label: 'Dígito 7',
    matrix: createDigitMatrix([
      { x0: 6, y0: 6, x1: 21, y1: 6, r: 2.2 },
      { x0: 21, y0: 6, x1: 13, y1: 15, r: 2.3 },
      { x0: 13, y0: 15, x1: 10, y1: 23, r: 2.3 },
      { x0: 10, y0: 14, x1: 18, y1: 14, r: 1.7 },
    ]),
  },
];