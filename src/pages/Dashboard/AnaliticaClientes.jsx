import React from 'react';
import FiltroFecha from '../../components/Filtros/FiltroFecha';
import ClientesRegistrados from '../../components/AnaliticaClientes/ClientesRegistrados';
import Participacion from '../../components/AnaliticaClientes/Participacion';
import ComprasPromedios from '../../components/AnaliticaClientes/ComprasPromedios';
import EvolucionMensual from '../../components/AnaliticaClientes/EvolucionMensual';
import VidaMedia from '../../components/AnaliticaClientes/VidaMedia';
import RankingClientes from '../../components/AnaliticaClientes/RankingClientes';
import LoyaltyVip from '../../components/AnaliticaClientes/LoyaltyVip';

import './AnaliticaClientes.css';

const AnaliticaClientes = () => {
  return (
    <div className="analitica-clientes-page">
      <div className="analitica-clientes-header">
        <h2 className="analitica-clientes-titulo">Analíticas de clientes</h2>
        <FiltroFecha />
      </div>

      <div className="analitica-clientes-grid-top">
        <ClientesRegistrados />
        <Participacion />
        <ComprasPromedios />
      </div>

      <EvolucionMensual />

      <div className="analitica-clientes-grid-bottom">
        <VidaMedia />
        <RankingClientes />
        <LoyaltyVip />
      </div>
    </div>
  );
};

export default AnaliticaClientes;
