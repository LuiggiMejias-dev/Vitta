import React from 'react';
import styles from './DetalleServicioModal.module.css';

const DetalleServicioModal = ({ isOpen, onClose, servicio, onOptimizar }) => {
  if (!isOpen || !servicio) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Botón de cerrar */}
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        
        <div className={styles.splitLayout}>
          {/* COLUMNA IZQUIERDA: IMAGEN */}
          <div className={styles.imageColumn}>
            <img src={servicio.imagen} alt={servicio.titulo} className={styles.sideImg} />
            <div className={styles.imgOverlay}></div>
            <span className={styles.imgBadge}>Vitta Tech Protocol</span>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN */}
          <div className={styles.infoColumn}>
            <header className={styles.modalHeader}>
              <span className={styles.serviceId}>Módulo {servicio.icono}</span>
              <h2 className={styles.modalTitle}>{servicio.titulo}</h2>
            </header>
            
            <p className={styles.description}>{servicio.detalleLargo}</p>

            <div className={styles.benefitsSection}>
              <h3>Impacto Directo:</h3>
              <ul className={styles.benefitsList}>
                {servicio.beneficios?.map((beneficio, index) => (
                  <li key={index}>{beneficio}</li>
                ))}
              </ul>
            </div>

            {/* BOTÓN CONECTADO: Al darle clic, ejecuta 'onOptimizar' del padre */}
            <button className={styles.actionBtn} onClick={onOptimizar}>
              Optimizar mi Salud
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleServicioModal;