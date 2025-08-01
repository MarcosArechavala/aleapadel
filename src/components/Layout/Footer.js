// src/components/Layout/Footer.js
import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="text-center">
        <p>© {new Date().getFullYear()} Padel Masters. Todos los derechos reservados.</p>
        <p>Síguenos en: <a href="#" className="text-light me-2">Facebook</a> <a href="https://www.instagram.com/alea_padel/" className="text-light">Instagram</a></p>
      </Container>
    </footer>
  );
}

export default Footer;