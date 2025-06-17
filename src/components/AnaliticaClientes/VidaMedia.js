import React from 'react';
import { Clock, Info } from 'lucide-react';
import './VidaMedia.css';

const VidaMedia = () => {
  const dias = 82;
  const ideal = 90;
  const porcentaje = Math.min((dias / ideal) * 100, 100);

  return (
    <div className="vida-media-card">
      <div className="vida-media-header">
        <h3 className="vida-media-titulo">Vida media del cliente</h3>
        <Info size={14} strokeWidth={2} className="vida-media-icono-info" />
      </div>

      <div className="vida-media-contenido">
        <Clock size={36} strokeWidth={1.8} className="vida-media-icono-reloj" />
        <span className="vida-media-valor">
          {dias} <span className="vida-media-unidad">días</span>
        </span>
      </div>

      <p className="vida-media-descripcion">
        Promedio entre primera y última compra de cada cliente
      </p>

      <div className="vida-media-barra-externa">
        <div className="vida-media-barra-interna" style={{ width: `${porcentaje}%` }} />
      </div>

      <span className="vida-media-ideal">Ideal: +{ideal} días</span>
    </div>
  );
};

export default VidaMedia;
