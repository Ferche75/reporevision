import React from 'react';
import './BotonSugerencia.css';

const BotonSugerencia = ({ abrirModal }) => (
  <button className="boton-sugerencia" onClick={abrirModal}>
    Enviar sugerencia
  </button>
);

export default BotonSugerencia;
