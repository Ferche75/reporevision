import React from 'react';
import { TrendingUp } from 'lucide-react';
import './Ltv.css';

const LtvCard = () => {
  return (
    <div className="card-ltv">
      <h3 className="titulo-ltv">
        LTV <span className="sub">(Valor del Cliente)</span>
      </h3>
      <div className="contenido-central">
        <div className="valor-ltv">$475</div>
        <p className="texto-estimado">Cifra estimada</p>
      </div>
      <div className="ltv-footer">
        <TrendingUp className="icono-verde" />
        <span><strong>43,7%</strong> más que el mes anterior</span>
      </div>
    </div>
  );
};

export default LtvCard;
