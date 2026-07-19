import React from 'react';
import './JugadorCard.css';

function JugadorCard({ jugador }) {
  // Manejo de imagen de respaldo por si photoUrl viene vacío o roto
  const imagenFallback = "https://via.placeholder.com/150?text=Sin+Foto";

  return (
    <div className="jugador-card">
      <div className="card-image-container">
        <img 
          src={jugador.photoUrl || imagenFallback} 
          alt={jugador.name} 
          className="jugador-photo"
          onError={(e) => { e.target.src = imagenFallback; }}
        />
        <span className="jugador-number">#{jugador.number}</span>
      </div>
      <div className="card-info">
        <h3 className="jugador-name">{jugador.name}</h3>
        <p className="jugador-position"><strong>Posición:</strong> {jugador.position}</p>
        <p className="jugador-team"><strong>Club:</strong> {jugador.currentClub}</p>
        <p className="jugador-national"><strong>Selección:</strong> {jugador.nationalTeam}</p>
        <p className="jugador-age"><strong>Edad:</strong> {jugador.age} años ({jugador.birthDate})</p>
      </div>
    </div>
  );
}

export default JugadorCard;