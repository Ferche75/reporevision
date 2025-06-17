import React from 'react';
import { TrendingUp } from 'lucide-react';
import './ClientesRegistrados.css';

const ClientesRegistrados = () => {
  const cantidad = 3580;
  const variacion = 6.8;

  return (
    <div className="clientes-registrados-card">
      <h3 className="clientes-registrados-titulo">Clientes Registrados</h3>
      <div className="clientes-registrados-cantidad">{cantidad.toLocaleString()}</div>
      <p className="clientes-registrados-subtitulo">Registrados</p>
      <div className="clientes-registrados-variacion">
        <TrendingUp className="icono-verde" size={16} strokeWidth={2} />
        <span>{variacion}% más que el último mes</span>
      </div>
    </div>
  );
};

export default ClientesRegistrados;
