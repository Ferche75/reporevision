import React from 'react';
import bronce from '../../assets/images/bronce.png';
import plata from '../../assets/images/plata.png';
import oro from '../../assets/images/oro.png';
import platino from '../../assets/images/platino.png';
import './LoyaltyVip.css';

const LoyaltyVip = () => {
  const tiers = [
    { icono: bronce, label: '44 / Bronce', porcentaje: '44.57 %' },
    { icono: plata, label: '34 / Plata', porcentaje: '2.53 %' },
    { icono: oro, label: '15 / Oro', porcentaje: '1.10 %' },
    { icono: platino, label: '5 / Platino', porcentaje: '4.4 %' },
  ];

  return (
    <div className="loyalty-vip-card">
      <h3 className="loyalty-vip-titulo">Loyalty VIP Tier</h3>
      <ul className="loyalty-vip-lista">
        {tiers.map((tier, i) => (
          <li key={i} className="loyalty-vip-item">
            <div className="loyalty-vip-izquierda">
              <img src={tier.icono} alt={tier.label} />
              <span>{tier.label}</span>
            </div>
            <span className="loyalty-vip-porcentaje">{tier.porcentaje}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LoyaltyVip;
