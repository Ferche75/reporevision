// src/components/SoporteUsuario/RespuestaTicket.js
import React, { useState } from 'react';
import './RespuestaTicket.css';

const RespuestaTicket = ({ ticket, onResponder }) => {
  const [respuesta, setRespuesta] = useState('');

  if (!ticket) return null;

  const mensajeUsuario = ticket.mensaje || '';
  const respuestaSoporte = ticket.respuesta;

  const handleResponder = () => {
    if (!respuesta.trim()) return alert('Escribí una respuesta');
    onResponder(ticket.id, respuesta);
    setRespuesta('');
  };

  return (
    <div className="respuesta-container">
      <h3>{ticket.titulo}</h3>
      <p className="estado">Status: <strong>{ticket.estado}</strong></p>

      <div className="mensaje-inicial">
        <p>{mensajeUsuario}</p>
      </div>

      {respuestaSoporte && (
        <div className="respuesta-soporte">
          <strong>Respuesta del equipo de soporte</strong>
          <p>{respuestaSoporte}</p>
        </div>
      )}

      <textarea
        placeholder="Responder al equipo de soporte"
        className="respuesta-input"
        value={respuesta}
        onChange={(e) => setRespuesta(e.target.value)}
      />

      <div className="respuesta-botones">
        <button className="btn-oscuro" onClick={handleResponder}>Responder</button>
      </div>
    </div>
  );
};

export default RespuestaTicket;
