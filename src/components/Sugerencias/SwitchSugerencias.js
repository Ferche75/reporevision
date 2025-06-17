import React from 'react';
import './SwitchSugerencias.css';

const SwitchSugerencias = ({ estadoActivo, setEstadoActivo }) => (
  <div className="switch-sugerencias">
    {['En votación', 'En desarrollo', 'Implementadas'].map((estado) => (
      <span
        key={estado}
        className={estadoActivo === estado ? 'switch-activo' : ''}
        onClick={() => setEstadoActivo(estado)}
      >
        {estado}
      </span>
    ))}
  </div>
);

export default SwitchSugerencias;
