import React from 'react';
import './ComprasPromedios.css';

const ComprasPromedios = () => {
  const total = 3.2;
  const registrados = 1.8;
  const sinRegistrar = 0.9;

  return (
    <div className="compras-promedios-card">
      <h3 className="compras-promedios-titulo">Compras promedio por cliente</h3>
      <div className="compras-promedios-total">{total}</div>

      <div className="compras-promedios-detalle">
        <div className="compras-promedios-columna">
          <div className="compras-promedios-etiqueta">Registrados</div>
          <div className="compras-promedios-valor">{registrados}</div>
        </div>
        <div className="compras-promedios-columna">
          <div className="compras-promedios-etiqueta">Sin Registrar</div>
          <div className="compras-promedios-valor">{sinRegistrar}</div>
        </div>
      </div>
    </div>
  );
};

export default ComprasPromedios;
