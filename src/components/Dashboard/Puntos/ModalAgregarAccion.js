import React, { useState } from 'react';
import './ModalAgregarAccion.css';

const ModalAgregarAccion = ({ onClose, onGuardar }) => {
  const [accion, setAccion] = useState('Realizar una compra');
  const [puntos, setPuntos] = useState(1);
  const [link, setLink] = useState('');

  const opciones = [
    'Realizar una compra',
    'Registrarse en el sitio',
    'Compartir en redes sociales',
    'Suscribirse a la newsletter',
    'Responder preguntas'
  ];

  const guardarAccion = () => {
    onGuardar({
      nombre: accion,
      puntos,
      link
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h3>Agregar acciones</h3>

        <label>Acción</label>
        <select value={accion} onChange={(e) => setAccion(e.target.value)}>
          {opciones.map((op, idx) => (
            <option key={idx} value={op}>{op}</option>
          ))}
        </select>

        <label>Puntos que otorga</label>
        <div className="puntos-selector">
          <button onClick={() => setPuntos(Math.max(1, puntos - 1))}>-</button>
          <span>{puntos}</span>
          <button onClick={() => setPuntos(puntos + 1)}>+</button>
        </div>

        <label>Link de la acción si lo requiere</label>
        <input
          type="text"
          placeholder="https://"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <div className="botones">
          <button className="cancelar" onClick={onClose}>Cancelar</button>
          <button className="guardar" onClick={guardarAccion}>Guardar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarAccion;
