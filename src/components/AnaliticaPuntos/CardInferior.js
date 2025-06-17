import React from 'react';
import './CardInferior.css';

const CardInferior = () => {
  const topClientes = [
    { nombre: 'Ana García', puntos: 4500, canjes: 12 },
    { nombre: 'Juan Pérez', puntos: 4200, canjes: 10 },
    { nombre: 'Laura Romero', puntos: 3900, canjes: 9 },
    { nombre: 'Carlos Díaz', puntos: 3700, canjes: 8 },
    { nombre: 'María López', puntos: 3500, canjes: 7 },
  ];

  return (
    <>
      {/* TOP 5 CLIENTES */}
      <div className="puntos-card-inferior">
        <h3 className="puntos-inferior-titulo">Top 5 clientes que más canjearon</h3>
        <ul className="puntos-top-lista">
          {topClientes.map((cliente, i) => (
            <li key={i}>
              <span className="puntos-nombre">{cliente.nombre}</span>
              <span className="puntos-detalle">{cliente.puntos.toLocaleString()} pts / {cliente.canjes} canjes</span>
            </li>
          ))}
        </ul>
      </div>

      {/* PROMEDIO CANJE */}
      <div className="puntos-card-inferior">
        <h3 className="puntos-inferior-titulo">Promedio por canje</h3>
        <div className="puntos-valor-grande">125 pts</div>
        <p className="puntos-sub">Puntos promedio por operación</p>
        <span className="puntos-variacion positiva">▲ 5.3% respecto al mes anterior</span>
      </div>

      {/* CLIENTES SIN CANJE */}
      <div className="puntos-card-inferior">
        <h3 className="puntos-inferior-titulo">Clientes sin canjes</h3>
        <div className="puntos-valor-grande">312</div>
        <p className="puntos-sub">Acumularon puntos pero no los canjearon</p>
        <span className="puntos-pie">23.4% del total de registrados</span>
      </div>
    </>
  );
};

export default CardInferior;
