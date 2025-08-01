import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function ContactSection() {
  const telefonoLasNaves = "362 518-7523";
  const telLasNavesLink = "tel:+543625187523";
  const ubicacionLasNaves = "Juan Manuel de Rosas 3150";
  // Enlace a Google Maps para Las Naves
  const mapLasNavesLink = "https://www.google.com/maps/search/?api=1&query=Juan+Manuel+de+Rosas+3150+Resistencia"; // Agregamos "Resistencia" para mayor precisión en la búsqueda

  const telefonoAlea = "3794 69-8244";
  const telAleaLink = "tel:+543794698244";
  const ubicacionAlea = "Av 25 de mayo 3355";
  // Enlace a Google Maps para Alea
  const mapAleaLink = "https://www.google.com/maps/search/?api=1&query=Av+25+de+mayo+3355+Resistencia"; // Agregamos "Resistencia" para mayor precisión en la búsqueda

  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Contacto</h2>
        <Row className="justify-content-center g-4">
          <Col md={5}>
            <Card className="shadow-sm h-100 text-center">
              <Card.Body className="d-flex flex-column justify-content-between"> {/* Flex para mejor alineación vertical */}
                <div>
                  <i className="bi bi-telephone-fill display-4 text-primary mb-3"></i>
                  <Card.Title className="h4">Las Naves Padel Club Resistencia</Card.Title>
                  <Card.Text>
                    <a href={telLasNavesLink} className="text-decoration-none fw-bold fs-5 text-dark">
                      {telefonoLasNaves}
                    </a>
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    Haz clic para llamar directamente.
                  </Card.Text>
                </div>
                <div className="mt-3"> {/* Agregado un margen superior para separar si el contenido superior crece */}
                  <i className="bi bi-geo-alt-fill display-5 text-primary mb-2"></i> {/* Ícono para ubicación */}
                  <Card.Text className="fw-bold fs-6">
                    <a
                      href={mapLasNavesLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-dark"
                    >
                      {ubicacionLasNaves}
                    </a>
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    Haz clic para ver en Google Maps.
                  </Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={5}>
            <Card className="shadow-sm h-100 text-center">
              <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                  <i className="bi bi-telephone-fill display-4 text-success mb-3"></i>
                  <Card.Title className="h4">Alea Padel Fontana</Card.Title>
                  <Card.Text>
                    <a href={telAleaLink} className="text-decoration-none fw-bold fs-5 text-dark">
                      {telefonoAlea}
                    </a>
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    Haz clic para llamar directamente.
                  </Card.Text>
                </div>
                <div className="mt-3">
                  <i className="bi bi-geo-alt-fill display-5 text-success mb-2"></i>
                  <Card.Text className="fw-bold fs-6">
                    <a
                      href={mapAleaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-dark"
                    >
                      {ubicacionAlea}
                    </a>
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    Haz clic para ver en Google Maps.
                  </Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-5 text-center">
            <Col>
                <p className="lead">¿Prefieres escribirnos? ¡Estamos para ayudarte!</p>
                <a href="mailto:info@padelmasters.com" className="btn btn-outline-dark btn-lg">
                    <i className="bi bi-envelope-fill me-2"></i> Envíanos un Email
                </a>
            </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ContactSection;