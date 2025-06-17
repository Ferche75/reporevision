import React, { useState } from 'react';
import './ModalSugerencia.css';

const ModalSugerencia = ({ cerrarModal, agregarSugerencia }) => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const enviar = () => {
    if (titulo && descripcion) {
      const nueva = {
        texto: `${titulo}: ${descripcion}`,
        votos: 0,
        estado: 'En votación'
      };
      agregarSugerencia(nueva);
      cerrarModal();
    }
  };

  return (
    <div className="modal-sugerencia">
      <h2>Escribe aquí tu sugerencia</h2>
      <label>Título</label>
      <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <label>Descripción</label>
      <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
      <div className="modal-botones">
        <button onClick={cerrarModal}>Cancelar</button>
        <button className="btn-oscuro" onClick={enviar}>Enviar</button>
      </div>
    </div>
  );
};

export default ModalSugerencia;
