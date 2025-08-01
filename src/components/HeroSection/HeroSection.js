// src/components/HeroSection/HeroSection.js
import React from 'react';
import { Carousel, Button, Dropdown } from 'react-bootstrap'; // No necesitamos ButtonGroup si no hay split toggle
import heroImage1 from '../../assets/images/hero-padel-1.jpg';
import heroImage2 from '../../assets/images/hero-padel-2.jpg';
import heroImage3 from '../../assets/images/hero-padel-3.jpg';

function HeroSection() {
  const aleaFontanaUrl = "https://atcsports.io/venues/alea-padel-fontana";
  const lasNavesResistenciaUrl = "https://atcsports.io/venues/las-naves-padel-club-resistencia";

  return (
    <Carousel fade controls={true} indicators={true}>
      <Carousel.Item interval={5000}>
        <img
          className="d-block w-100"
          src={heroImage1}
          alt="Primera Slide - Momentos del Torneo"
          style={{ maxHeight: '600px', objectFit: 'cover' }}
        />
        <Carousel.Caption className="text-start">
          <h1 className="display-4 fw-bold text-shadow-dark">Vive la Pasión del Padel</h1>
          <p className="lead text-shadow-dark">Revive los mejores momentos de nuestros torneos.</p>
          <div className="d-flex align-items-center mt-3">
            <Button variant="primary" size="lg" className="me-2">Ver Torneos</Button>

            {/* AQUÍ ESTÁ EL CAMBIO: TODO EL CONTENIDO EN EL Dropdown.Toggle */}
            <Dropdown> {/* Quitamos 'as={ButtonGroup}' si no hay botón principal y split */}
              <Dropdown.Toggle
                variant="outline-light" // Color del botón principal
                size="lg" // Tamaño del botón principal
                id="dropdown-booking-main-btn" // Un ID único para el toggle
                className="fw-bold" // Negrita para el texto
              >
                <i className="bi bi-calendar-check-fill me-2"></i> Reservar Cancha
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow-lg rounded">
                <Dropdown.Header className="text-muted small">Selecciona un complejo:</Dropdown.Header>
                <Dropdown.Divider />
                <Dropdown.Item
                  href={aleaFontanaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-geo-alt-fill me-2 text-primary"></i> Alea Padel Fontana
                </Dropdown.Item>
                <Dropdown.Item
                  href={lasNavesResistenciaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-geo-alt-fill me-2 text-success"></i> Las Naves Padel Club Resistencia
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item interval={5000}>
        <img
          className="d-block w-100"
          src={heroImage2}
          alt="Segunda Slide - Próximos Eventos"
          style={{ maxHeight: '600px', objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h1 className="display-4 fw-bold text-shadow-dark">Próximo Torneo de Invierno</h1>
          <p className="lead text-shadow-dark">Inscríbete ahora y compite por grandes premios.</p>
          <Button variant="primary" size="lg">Ver Detalles del Evento</Button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item interval={5000}>
        <img
          className="d-block w-100"
          src={heroImage3}
          alt="Tercera Slide - Instalaciones"
          style={{ maxHeight: '600px', objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h1 className="display-4 fw-bold text-shadow-dark">Instalaciones de Primer Nivel</h1>
          <p className="lead text-shadow-dark">Canchas profesionales, iluminación LED y ambiente excepcional.</p>
          <Button variant="primary" size="lg">Conoce Más</Button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default HeroSection;