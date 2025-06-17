import React from 'react';
import CicloDeVidaVisual from '../../components/Ciclo/CicloDeVida';
import CardCiclo from '../../components/Ciclo/CardCiclo';
import ExplicacionCiclo from '../../components/Ciclo/ExplicacionCiclo';
import './CicloDeVida.css'; // si querés darle padding general o layout adicional

const CicloDeVida = () => {
  return (
    <div className="pagina-ciclo">
      <h2 className="titulo-ciclo">Sistema de puntos</h2>
      {/* Parte visual con esquema e info dinámica */}
      <CicloDeVidaVisual />
      <CardCiclo />

      {/* Explicación de cada etapa del ciclo */}
      <ExplicacionCiclo />
    </div>
  );
};

export default CicloDeVida;
