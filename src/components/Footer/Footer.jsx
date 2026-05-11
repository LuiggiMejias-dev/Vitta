import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topGlow}></div>
      
      <div className={styles.container}>
        <div className={styles.mainContent}>
          
          {/* COLUMNA 1: BRANDING */}
          <div className={styles.column}>
            <h2 className={styles.logo}>Vitta<span className={styles.dot}>.</span></h2>
            <p className={styles.tagline}>Bienestar y Salud</p>
          </div>

          {/* COLUMNA 2: MONITOR DE ESTADO (CENTRO) */}
          <div className={`${styles.column} ${styles.centerCol}`}>
            <div className={styles.statusMonitor}>
              <div className={styles.monitorHeader}>
                <span className={styles.statusLight}></span>
                <span className={styles.statusTitle}>SISTEMA ACTIVO</span>
                <span className={styles.city}>LIMA, PERÚ</span>
              </div>
              <div className={styles.timeRow}>
                <div className={styles.timeInfo}>
                  <span className={styles.timeLabel}>DÍAS</span>
                  <span className={styles.timeValue}>LUN — SÁB</span>
                </div>
                <div className={styles.timeInfo}>
                  <span className={styles.timeLabel}>HORARIO</span>
                  <span className={styles.timeValue}>08:00 — 20:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA 3: CONTACTO */}
          <div className={`${styles.column} ${styles.rightCol}`}>
            <div className={styles.contactGroup}>
              <span className={styles.smallLabel}>Escríbenos</span>
              <a href="mailto:hola@vitta.com" className={styles.email}>luiggimc2112@gmail.com</a>
            </div>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}>Instagram</a>
              <span className={styles.sep}>/</span>
              <a href="#" className={styles.socialLink}>LinkedIn</a>
            </div>
          </div>

        </div>

        {/* BARRA INFERIOR */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© {currentYear} VITTA GROUP</p>
          <div className={styles.systemBox}>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;