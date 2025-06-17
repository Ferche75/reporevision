import React from 'react';
import VentasTotales from '../../components/AnaliticaVentas/VentasTotales';
import LtvCard from '../../components/AnaliticaVentas/LtvCard';
import Cashback from '../../components/AnaliticaVentas/Cashback';
import Influenciadas from '../../components/AnaliticaVentas/Influenciadas';
import TicketPromedio from '../../components/AnaliticaVentas/ticketPromedio';
import FranjaHoraria from '../../components/AnaliticaVentas/FranjaHoraria';
import CuponPromedio from '../../components/AnaliticaVentas/CuponPromedio';
import FiltroFecha from '../../components/Filtros/FiltroFecha';
import './AnaliticaVentas.css';

const AnaliticaVentas = () => {
  return (
    <div className="contenedor-analitica">
      <div className="header-analitica">
        <h2 className="titulo-analitica">Analítica de Ventas</h2>
        <FiltroFecha />
      </div>

      {/* Fila con 3 cards horizontales */}
      <div className="fila-analitica">
        <VentasTotales />
        <LtvCard />
        <Cashback />
      </div>

      {/* Fila con otras métricas */}
      <div className="fila-analitica">
        <FranjaHoraria />
        <Influenciadas />
        
      </div>

      <div className="fila-analitica">
        <CuponPromedio />
        <TicketPromedio />
      </div>
    </div>
  );
};

export default AnaliticaVentas;
