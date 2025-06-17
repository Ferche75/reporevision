import React from 'react';
import rankingIcon from '../../assets/images/ranking.png';
import './RankingClientes.css';

const RankingClientes = () => {
  const topClientes = [
    { nombre: 'Ana Garcia', puntos: 5300, compras: 5 },
    { nombre: 'Juan Pérez', puntos: 4900, compras: 12 },
    { nombre: 'Laura Romero', puntos: 4750, compras: 11 },
    { nombre: 'Juan Pérez', puntos: 4900, compras: 12 },
    { nombre: 'Laura Romero', puntos: 4750, compras: 11 },
  ];

  return (
    <div className="ranking-clientes-card">
      <h3 className="ranking-clientes-titulo">Ranking de los 5 principales clientes</h3>

      <ul className="ranking-clientes-lista">
        {topClientes.map((cliente, i) => (
          <li key={i} className="ranking-clientes-item">
            <span className="ranking-clientes-nombre">{cliente.nombre}</span>
            <span className="ranking-clientes-detalle">
              {cliente.puntos.toLocaleString()} puntos / {cliente.compras} compras
            </span>
          </li>
        ))}
      </ul>

      <img src={rankingIcon} alt="Ranking" className="ranking-clientes-icono" />
    </div>
  );
};

export default RankingClientes;
