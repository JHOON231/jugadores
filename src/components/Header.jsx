import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header-container">
      <h1>Catálogo Profesional de Jugadores</h1>
      <p>
        Explora la información detallada de tus futbolistas favoritos: 
        posiciones, clubes actuales, edades y estadísticas en tiempo real desde la API.
      </p>
    </header>
  );
}

export default Header;