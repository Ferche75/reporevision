import React, { useState } from 'react';
import './CardClientes.css';

const datosClientes = Array.from({ length: 100 }, (_, i) => ({
  Email: `cliente${i}@mail.com`,
  Celular: `+5989${Math.floor(10000000 + Math.random() * 90000000)}`,
  Nombre: ['Alejandra', 'Carlos', 'Rodrigo', 'Lucía', 'Fernando'][i % 5],
  TotalGastado: Math.floor(10000 + Math.random() * 300000),
  TotalPuntos: Math.floor(Math.random() * 3000),
  PDisponibles: Math.floor(Math.random() * 250),
  Compras: [10, 20, 30, 50, 80, 103][i % 6],
}));

const CardClientes = () => {
  const [pagina, setPagina] = useState(1);
  const porPagina = 20;

  const totalPaginas = Math.ceil(datosClientes.length / porPagina);
  const clientesActuales = datosClientes.slice((pagina - 1) * porPagina, pagina * porPagina);

  return (
    <div className="tabla-clientes">
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Celular</th>
            <th>Nombre</th>
            <th>Total gastado $</th>
            <th>Total Puntos</th>
            <th>P. Disponibles</th>
            <th>Cant Compras</th>
          </tr>
        </thead>
        <tbody>
          {clientesActuales.map((cli, i) => (
            <tr key={i}>
              <td>{cli.Email}</td>
              <td>{cli.Celular}</td>
              <td>{cli.Nombre}</td>
              <td>{cli.TotalGastado}</td>
              <td>{cli.TotalPuntos}</td>
              <td>{cli.PDisponibles}</td>
              <td>{cli.Compras}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="paginacion">
        {Array.from({ length: totalPaginas }, (_, i) => (
          <button
            key={i}
            onClick={() => setPagina(i + 1)}
            className={pagina === i + 1 ? 'activo' : ''}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CardClientes;
