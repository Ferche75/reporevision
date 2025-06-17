import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';
import './CardSuperiores.css';

const redencionData = [
  { name: 'Canjeados', value: 72 },
  { name: 'No canjeados', value: 28 },
];

const disponiblesData = [
  { name: 'Canjeados', value: 81420 },
  { name: 'Sin Canjear', value: 53371 },
];

const COLORS_REND = ['#CFA8F4', '#FDD9B9'];
const COLORS_DISP = ['#CFA8F4', '#A3E2C3'];

const CardSuperiores = () => {
  return (
    <>
      {/* CARD 1 */}
      <div className="puntos-card">
        <h3 className="puntos-card-titulo">Puntos Sumados</h3>
        <span className="puntos-card-badge">+12% ↑</span>
        <div className="puntos-card-cifra">480,500</div>
        <div className="puntos-card-sub">Puntos totales</div>
        <div className="puntos-card-pie">Promedio: 480 pts por cliente</div>
      </div>

      {/* CARD 2 */}
      <div className="puntos-card">
        <h3 className="puntos-card-titulo">Tasa de Redención de Puntos</h3>
        <div className="puntos-card-donut">
          <PieChart width={120} height={120} tabIndex={-1}>
            <Pie
              data={redencionData}
              innerRadius={38}
              outerRadius={52}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {redencionData.map((entry, index) => (
                <Cell key={index} fill={COLORS_REND[index]} cornerRadius={10} />
              ))}
            </Pie>
          </PieChart>
          <div className="puntos-donut-centro">72%</div>
        </div>
        <div className="puntos-card-sub">Puntos canjeados sobre el total</div>
      </div>

      {/* CARD 3 */}
      <div className="puntos-card">
        <h3 className="puntos-card-titulo">Puntos Disponibles</h3>

        <div className="puntos-card-donut">
          {/* Etiquetas externas */}
          <div className="puntos-donut-label puntos-label-izquierda">
            <span className="etiqueta-titulo">Puntos sin Canjear</span>
            <span className="etiqueta-valor">$53.371</span>
          </div>

          <div className="puntos-donut-label puntos-label-derecha">
            <span className="etiqueta-titulo">Puntos Canjeados</span>
            <span className="etiqueta-valor">$81.420</span>
          </div>

          {/* Donut con tabIndex -1 */}
          <PieChart width={120} height={120} tabIndex={-1}>
            <Pie
              data={disponiblesData}
              innerRadius={38}
              outerRadius={52}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {disponiblesData.map((entry, index) => (
                <Cell key={index} fill={COLORS_DISP[index]} cornerRadius={10} />
              ))}
            </Pie>
          </PieChart>

          <div className="puntos-donut-centro">
            134,791<br /><span>Total puntos</span>
          </div>
        </div>

        <div className="puntos-card-sub">Promedio: 480 pts por cliente</div>
      </div>
    </>
  );
};

export default CardSuperiores;
