import React from 'react';
import './CardBusqueda.css';

const CardBusqueda = () => {
  return (
    <div className="card-busqueda">
      <div className="inputs-container">
        <input type="text" placeholder="Nombre o Apellido" />
        <input type="text" placeholder="Celular" />
        <input type="text" placeholder="Cantidad compras" />
        <input type="text" placeholder="Días desde última compra" />
      </div>
      <div className="botones">
        <button className="btn-limpiar">Borrar</button>
        <button className="btn-buscar">Buscar</button>
      </div>
    </div>
  );
};

export default CardBusqueda;
