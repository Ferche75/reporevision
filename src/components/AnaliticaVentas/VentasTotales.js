import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';
import './VentasTotales.css';

const COLORS = ['#F6C3A4', '#C6B4E2', '#A4D4AE'];
const TIPOS = ['Frequent', 'On Time', 'Returning'];

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const VentasTotales = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [data, setData] = useState([
    { name: 'Frequent', value: 6540 },
    { name: 'On Time', value: 8215 },
    { name: 'Returning', value: 13492 }
  ]);
  const [totalReal, setTotalReal] = useState(null);

  const total = totalReal || data.reduce((acc, item) => acc + item.value, 0);

  const handleMouseEnter = (_, index) => setActiveIndex(index);
  const handleMouseLeave = () => setActiveIndex(null);

  useEffect(() => {
    const storeId = localStorage.getItem('storeId');
    const token = localStorage.getItem('token');
    if (!storeId || !token) return;

    const headers = { Authorization: `Bearer ${token}` };
    fetch(`/analytics/sales/${storeId}/total-sales/`, { headers })
      .then(res => res.json())
      .then(data => {
        if (data?.totalSales) setTotalReal(data.totalSales);
      })
      .catch(err => console.error('Error al obtener total de ventas:', err));
  }, []);

  return (
    <div className="ventas-totales-card">
      <h3 className="titulo">Ventas Totales</h3>
      <div className="grafico-flex">
        <div className="leyenda-izquierda">
          <div className="linea-detalle leyenda-frequent">
            <span className="texto-detalle-nombre">Frequent</span>
            <span className="texto-detalle-valor">${data[0].value.toLocaleString()}</span>
          </div>
          <div className="linea-detalle leyenda-on-time">
            <span className="texto-detalle-nombre">On Time</span>
            <span className="texto-detalle-valor">${data[1].value.toLocaleString()}</span>
          </div>
        </div>

        <div className="grafico-wrapper">
          <ResponsiveContainer width={250} height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}  // 👈 más chico = más gordo
                outerRadius={100} // 👈 más grande = más gordo
                dataKey="value"
                paddingAngle={2}
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                startAngle={270} // 👈 rotación aplicada
                endAngle={-90}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                isAnimationActive={true}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index]}
                    stroke="#ffffff"
                    strokeWidth={2}
                    cursor="pointer"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="total-label">
            <div className="total-monto">${total.toLocaleString()}</div>
            <div className="total-texto">Total</div>
          </div>
        </div>

        <div className="leyenda-derecha">
          <div className="linea-detalle leyenda-returning">
            <span className="texto-detalle-nombre">Returning</span>
            <span className="texto-detalle-valor">${data[2].value.toLocaleString()}</span>
          </div>
        </div>
      </div>
      <p className="subtexto">
        <strong>{((data[2].value / total) * 100).toFixed(1)}%</strong> de las ventas vienen de "Returning"
      </p>
    </div>
  );
};

export default VentasTotales;
