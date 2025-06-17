import React, { useState, useEffect } from 'react';
import CardSugerencia from '../../components/Sugerencias/CardSugerencia';
import SwitchSugerencias from '../../components/Sugerencias/SwitchSugerencias';
import BotonSugerencia from '../../components/Sugerencias/BotonSugerencia';
import ModalSugerencia from '../../components/Sugerencias/ModalSugerencia';
import './Sugerencias.css';

const sugerenciasIniciales = [
  // EN VOTACIÓN (9)
  { texto: 'Poder filtrar clientes por tipo de compra y fecha de actividad', votos: 18, estado: 'En votación' },
  { texto: 'Exportar reportes de ventas semanales a Excel y PDF', votos: 12, estado: 'En votación' },
  { texto: 'Agregar soporte por WhatsApp directamente desde el panel', votos: 7, estado: 'En votación' },
  { texto: 'Permitir configurar horarios de atención en soporte', votos: 6, estado: 'En votación' },
  { texto: 'Integración con Google Calendar para turnos', votos: 14, estado: 'En votación' },
  { texto: 'Notificaciones por mail al recibir nuevos mensajes', votos: 9, estado: 'En votación' },
  { texto: 'Agregar historial de acciones por usuario', votos: 11, estado: 'En votación' },
  { texto: 'Permitir marcar clientes como “destacados”', votos: 4, estado: 'En votación' },
  { texto: 'Vista agrupada por sucursales en dashboard', votos: 8, estado: 'En votación' },

  // EN DESARROLLO (2)
  { texto: 'Editor visual de mails automatizados', votos: 16, estado: 'En desarrollo' },
  { texto: 'Posibilidad de clonar campañas de marketing', votos: 13, estado: 'En desarrollo' },

  // IMPLEMENTADAS (2)
  { texto: 'Notificaciones push para avisos de stock bajo', votos: 4, estado: 'Implementadas' },
  { texto: 'Vista previa de mails automatizados antes de enviarlos', votos: 9, estado: 'Implementadas' }
];

const Sugerencias = () => {
  const [estadoActivo, setEstadoActivo] = useState('En votación');
  const [mostrarModal, setMostrarModal] = useState(false);

  const [sugerencias, setSugerencias] = useState([]);
  const [votosHechos, setVotosHechos] = useState([]);

  // ✅ Cargar sugerencias y resetear si están incompletas
  useEffect(() => {
    const localSugerencias = JSON.parse(localStorage.getItem('sugerencias'));
    if (!localSugerencias || localSugerencias.length < 10) {
      localStorage.setItem('sugerencias', JSON.stringify(sugerenciasIniciales));
      setSugerencias(sugerenciasIniciales);
    } else {
      setSugerencias(localSugerencias);
    }

    const localVotos = JSON.parse(localStorage.getItem('votosHechos')) || [];
    setVotosHechos(localVotos);
  }, []);

  const guardarSugerencias = (lista) => {
    setSugerencias(lista);
    localStorage.setItem('sugerencias', JSON.stringify(lista));
  };

  const votar = (index) => {
    if (votosHechos.includes(index)) return;

    const actualizadas = sugerencias.map((s, i) =>
      i === index ? { ...s, votos: s.votos + 1 } : s
    );
    guardarSugerencias(actualizadas);

    const nuevosVotos = [...votosHechos, index];
    setVotosHechos(nuevosVotos);
    localStorage.setItem('votosHechos', JSON.stringify(nuevosVotos));
  };

  const agregarSugerencia = (nueva) => {
    const actualizadas = [...sugerencias, nueva];
    guardarSugerencias(actualizadas);
  };

  return (
    <div className="sugerencias">
      <div className="sugerencias-header">
        <div>
          <h2>Cuéntale a nuestro equipo<br />tus sugerencias para mejorar</h2>
          <p>La más votada será tomada por el equipo para desarrollar</p>
        </div>
        <BotonSugerencia abrirModal={() => setMostrarModal(true)} />
      </div>

      <SwitchSugerencias estadoActivo={estadoActivo} setEstadoActivo={setEstadoActivo} />

      <div className="sugerencias-grid">
        {sugerencias.map((s, i) =>
          s.estado === estadoActivo && (
            <CardSugerencia
  key={i}
  texto={s.texto}
  votos={s.votos}
  onVotar={() => votar(i)}
  votado={votosHechos.includes(i)}
  estado={s.estado}
/>

          )
        )}
      </div>

      {mostrarModal && (
        <ModalSugerencia
          cerrarModal={() => setMostrarModal(false)}
          agregarSugerencia={agregarSugerencia}
        />
      )}
    </div>
  );
};

export default Sugerencias;
