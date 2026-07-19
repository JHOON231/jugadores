import React from 'react';
import './Navbar.css';

function Navbar({ totalJugadores }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        ⚽ FIFA Catalog
      </div>
      <div className="navbar-counter">
        Jugadores cargados: <span className="counter-badge">{totalJugadores}</span>
      </div>
    </nav>
  );
}

export default Navbar;