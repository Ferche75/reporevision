import React, { useState } from 'react';
import './CardNiveles.css';

const CardNiveles = () => {
  const [niveles, setNiveles] = useState([
    { cashback: '3%', nombre: 'Bronce', puntos: '0' },
    { cashback: '4%', nombre: 'Plata', puntos: '1.000' },
    { cashback: '5%', nombre: 'Oro', puntos: '5.000' },
    { cashback: '6%', nombre: 'Platino', puntos: '15.000' }
  ]);

  const [modoEdicion, setModoEdicion] = useState(false);

  const handleChange = (index, field, value) => {
    const nuevosNiveles = [...niveles];
    nuevosNiveles[index][field] = value;
    setNiveles(nuevosNiveles);
  };

  const handleToggle = () => {
    if (modoEdicion) {
      // Aquí podrías guardar los cambios (ej: enviar al backend)
      console.log('Guardado:', niveles);
    }
    setModoEdicion(!modoEdicion);
  };

  return (
    <div className="card-niveles">
      <h3>Niveles de fidelidad</h3>
      <table>
        <thead>
          <tr>
            <th>% Cashback</th>
            <th>Nombre del nivel</th>
            <th>Puntos requeridos</th>
          </tr>
        </thead>
        <tbody>
          {niveles.map((nivel, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  value={nivel.cashback}
                  onChange={(e) => handleChange(index, 'cashback', e.target.value)}
                  disabled={!modoEdicion}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={nivel.nombre}
                  onChange={(e) => handleChange(index, 'nombre', e.target.value)}
                  disabled={!modoEdicion}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={nivel.puntos}
                  onChange={(e) => handleChange(index, 'puntos', e.target.value)}
                  disabled={!modoEdicion}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="boton-editar">
        <button onClick={handleToggle}>
          {modoEdicion ? 'Guardar niveles 💾' : 'Editar niveles ✏️'}
        </button>
      </div>
    </div>
  );
};

export default CardNiveles;
