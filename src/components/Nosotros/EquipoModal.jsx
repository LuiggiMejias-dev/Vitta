import React from 'react';
import styles from './EquipoModal.module.css';

const EquipoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const integrantes = [
    {
      nombre: "Dr. Julián Vera",
      rol: "Director Médico",
      tag: "Medicina Preventiva",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
    },
    {
      nombre: "Elena Ríos",
      rol: "Head de Nutrición",
      tag: "Nutrición Funcional",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1974&auto=format&fit=crop"
    },
    {
      nombre: "Marco Soler",
      rol: "Especialista de Datos",
      tag: "Bioestadística",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        
        <div className={styles.header}>
          <span className={styles.badge}>Staff Especializado</span>
          <h2 className={styles.title}>Nuestros <span className={styles.highlight}>Expertos</span></h2>
        </div>

        <div className={styles.teamGrid}>
          {integrantes.map((miembro, index) => (
            <div key={index} className={styles.memberCard}>
              <div className={styles.imageWrapper}>
                <img src={miembro.img} alt={miembro.nombre} className={styles.memberImg} />
                <div className={styles.memberOverlay}>
                  <span className={styles.memberTag}>{miembro.tag}</span>
                </div>
              </div>
              <div className={styles.memberInfo}>
                <h4 className={styles.memberName}>{miembro.nombre}</h4>
                <p className={styles.memberRol}>{miembro.rol}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EquipoModal;