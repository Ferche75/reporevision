import React from 'react';
import CardBusqueda from '../../components/Dashboard/Clientes/CardBusqueda';
import CardClientes from '../../components/Dashboard/Clientes/CardClientes';

const Clientes = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', background: '#F5F6F6'  }}>
      <h1>Clientes</h1>
      <CardBusqueda />
      <CardClientes />
    </div>
  );
};

export default Clientes;
