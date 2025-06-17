import React, { useState } from 'react';
import './FiltroFecha.css';
import { Calendar } from 'lucide-react';

const generarDiasDelMes = (anio, mes) => {
  const dias = [];
  const fechaInicio = new Date(anio, mes, 1);
  const diaInicio = fechaInicio.getDay(); // 0=Domingo
  const offset = diaInicio === 0 ? 6 : diaInicio - 1;
  const diasEnMes = new Date(anio, mes + 1, 0).getDate();

  for (let i = 0; i < offset; i++) dias.push(null);
  for (let i = 1; i <= diasEnMes; i++) dias.push(i);
  return dias;
};

const presets = [
  { label: 'Hoy', calcular: () => [new Date(), new Date()] },
  { label: 'Ayer', calcular: () => {
    const d = new Date();
    const ayer = new Date(d.setDate(d.getDate() - 1));
    return [ayer, ayer];
  }},
  { label: 'Última Semana', calcular: () => {
    const fin = new Date();
    const ini = new Date();
    ini.setDate(fin.getDate() - 6);
    return [ini, fin];
  }},
  { label: 'Últimos mes', calcular: () => {
    const fin = new Date();
    const ini = new Date();
    ini.setMonth(fin.getMonth() - 1);
    return [ini, fin];
  }},
  { label: 'Últimos 3 meses', calcular: () => {
    const fin = new Date();
    const ini = new Date();
    ini.setMonth(fin.getMonth() - 3);
    return [ini, fin];
  }},
  { label: 'Últimos 6 meses', calcular: () => {
    const fin = new Date();
    const ini = new Date();
    ini.setMonth(fin.getMonth() - 6);
    return [ini, fin];
  }},
  { label: 'Desde el inicio', calcular: () => {
    return [new Date(2024, 0, 1), new Date()];
  }},
];

const FiltroFecha = ({ onChange }) => {
  const [abierto, setAbierto] = useState(false);
  const [rangoSeleccionado, setRangoSeleccionado] = useState({
    desde: '1 mayo 2025',
    hasta: '19 mayo 2025',
  });

  const [seleccionInicio, setSeleccionInicio] = useState(null);
  const [seleccionFin, setSeleccionFin] = useState(null);
  const [presetActivo, setPresetActivo] = useState('Últimos 6 meses');

  const [fechaBase, setFechaBase] = useState(new Date(2025, 4, 1));

  const mesActual = fechaBase.getMonth();
  const anioActual = fechaBase.getFullYear();

  const diasMes1 = generarDiasDelMes(anioActual, mesActual);
  const diasMes2 = generarDiasDelMes(
    mesActual === 11 ? anioActual + 1 : anioActual,
    (mesActual + 1) % 12
  );

  const nombreMes = (mes) =>
    new Date(2025, mes, 1).toLocaleString('es-ES', { month: 'short' });

  const toggleDropdown = () => setAbierto(!abierto);

  const manejarSeleccion = (dia, anio, mes) => {
    if (!dia) return;
    const fecha = new Date(anio, mes, dia);
    setPresetActivo(null);
    if (!seleccionInicio || (seleccionInicio && seleccionFin)) {
      setSeleccionInicio(fecha);
      setSeleccionFin(null);
    } else if (fecha >= seleccionInicio) {
      setSeleccionFin(fecha);
    } else {
      setSeleccionInicio(fecha);
    }
  };

  const formatearFecha = (fecha) => {
    return `${fecha.getDate()} ${fecha.toLocaleString('es-ES', { month: 'long' })} ${fecha.getFullYear()}`;
  };

  const esSeleccionada = (dia, anio, mes) => {
    if (!dia) return false;
    const fecha = new Date(anio, mes, dia);
    if (seleccionInicio && !seleccionFin) return fecha.getTime() === seleccionInicio.getTime();
    if (seleccionInicio && seleccionFin) {
      return fecha >= seleccionInicio && fecha <= seleccionFin;
    }
    return false;
  };

  const aplicarRango = () => {
    if (seleccionInicio && seleccionFin) {
      setRangoSeleccionado({
        desde: formatearFecha(seleccionInicio),
        hasta: formatearFecha(seleccionFin),
      });
      setAbierto(false);

      if (onChange) {
        onChange({ desde: seleccionInicio, hasta: seleccionFin });
      }
    }
  };

  const cancelar = () => {
    setSeleccionInicio(null);
    setSeleccionFin(null);
    setPresetActivo(null);
    setAbierto(false);
  };

  const aplicarPreset = (preset) => {
    const [ini, fin] = preset.calcular();
    setSeleccionInicio(ini);
    setSeleccionFin(fin);
    setPresetActivo(preset.label);
  };

  const renderCalendario = (dias, anio, mes) => (
    <div className="calendario-mes">
      <div className="dias-header">
        <span>Lun</span><span>Mar</span><span>Mie</span>
        <span>Jue</span><span>Vie</span><span>Sab</span><span>Dom</span>
      </div>
      <div className="grid-dias">
        {dias.map((dia, i) => (
          <div
            key={i}
            className={`dia ${dia ? '' : 'vacio'} ${esSeleccionada(dia, anio, mes) ? 'seleccionado' : ''}`}
            onClick={() => manejarSeleccion(dia, anio, mes)}
          >
            {dia || ''}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="filtro-fecha-container">
      <div className="filtro-fecha-toggle" onClick={toggleDropdown}>
        <Calendar size={16} />
        <span>
          {rangoSeleccionado.desde} - {rangoSeleccionado.hasta}
        </span>
        <span className="flecha">{abierto ? '▲' : '▼'}</span>
      </div>

      {abierto && (
        <div className="filtro-fecha-dropdown">
          <div className="filtro-fecha-menu">
            <ul>
              {presets.map((preset) => (
                <li
                  key={preset.label}
                  className={preset.label === presetActivo ? 'activo' : ''}
                  onClick={() => aplicarPreset(preset)}
                >
                  {preset.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="filtro-fecha-calendario">
            <div className="calendario-header">
              <span onClick={() => setFechaBase(new Date(anioActual, mesActual - 1, 1))}>‹</span>
              <span>{nombreMes(mesActual)} {anioActual}</span>
              <span>{nombreMes((mesActual + 1) % 12)} {(mesActual === 11 ? anioActual + 1 : anioActual)}</span>
              <span onClick={() => setFechaBase(new Date(anioActual, mesActual + 1, 1))}>›</span>
            </div>

            <div className="calendario-doble">
              {renderCalendario(diasMes1, anioActual, mesActual)}
              {renderCalendario(
                diasMes2,
                mesActual === 11 ? anioActual + 1 : anioActual,
                (mesActual + 1) % 12
              )}
            </div>

            <div className="filtro-fecha-botones">
              <button className="cancelar" onClick={cancelar}>Cancelar</button>
              <button className="actualizar" onClick={aplicarRango}>Actualizar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FiltroFecha;
