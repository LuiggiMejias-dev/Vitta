import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Servicios from './components/Servicios/Servicios'
import Nosotros from './components/Nosotros/Nosotros' 
import Contacto from './components/Contacto/Contacto'
import AgendarCita from './components/AgendarCita/AgendarCita'

function App() {
  // Eliminamos hasStarted para que entre directo
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar siempre visible con la función del modal */}
        <Navbar onOpenModal={() => setIsModalOpen(true)} /> 
        
        <main className="flex-grow"> 
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            {/* Redirección por defecto al Home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />

        {/* El Modal listo para ser activado desde el Navbar o cualquier botón */}
        <AgendarCita isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </Router>
  );
}

export default App;