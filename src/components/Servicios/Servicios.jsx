import React, { useState } from 'react';
import styles from './Servicios.module.css';
import DetalleServicioModal from './DetalleServicioModal';
import AgendarCita from '../AgendarCita/AgendarCita'; 

const Servicios = () => {
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [isAgendarOpen, setIsAgendarOpen] = useState(false);

  // Restauramos tus datos originales
  const serviciosData = [
    { 
      id: 1, 
      titulo: "Chequeo Digital", 
      descripcion: "Escaneamos tu salud actual con datos precisos.", 
      detalleLargo: "Nuestra tecnología de escaneo no invasivo analiza más de 50 biomarcadores clave en minutos para darte un panorama real.",
      beneficios: ["Análisis de biomarcadores", "Predicción por IA", "Reporte detallado PDF"],
      imagen: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
      icono: "01" 
    },
    { 
      id: 2, 
      titulo: "Nutrición Inteligente", 
      descripcion: "Planes diseñados como combustible para tu vida.", 
      detalleLargo: "Diseñamos una estrategia nutricional optimizada basada en tu tasa metabólica y objetivos personales.",
      beneficios: ["Bio-personalización", "Control de glucosa", "Recetario dinámico"],
      imagen: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop",
      icono: "02" 
    },
    { 
      id: 3, 
      titulo: "Gestión del Estrés", 
      descripcion: "Técnicas modernas para recuperar el enfoque.", 
      detalleLargo: "Implementamos sistemas que te enseñan a controlar tu sistema nervioso y reducir niveles de cortisol.",
      beneficios: ["Entrenamiento en coherencia", "Monitoreo de estrés", "Sesiones guiadas"],
      imagen: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2070&auto=format&fit=crop",
      icono: "03" 
    },
    { 
      id: 4, 
      titulo: "Cuerpo en Movimiento", 
      descripcion: "Rutinas para mejorar fuerza y movilidad.", 
      detalleLargo: "Evaluamos tus patrones de movimiento para detectar desequilibrios y mejorar tu rendimiento físico.",
      beneficios: ["Corrección postural", "Prevención de lesiones", "Fuerza funcional"],
      imagen: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      icono: "04" 
    }
  ];

  const handleOptimizarDirecto = () => {
    setServicioSeleccionado(null);
    setIsAgendarOpen(true);
  };

  return (
    <section className={styles.servicios}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.badge}>COMO TE AYUDAMOS</span>
          <h2 className={styles.title}>
            Tu salud bajo control, <span className={styles.highlight}>sin complicaciones.</span>
          </h2>
        </header>

        <div className={styles.grid}>
          {serviciosData.map((servicio) => (
            <div key={servicio.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.number}>{servicio.icono}</span>
                <div className={styles.techDot}></div>
              </div>
              <h3 className={styles.cardTitle}>{servicio.titulo}</h3>
              <p className={styles.cardDesc}>{servicio.descripcion}</p>
              <button 
                className={styles.btnAction} 
                onClick={() => setServicioSeleccionado(servicio)}
              >
                VER MÁS INFORMACIÓN <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <DetalleServicioModal 
        isOpen={!!servicioSeleccionado}
        onClose={() => setServicioSeleccionado(null)}
        servicio={servicioSeleccionado}
        onOptimizar={handleOptimizarDirecto} 
      />

      <AgendarCita 
        isOpen={isAgendarOpen} 
        onClose={() => setIsAgendarOpen(false)} 
      />
    </section>
  );
};

export default Servicios;