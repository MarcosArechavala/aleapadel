import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HeroSection from './components/HeroSection/HeroSection';
import TournamentPhotos from './components/TournamentPhotos/TournamentPhotos';
import UpcomingEvents from './components/UpcomingEvents/UpcomingEvents';
import SponsorsSection from './components/SponsorsSection/SponsorsSection';
import ContactSection from './components/ContactSection/ContactSection'; // IMPORTAR NUEVO COMPONENTE

// Importar datos mock (ejemplo, en un proyecto real vendrían de una API)
import { tournamentsData } from './data/tournaments';
import { eventsData } from './data/events';
import { sponsorsData } from './data/sponsors';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <section id="tournament-photos" className="py-5 bg-light">
                <div className="container">
                  <h2 className="text-center mb-4">Galería de Torneos</h2>
                  <TournamentPhotos photos={tournamentsData} />
                </div>
              </section>

              <section id="upcoming-events" className="py-5">
                <div className="container">
                  <h2 className="text-center mb-4">Próximos Eventos</h2>
                  <UpcomingEvents events={eventsData} />
                </div>
              </section>

              <section id="sponsors" className="py-5 bg-light">
                <div className="container">
                  <h2 className="text-center mb-4">Nuestros Aliados</h2>
                  <SponsorsSection sponsors={sponsorsData} />
                </div>
              </section>

              {/* RENDERIZAR NUEVO COMPONENTE DE CONTACTO */}
              <ContactSection />
            </>
          } />
          {/* Aquí puedes añadir más rutas para páginas internas, ej: /eventos/:id, /torneos/:id */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
