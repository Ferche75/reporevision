import React from 'react';
import './CuponPromedio.css';

const CuponPromedio = () => {
  return (
    <div className="card-cupon">
      <h3 className="titulo-cupon">Cupon Promedio</h3>
      <div className="cupon-layout">
        <div className="cupon-izquierda">
          <div className="valor-cupon">$15.22</div>
          <p className="texto-cupon">Valor de cupon promedio</p>
        </div>
        <div className="cupon-derecha">
          <div className="bloque-dato">
            <strong>$8.920</strong>
            <span>Total en descuentos entregados</span>
          </div>
          <div className="linea-horizontal"></div>
          <div className="bloque-dato">
            <strong>586</strong>
            <span>Cantidad de cupones aplicados</span>
          </div>
        </div>
      </div>
      <p className="nota-inferior">Los valores expresados corresponden al mes actual</p>
    </div>
  );
};

export default CuponPromedio;
