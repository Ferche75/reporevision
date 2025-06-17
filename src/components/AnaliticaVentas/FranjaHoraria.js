import React from 'react';
import './FranjaHoraria.css';

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const franjas = ['00 - 04h', '04 - 08h', '08 - 12h', '12 - 16h', '16 - 20h', '20 - 24h'];

// Datos reales con % y monto por celda
const data = [
  [ {p: 2, m: 200}, {p: 0, m: 0}, {p: 18, m: 3500}, {p: 4, m: 700}, {p: 5, m: 900}, {p: 0, m: 0}, {p: 0, m: 0} ],
  [ {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 16, m: 3000}, {p: 0, m: 0}, {p: 0, m: 0} ],
  [ {p: 0, m: 0}, {p: 0, m: 0}, {p: 14, m: 2600}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 18, m: 3700}, {p: 0, m: 0} ],
  [ {p: 18, m: 3900}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 13, m: 2400}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0} ],
  [ {p: 16, m: 3100}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 10, m: 1800}, {p: 0, m: 0}, {p: 0, m: 0} ],
  [ {p: 12, m: 2200}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 0, m: 0}, {p: 6, m: 1100}, {p: 0, m: 0} ],
];

const getColorClass = (valor) => {
  if (valor >= 18) return 'nivel-18';
  if (valor >= 16) return 'nivel-16-18';
  if (valor >= 13) return 'nivel-13-15';
  if (valor >= 9) return 'nivel-9-12';
  if (valor >= 6) return 'nivel-6-8';
  if (valor > 0) return 'nivel-1-5';
  return 'nivel-0';
};

const FranjaHoraria = () => {
  return (
    <div className="card-franja">
      <h3 className="titulo-franja">Venta por Franja Horaria</h3>

      <div className="tabla-horaria">
        <div className="fila-header">
          <div className="celda vacia"></div>
          {dias.map((dia, i) => (
            <div key={i} className="celda encabezado">{dia}</div>
          ))}
        </div>

        {franjas.map((franja, i) => (
          <div className="fila" key={i}>
            <div className="celda encabezado">{franja}</div>
            {data[i].map((celda, j) => (
              <div
                key={j}
                className={`celda valor ${getColorClass(celda.p)}`}
                title={`$${celda.m.toLocaleString('en-US')} - ${celda.p}%`}
              ></div>
            ))}
          </div>
        ))}
      </div>

      <div className="leyenda-franja">
  <div className="leyenda-horizontal">
    <span>Actividad en %</span>
    <div className="puntos-leyenda">
      <div className="punto nivel-18">18%</div>
      <div className="punto nivel-16-18">16 - 18%</div>
      <div className="punto nivel-13-15">13 - 15%</div>
      <div className="punto nivel-9-12">9 - 12%</div>
      <div className="punto nivel-6-8">6 - 8%</div>
      <div className="punto nivel-1-5">0 - 5%</div>
    </div>
  </div>
</div>
    </div>
  );
};

export default FranjaHoraria;
