import React from 'react';
import { TrendingDown } from 'lucide-react';
import { PieChart, Pie, Cell } from 'recharts';
import './Participacion.css';

const Participacion = () => {
  const nuevos = 60.5;
  const totales = 39.5;
  const variacion = -6.8;

  const data = [
    { name: 'Clientes totales', value: totales },
    { name: 'Resto', value: 100 - totales }
  ];

  const COLORS = ['#a3e2c3', '#f5c3b6'];

  return (
    <div className="participacion-card">
      <h3 className="participacion-titulo">% de participación del programa</h3>
      <div className="participacion-contenido">
        <div className="participacion-metricas">
          <div className="participacion-nuevos">{nuevos} %</div>
          <div className="participacion-etiqueta">Clientes nuevos</div>
        </div>

        <div className="participacion-donut">
          <PieChart width={100} height={100}>
            <Pie
              data={data}
              innerRadius={40}
              outerRadius={50}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} cornerRadius={8} />
              ))}
            </Pie>
          </PieChart>
          <div className="participacion-centro">{totales}%<br /><span>Clientes totales</span></div>
        </div>
      </div>

      <div className="participacion-variacion negativa">
        <TrendingDown size={16} strokeWidth={2} />
        <span>{Math.abs(variacion)}% menos que el último mes</span>
      </div>
    </div>
  );
};

export default Participacion;
