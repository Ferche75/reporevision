import React, { useState } from 'react';
import TicketHistorial from '../../components/SoporteUsuario/TicketHistorial';
import RespuestaTicket from '../../components/SoporteUsuario/RespuestaTicket';
import EnvioTicket from '../../components/SoporteUsuario/EnvioTicket';
import PreguntasFrecuentesModal from '../../components/Faqs/PreguntasFrecuentesModal';
import './SoporteUsuario.css';

const SoporteUsuario = () => {
  const [ticketSeleccionado, setTicketSeleccionado] = useState(null);
  const [mostrarFAQ, setMostrarFAQ] = useState(false);
  const [tickets, setTickets] = useState([
    {
      id: 1,
      titulo: 'No se puede acceder a las cuentas',
      estado: 'Abierto',
      mensaje: 'No me deja entrar con mi usuario y clave',
      respuesta: '',
    },
    {
      id: 2,
      titulo: 'Problema de facturación',
      estado: 'En espera',
      mensaje: 'Me facturaron doble en mayo',
      respuesta: 'Estamos revisando tu cuenta.',
    },
    {
      id: 3,
      titulo: 'No funciona el botón de crear',
      estado: 'Solucionado',
      mensaje: 'El botón de "crear campaña" no responde.',
      respuesta: 'Ya hicimos una actualización que corrige eso. ¡Probalo de nuevo!',
    },
  ]);

  const handleNuevoTicket = (nuevo) => {
    const ticket = {
      id: Date.now(),
      titulo: `Consulta sobre ${nuevo.tipo}`,
      estado: 'Abierto',
      mensaje: nuevo.mensaje,
      respuesta: '',
    };
    setTickets(prev => [...prev, ticket]);
  };

  const handleResponderTicket = async (id, respuestaTexto) => {
    try {
      const res = await fetch(`https://tu-backend.com/api/tickets/${id}/respuesta`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer TU_TOKEN_AQUI',
        },
        body: JSON.stringify({ respuesta: respuestaTexto }),
      });

      if (!res.ok) throw new Error('No se pudo responder el ticket');

      const ticketActualizado = await res.json();

      setTickets(prev =>
        prev.map(t => (t.id === id ? ticketActualizado : t))
      );

      setTicketSeleccionado(null);
      alert('✅ Ticket actualizado correctamente');
    } catch (err) {
      console.error('❌ Error al responder ticket:', err);
      alert('❌ Ocurrió un error al responder el ticket');
    }
  };

  return (
    <div className="soporte-wrapper">
      <div className="faq-top-left">
        <button className="btn-faq" onClick={() => setMostrarFAQ(true)}>
          Preguntas frecuentes
        </button>
      </div>

      {mostrarFAQ && <PreguntasFrecuentesModal onClose={() => setMostrarFAQ(false)} />}

      <div className="soporte-superior">
        <EnvioTicket onEnviar={handleNuevoTicket} />
        <div className="respuesta-panel">
          {ticketSeleccionado ? (
            <RespuestaTicket ticket={ticketSeleccionado} onResponder={handleResponderTicket} />
          ) : (
            <div className="respuesta-vacia">
              <h3>No hay ticket seleccionado</h3>
              <p>Seleccioná un ticket para ver la conversación.</p>
            </div>
          )}
        </div>
      </div>

      <TicketHistorial tickets={tickets} onSeleccionarTicket={setTicketSeleccionado} />
    </div>
  );
};

export default SoporteUsuario;
