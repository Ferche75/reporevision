import React from 'react';
import FiltroFecha from '../../components/Filtros/FiltroFecha';
import CardSuperiores from '../../components/AnaliticaPuntos/CardSuperiores';
import CardMedio from '../../components/AnaliticaPuntos/CardMedio';
import CardInferior from '../../components/AnaliticaPuntos/CardInferior';

import './AnaliticaPuntos.css';

const AnaliticaPuntos = () => {
  return (
    <div className="analitica-puntos-page">
      <div className="analitica-puntos-header">
        <h2 className="analitica-puntos-titulo">Analítica de Puntos</h2>
        <FiltroFecha />
      </div>

      <div className="analitica-puntos-grid-top">
        <CardSuperiores />
      </div><div className="analitica-puntos-grid-bottom">
        <CardInferior />
      </div>

      <CardMedio />

    </div>
  );
};

export default AnaliticaPuntos;
