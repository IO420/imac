'use client';

import styles from './Footer.module.css';

export function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.infoGroup}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/unam-escudo-azul.png"
            alt="Escudo UNAM"
            className={styles.shield}
          />
          <p className={styles.statusText}>
            <strong>Estado del Proyecto:</strong> Etapas 1 y 2 completadas.
            Ejecución experimental y análisis de resultados programados para
            Etapa 3.
          </p>
        </div>

        <button
          type="button"
          onClick={handleScrollTop}
          className={styles.backToTop}
        >
          Volver al inicio ↑
        </button>
      </div>
    </footer>
  );
}