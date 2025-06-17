// src/page/Dashboard/Planes.js
import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import './Planes.css';

const Planes = () => {
  const [frecuencia, setFrecuencia] = useState('mensual');

  const precios = {
    mensual: {
      starter: '16.97',
      pro: '19.97',
      elite: '497',
    },
    anual: {
      starter: (16.97 * 12).toFixed(2),
      pro: (19.97 * 12).toFixed(2),
      elite: (497 * 12).toFixed(2),
    },
  };

  const renderItem = (text, dark = false) => (
    <li>
      <CheckCircle size={18} className={`planesui-icon ${dark ? 'dark' : 'light'}`} />
      {text}
    </li>
  );

  return (
    <div className="planesui-container">
      <h2 className="planesui-title">
       <strong> Elige el plan que mas se adapte a </strong>tus necesidades
      </h2>

      <div className="planesui-toggle-switch">
  <span className={frecuencia === 'mensual' ? 'planesui-active-label' : ''}>Mensual</span>
  <div className="planesui-switch" onClick={() => setFrecuencia(frecuencia === 'mensual' ? 'anual' : 'mensual')}>
    <div className={`planesui-slider ${frecuencia === 'anual' ? 'anual' : ''}`}></div>
  </div>
  <span className={frecuencia === 'anual' ? 'planesui-active-label' : ''}>Anual</span>
</div>

      <div className="planesui-grid">
        {/* Starter */}
        <div className="planesui-card-wrapper planesui-actual">
          <div className="planesui-card planesui-starter">
            <div className="planesui-badge">Plan Actual</div>
            <h3>Starter</h3>
            <p className="planesui-price">${precios[frecuencia].starter}/mes</p>
            <ul className="planesui-list">
              {renderItem('Programa de puntos')}
              {renderItem('Estadísticas básicas')}
              {renderItem('Registro de ventas')}
              {renderItem('Soporte vía mail')}
              {renderItem('Marca básica')}
            </ul>
            <button className="planesui-button">Elegir Plan</button>
          </div>
        </div>

        {/* Pro */}
        <div className="planesui-card-wrapper">
          <div className="planesui-card planesui-pro planesui-pro--destacada">
            <div className="planesui-label-popular">MÁS POPULAR</div>
            <h3>Pro</h3>
            <p className="planesui-price">${precios[frecuencia].pro}/mes</p>
            <div className="planesui-free">
              30 DÍAS PRUEBA GRATIS
              <span>*no requiere tarjeta*</span>
            </div>
            <ul className="planesui-list">
              {renderItem('Estadísticas avanzadas', true)}
              {renderItem('Informes Detallados', true)}
              {renderItem('Registro de ventas', true)}
              {renderItem('Segmentación de clientes', true)}
              {renderItem('Marca 100% personalizable', true)}
              {renderItem('Soporte prioritario (Whatsapp)', true)}
              {renderItem('30 días prueba gratis', true)}
            </ul>
            <button className="planesui-button white">Elegir Plan</button>
          </div>
        </div>

        {/* Elite */}
        <div className="planesui-card-wrapper">
          <div className="planesui-card planesui-elite">
            <h3>Elite</h3>
            <p className="planesui-price">${precios[frecuencia].elite}/mes</p>
            <ul className="planesui-list">
              {renderItem('Acceso a API')}
              {renderItem('Informes especializados')}
              {renderItem('Consultoría 1 a 1')}
              {renderItem('Estrategia de Optimización')}
              {renderItem('Automatización de marketing con IA')}
              {renderItem('Análisis competencia')}
              {renderItem('Programación y configuración dedicada')}
              {renderItem('Soporte Prioritario 24/7')}
            </ul>
            <button className="planesui-button">Elegir Plan</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planes;
