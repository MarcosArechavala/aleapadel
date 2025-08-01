// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
// Importa tu archivo SCSS principal que ahora incluye Bootstrap
import './scss/custom.scss'; // <<-- ASEGÚRATE QUE ESTA RUTA ES CORRECTA
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
