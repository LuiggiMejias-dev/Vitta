import React, { useEffect, useState } from 'react';
import styles from './AgendarCita.module.css';

const AgendarCita = ({ isOpen, onClose }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicios = [
    { id: 'chequeo', icon: '🔬', label: 'Chequeo Digital' },
    { id: 'nutricion', icon: '🥗', label: 'Plan Nutricional' },
    { id: 'mental', icon: '🧠', label: 'Salud Mental' },
    { id: 'movimiento', icon: '🏃‍♂️', label: 'Cuerpo Vital' }
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Resetear estados al cerrar
      setTimeout(() => {
        setIsSubmitted(false);
        setSelectedOption(null);
        setPhone('');
      }, 300);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedOption) return;
    setIsSubmitted(true); // Cambiamos al mini-modal de éxito
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        
        {!isSubmitted ? (
          <>
            <div className={styles.header}>
              <span className={styles.badge}>Atención Express</span>
              <h2 className={styles.title}>Reserva tu <span className={styles.highlight}>espacio</span></h2>
              <p className={styles.subtitle}>Selecciona una especialidad y te contactaremos.</p>
            </div>

            <div className={styles.optionsGrid}>
              {servicios.map((s) => (
                <div 
                  key={s.id}
                  className={`${styles.optionCard} ${selectedOption === s.id ? styles.activeCard : ''}`}
                  onClick={() => setSelectedOption(s.id)}
                >
                  <div className={styles.icon}>{s.icon}</div>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <form className={styles.quickForm} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.label}>Tu Teléfono / WhatsApp</label>
                  <span className={`${styles.counter} ${phone.length === 9 ? styles.counterFull : ''}`}>
                    {phone.length}/9
                  </span>
                </div>
                <input 
                  type="tel" 
                  placeholder="999 999 999" 
                  className={styles.input} 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                  required 
                />
              </div>
              <button type="submit" className={styles.submitBtn} disabled={!selectedOption}>
                SOLICITAR CITA AHORA
                <span className={styles.btnDot}></span>
              </button>
            </form>
          </>
        ) : (
          /* ESTO ES LO QUE QUERÍAS: EL MINI AVISO DE ÉXITO */
          <div className={styles.successWrapper}>
            <div className={styles.successCircle}>
              <span className={styles.successCheck}>✓</span>
            </div>
            <h3 className={styles.successTitle}>¡Solicitud Exitosa!</h3>
            <p className={styles.successText}>
              Hemos recibido tu mensaje. Un asesor de <strong>Vitta</strong> te contactará en menos de 15 minutos.
            </p>
            <button className={styles.finishBtn} onClick={onClose}>
              Entendido
            </button>
          </div>
        )}

        <div className={styles.footerWrapper}>
          <div className={styles.divider}></div>
          <p className={styles.footerNote}>🕒 Protocolo de respuesta rápida activado</p>
        </div>
      </div>
    </div>
  );
};

export default AgendarCita;