import React from 'react';
import './Cashback.css';

const Cashback = () => {
  const porcentaje = 2.4;

  return (
    <div className="card-cashback">
      <div className="valor-cashback">
        <strong>{porcentaje}%</strong>
        <span>de Cashback</span>
      </div>
      <p className="descripcion">Descuento total / Ventas totales</p>
      <div className="barra-exterior">
        <div
          className="barra-interior"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
      <p className="texto-final">Costo del programa de fidelización</p>
      <p className="texto-final2">Valor calculado de un 100%</p>
    </div>
  );
};

export default Cashback;
