import React from 'react';
import './CardVip.css';
import vip from '../../../assets/images/viphome.png';

const CardVip = () => {
  return (
    <div className="card-vip">
      <div className="vip-contenido">
        <h3>Aprovechá todas las funciones del sistema</h3>
        <p>Mejorá tu plan y desbloqueá niveles VIP.</p>
      </div>
      <img src={vip} alt="VIP" className="vip-img" />
    </div>
  );
};

export default CardVip;
