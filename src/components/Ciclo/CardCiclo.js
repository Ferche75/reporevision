import React from 'react';
import './CardCiclo.css';

import compraUnica from '../../assets/images/compraunica.png';
import repite from '../../assets/images/repite.png';
import inactivo from '../../assets/images/inactivo.png';
import reconquistado from '../../assets/images/reconquistado.png';
import frecuente from '../../assets/images/frecuente.png';

const CardCiclo = () => {
  const etapas = [
    { nombre: 'Compra Única', clientes: 800, porcentaje: 26, icono: compraUnica },
    { nombre: 'Repite', clientes: 312, porcentaje: 10, icono: repite },
    { nombre: 'Inactivo', clientes: 8, porcentaje: 32, icono: inactivo },
    { nombre: 'Reconquistado', clientes: 40, porcentaje: 15, icono: reconquistado },
    { nombre: 'Frecuente', clientes: 1726, porcentaje: 63, icono: frecuente },
  ];

  return (
    <div className="card-ciclo-linea">
      {etapas.map((etapa, i) => (
        <div key={i} className="card-etapa-mini">
          <div className="etapa-top">
            <span>{etapa.nombre}</span>
            <img src={etapa.icono} alt={etapa.nombre} />
          </div>
          <p className="clientes-label">Clientes</p>
          <p className="clientes-num">{etapa.clientes}</p>
          <div className="barra-etapa">
            <div
              className="barra-activa"
              style={{ width: `${etapa.porcentaje}%` }}
            ></div>
            <span
              className="barra-numero"
              style={{ color: etapa.porcentaje >= 35 ? '#fff' : '#333' }}
            >
              {etapa.porcentaje}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardCiclo;
