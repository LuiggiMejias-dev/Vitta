import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Hero.module.css';
import heroImg from '../../assets/herop.png'; 
import AgendarCita from '../AgendarCita/AgendarCita';

const Hero = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section 
        className={styles.heroContainer} 
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className={styles.overlay}>
          <div className={styles.content}>
            <span className={styles.topLabel}>Plataforma de Salud Integral</span>
            
            <h1 className={styles.title}>
              Vitta: Tu equilibrio, <br />
              <span className={styles.highlight}>nuestra prioridad.</span>
            </h1>
            
            <p className={styles.subtitle}>
              Acompañamos tu camino hacia una vida más saludable con un enfoque integral en bienestar, nutrición y salud mental.
            </p>
            
            <div className={styles.buttonGroup}>
              <button 
                className={styles.primaryBtn} 
                onClick={() => setIsModalOpen(true)} // Abrimos el modal al hacer clic
              >
                Comenzar el cambio
              </button>

              <button 
                className={styles.secondaryBtn} 
                onClick={() => navigate('/servicios')}
              >
                Ver servicios
              </button>
            </div>
          </div>
        </div>
      </section>
      <AgendarCita 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default Hero;