import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import './CardMedio.css';

const data = [
  { mes: 'Jun', entregados: 200, canjeados: 100 },
  { mes: 'Jul', entregados: 375, canjeados: 190 },
  { mes: 'Ago', entregados: 320, canjeados: 210 },
  { mes: 'Sep', entregados: 375, canjeados: 275 },
  { mes: 'Oct', entregados: 300, canjeados: 290 },
  { mes: 'Nov', entregados: 620, canjeados: 330 },
  { mes: 'Dic', entregados: 520, canjeados: 250 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="puntos-evolucion-tooltip">
        {payload.map((entry, index) => (
          <div key={index} className="tooltip-line">
            <div className="tooltip-dot" style={{ backgroundColor: entry.color }} />
            <div className="tooltip-label">
              <span className="tooltip-title">{entry.name}</span>
              <span className="tooltip-value">{entry.value} puntos</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CardMedio = () => {
  return (
    <div className="puntos-evolucion-card">
      <h3 className="puntos-evolucion-titulo">Evolución de puntos</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="mes" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="entregados"
            stroke="#438CFF"
            strokeWidth={3}
            dot={{ r: 0 }}
            activeDot={{ r: 6, fill: '#438CFF', stroke: '#fff', strokeWidth: 2 }}
            name="Puntos entregados"
          />
          <Line
            type="monotone"
            dataKey="canjeados"
            stroke="#00B7B0"
            strokeWidth={2}
            dot={{ r: 0 }}
            activeDot={{ r: 6, fill: '#00B7B0', stroke: '#fff', strokeWidth: 2 }}
            name="Puntos canjeados"
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="puntos-evolucion-leyenda">
        <div className="leyenda-item">
          <div className="linea-entregados"></div>
          <span>Puntos entregados</span>
        </div>
        <div className="leyenda-item">
          <div className="linea-canjeados"></div>
          <span>Puntos canjeados</span>
        </div>
      </div>
    </div>
  );
};

export default CardMedio;
