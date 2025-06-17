// src/components/SoporteUsuario/TicketHistorial.js
import React from 'react';
import { Eye, Pencil } from 'lucide-react';
import campana from '../../assets/images/campana1.png';
import './TicketHistorial.css';

const TicketHistorial = ({ tickets, onSeleccionarTicket }) => {
  return (
    <div className="historial-container">
      <div className="historial-header">
        <img src={campana} alt="icono campana" className="historial-icono" />
        <div>
          <h3 className="historial-titulo">Mis tickets enviados</h3>
          <p className="historial-subtitulo">Revisá el estado y la prioridad de tus consultas</p>
        </div>
      </div>

      {tickets.map(ticket => (
        <div key={ticket.id} className="ticket-card">
          <div className="ticket-card-top">
            <span className="ticket-titulo">{ticket.titulo}</span>
            <div className="ticket-acciones">
              <span className={`ticket-estado estado-${ticket.estado.toLowerCase()}`}>
                {ticket.estado}
              </span>
              <Eye
                className="ticket-icono"
                title="Ver ticket"
                onClick={() => onSeleccionarTicket(ticket)}
              />
              {ticket.estado === 'Abierto' && (
                <Pencil
                  className="ticket-icono"
                  title="Responder"
                  onClick={() => onSeleccionarTicket(ticket)}
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketHistorial;
