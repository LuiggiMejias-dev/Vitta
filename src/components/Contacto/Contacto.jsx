import styles from './Contacto.module.css';

const Contacto = () => {
  const contactoImg = "https://images.unsplash.com/photo-1557825835-70d97c4aa567?q=80&w=2070&auto=format&fit=crop";

  return (
    <section className={styles.contacto}>
      <div className={styles.container}>
        
        {/* PARTE IZQUIERDA: INFO E IMAGEN */}
        <div className={styles.infoSide}>
          <p className={styles.badge}>Hablemos</p>
          <h2 className={styles.title}>Estamos aquí para <br/> <span className={styles.highlight}>escucharte.</span></h2>
          <p className={styles.subtitle}>
            ¿Tienes dudas sobre nuestros servicios o quieres empezar tu plan? Escríbenos y nuestro equipo te contactará en menos de 24 horas.
          </p>
          
          <div className={styles.contactDetails}>
            <div className={styles.detailItem}>
              <div className={styles.iconBox}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <h4>Ubicación</h4>
                <p>Centro Tecnológico Vitta, Piso 12.</p>
              </div>
            </div>
            <div className={styles.detailItem}>
              <div className={styles.iconBox}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <h4>Email</h4>
                <p>luiggimc2112@gmail.com</p>
              </div>
            </div>
          </div>

          <div className={styles.imageWrapper}>
            <img src={contactoImg} alt="Contacto Vitta" className={styles.sideImg} />
          </div>
        </div>

        {/* PARTE DERECHA: FORMULARIO */}
        <div className={styles.formSide}>
          <div className={styles.formCard}>
            <form className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Nombre Completo</label>
                <input type="text" placeholder="Ej. Luiggi Mejias" required />
              </div>
              
              <div className={styles.inputGroup}>
                <label>Correo Electrónico</label>
                <input type="email" placeholder="tu@email.com" required />
              </div>

              <div className={styles.inputGroup}>
                <label>¿En qué podemos ayudarte?</label>
                <select>
                  <option disabled selected>Selecciona una opción</option>
                  <option>Chequeo Digital</option>
                  <option>Nutrición</option>
                  <option>Gestión de Estrés</option>
                  <option>Otro</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label>Mensaje</label>
                <textarea placeholder="Cuéntanos un poco más..." rows="4"></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Enviar Mensaje
                <span className={styles.btnDot}></span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contacto;