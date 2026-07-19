import React, { useState, useEffect } from 'react';
import JugadorCard from './JugadorCard';
import './JugadorList.css';

function JugadorList({ onJugadoresCargados }) {
  const [jugadores, setJugadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jugadores.up.railway.app/players')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo conectar con el servidor de la API');
        }
        return response.json();
      })
      .then((responseData) => {

        const listaJugadores = responseData.data || [];
        setJugadores(listaJugadores);
        
        onJugadoresCargados(listaJugadores.length);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, [onJugadoresCargados]);

  if (cargando) {
    return <div className="estado-mensaje cargando">Cargando catálogo de jugadores...</div>;
  }


  if (error) {
    return <div className="estado-mensaje error">⚠️ Error: {error}</div>;
  }


  if (jugadores.length === 0) {
    return <div className="estado-mensaje sin-resultados">No se encontraron jugadores registrados.</div>;
  }

  return (
    <div className="jugadores-container">
      <div className="jugadores-grid">
        {jugadores.map((jugador) => (
          <JugadorCard key={jugador.id} jugador={jugador} />
        ))}
      </div>
    </div>
  );
}

export default JugadorList;