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
import './EvolucionMensual.css';

const data = [
  { mes: 'Jun', registrados: 200, sinRegistrar: 120 },
  { mes: 'Jul', registrados: 310, sinRegistrar: 180 },
  { mes: 'Ago', registrados: 280, sinRegistrar: 160 },
  { mes: 'Sep', registrados: 275, sinRegistrar: 190 },
  { mes: 'Oct', registrados: 300, sinRegistrar: 170 },
  { mes: 'Nov', registrados: 370, sinRegistrar: 210 },
  { mes: 'Dic', registrados: 320, sinRegistrar: 190 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="evolucion-mensual-tooltip-multi">
        {payload.map((entry, index) => (
          <div key={index} className="tooltip-line">
            <div
              className="tooltip-dot"
              style={{ backgroundColor: entry.color }}
            />
            <div className="tooltip-label">
              <span className="tooltip-title">{entry.name}</span>
              <span className="tooltip-value">{entry.value} clientes</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const EvolucionMensual = () => {
  return (
    <div className="evolucion-mensual-card">
      <h3 className="evolucion-mensual-titulo">Evolución Mensual de Clientes</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="mes" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="registrados"
            stroke="#8b3dff"
            strokeWidth={3}
            dot={{ r: 0 }}
            activeDot={{ r: 6, fill: '#8b3dff', stroke: '#fff', strokeWidth: 2 }}
            name="Registrados"
          />
          <Line
            type="monotone"
            dataKey="sinRegistrar"
            stroke="#555"
            strokeWidth={2}
            dot={{ r: 0 }}
            activeDot={{ r: 6, fill: '#555', stroke: '#fff', strokeWidth: 2 }}
            name="Sin Registrar"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Leyenda manual */}
      <div className="leyenda-manual">
        <div className="leyenda-item">
          <div className="linea-registrados"></div>
          <span>Registrados</span>
        </div>
        <div className="leyenda-item">
          <div className="linea-sin-registrar"></div>
          <span>Sin Registrar</span>
        </div>
      </div>
    </div>
  );
};

export default EvolucionMensual;
