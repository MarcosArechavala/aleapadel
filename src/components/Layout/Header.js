// src/components/Layout/Header.js
import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import logo from '../../assets/images/logo-padel.png';

function Header() {
  const aleaFontanaUrl = "https://atcsports.io/venues/alea-padel-fontana";
  const lasNavesResistenciaUrl = "https://atcsports.io/venues/las-naves-padel-club-resistencia";

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home">
          <img
            src={logo}
            height="30"
            className="d-inline-block align-top me-2"
            alt="Logo Padel Complex"
          />
          Padel Masters
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#tournament-photos" className="fw-bold">Torneos</Nav.Link>
            <Nav.Link href="#upcoming-events" className="fw-bold">Eventos</Nav.Link>
            <Nav.Link href="#sponsors" className="fw-bold">Sponsors</Nav.Link>
            <Nav.Link href="#contact" className="fw-bold">Contacto</Nav.Link> {/* CAMBIO AQUÍ: APUNTA A #contact */}

            <NavDropdown
              title={<span className="text-white bg-success px-3 py-2 rounded-pill fw-bold">Reservar Cancha</span>}
              id="reserva-nav-dropdown"
              align="end"
              className="ms-3 custom-dropdown-hover"
            >
              <div className="bg-white shadow-lg rounded p-2">
                <NavDropdown.Header className="text-muted small">Selecciona un complejo:</NavDropdown.Header>
                <NavDropdown.Divider />
                <NavDropdown.Item
                  href={aleaFontanaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-geo-alt-fill me-2 text-primary"></i> Alea Padel Fontana
                </NavDropdown.Item>
                <NavDropdown.Item
                  href={lasNavesResistenciaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-geo-alt-fill me-2 text-success"></i> Las Naves Padel Club Resistencia
                </NavDropdown.Item>
              </div>
            </NavDropdown>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;