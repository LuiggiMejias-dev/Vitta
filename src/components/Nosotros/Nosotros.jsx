import React, { useState } from 'react';
import styles from './Nosotros.module.css';
import EquipoModal from './EquipoModal';

const equipoImg = "https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=2070&auto=format&fit=crop";

const Nosotros = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="nosotros" className={styles.nosotros}>
      <div className={styles.container}>
        <div className={styles.imageSide}>
          <div className={styles.imageWrapper}>
            <img src={equipoImg} alt="Equipo Vitta" className={styles.mainImg} />
            <div className={styles.experienceBadge}>
              <span className={styles.expNumber}>10+</span>
              <span className={styles.expText}>Años de <br/> Experiencia</span>
            </div>
          </div>
        </div>

        <div className={styles.textSide}>
          <span className={styles.badge}>Nuestra Esencia</span>
          <h2 className={styles.title}>
            Tecnología al servicio <br />
            <span className={styles.highlight}>de tu bienestar.</span>
          </h2>
          
          <p className={styles.description}>
            En <strong>Vitta</strong>, no solo cuidamos tu salud; transformamos la manera en que te relacionas con tu cuerpo.
          </p>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3>5k+</h3>
              <p>Vidas transformadas</p>
            </div>
            <div className={styles.statLine}></div>
            <div className={styles.statItem}>
              <h3>24/7</h3>
              <p>Soporte digital</p>
            </div>
          </div>

          <button className={styles.learnMore} onClick={() => setIsModalOpen(true)}>
            Conoce al equipo
            <span className={styles.dot}></span>
          </button>
        </div>
      </div>

      {/* MODAL DEL EQUIPO */}
      <EquipoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Nosotros;