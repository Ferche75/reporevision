import React from 'react';
import './Influenciadas.css';

const Influenciadas = () => {
  const datos = [
    {
      label: 'Registrado',
      monto: 12980,
      porcentaje: 61,
      clase: 'registrado',
    },
    {
      label: 'Sin registrar',
      monto: 8420,
      porcentaje: 39,
      clase: 'sinregistrar',
    },
  ];

  return (
    <div className="card-influenciadas">
      <h3 className="titulo-influ">
        Ventas influenciadas por el programa
      </h3>

      {datos.map((item, index) => (
        <div className={`barra-linea ${item.clase}`} key={index}>
          <div
            className={`barra-registro barra-${item.clase}`}
            style={{ width: `${item.porcentaje}%` }}
          />
          <span className="barra-texto">
            {item.label}<br />${item.monto.toLocaleString('en-US')}
          </span>
          <span className="barra-porcentaje">{item.porcentaje}%</span>
        </div>
      ))}
    </div>
  );
};

export default Influenciadas;
