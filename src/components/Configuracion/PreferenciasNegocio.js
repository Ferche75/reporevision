import React from 'react';
import './PreferenciasNegocio.css';

const PreferenciasNegocio = () => {
  return (
    <div className="preferencias-card">
      <h3>Preferencias de negocio</h3>
      <div className="preferencias-grid">
        <select><option>Español</option></select>
        <select><option>(GMT-300) Montevideo</option></select>
        <select><option>UYP</option></select>
      </div>
      <p className="cerrar-sesion">Cerrar sesión en todos los dispositivos</p>
    </div>
  );
};

export default PreferenciasNegocio;
