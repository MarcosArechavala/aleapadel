// src/components/SponsorsSection/SponsorsSection.js
import React from 'react';
import { Row, Col, Image } from 'react-bootstrap';
// Si quieres un carrusel de logos sin controles, necesitarías uno custom o una librería
// Por simplicidad, usaremos un grid simple por ahora.

function SponsorsSection({ sponsors }) {
  return (
    <Row className="justify-content-center align-items-center g-4">
      {sponsors.map((sponsor) => (
        <Col xs={6} sm={4} md={3} lg={2} key={sponsor.id} className="text-center">
          <a href={sponsor.link} target="_blank" rel="noopener noreferrer">
            <Image
              src={sponsor.logo}
              alt={sponsor.name}
              fluid
              className="sponsor-logo"
              style={{ maxHeight: '80px', maxWidth: '150px', objectFit: 'contain', filter: 'grayscale(100%) brightness(80%)', transition: 'all 0.3s ease-in-out' }}
              onMouseOver={(e) => e.currentTarget.style.filter = 'grayscale(0%) brightness(100%)'}
              onMouseOut={(e) => e.currentTarget.style.filter = 'grayscale(100%) brightness(80%)'}
            />
          </a>
        </Col>
      ))}
    </Row>
  );
}

export default SponsorsSection;