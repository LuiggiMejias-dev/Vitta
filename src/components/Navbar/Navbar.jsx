import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';
import logo from '../../assets/logo-vitta.png'; 

const Navbar = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  // Función para cerrar el menú móvil y abrir el modal
  const handleCtaMobile = () => {
    setIsOpen(false);
    onOpenModal();
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logoContainer} onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Vitta Logo" className={styles.logoImg} />
        </Link>
        
        <button className={`${styles.hamburger} ${isOpen ? styles.isActive : ''}`} onClick={toggleMenu}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        <ul className={`${styles.navLinks} ${isOpen ? styles.navLinksActive : ''}`}>
          <li><Link to="/" className={styles.link} onClick={() => setIsOpen(false)}>Inicio</Link></li>
          <li><Link to="/servicios" className={styles.link} onClick={() => setIsOpen(false)}>Servicios</Link></li>
          <li><Link to="/nosotros" className={styles.link} onClick={() => setIsOpen(false)}>Nosotros</Link></li>
          <li><Link to="/contacto" className={styles.link} onClick={() => setIsOpen(false)}>Contacto</Link></li>
          <li className={styles.mobileCta}>
            {/* Botón Móvil */}
            <button className={styles.navBtn} onClick={handleCtaMobile}>
              Agendar Cita
            </button>
          </li>
        </ul>

        <div className={styles.cta}>
          {/* Botón Escritorio */}
          <button className={styles.navBtn} onClick={onOpenModal}>
            Agendar Cita
          </button>
        </div>
      </div>
      {isOpen && <div className={styles.overlay} onClick={toggleMenu}></div>}
    </nav>
  );
};

export default Navbar;